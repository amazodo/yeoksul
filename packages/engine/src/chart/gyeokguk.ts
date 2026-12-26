/**
 * 격국 (T3.6, FR-YS-03): 『子平真诠』(DV-D34) 계열 취격과 성패. 화면에서는 전문가 모드에만 보인다.
 * 취격 단계 순서는 gyeokguk-selection, 성패 조건은 gyeokguk-outcomes 표가 정한다.
 */
import {
  DEFAULT_GYEOKGUK_SELECTION_VARIANT,
  DEFAULT_HIDDEN_STEMS_VARIANT,
  type Branch,
  type GyeokgukBasis,
  type GyeokgukOutcomeRow,
  type GyeokgukSelectionStep,
  type GyeokgukSelectionVariant,
  type HiddenStemsVariant,
  type RegularGyeokguk,
  type Stem,
} from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';

import { stemAttributes } from '../ganji/attributes';
import { hiddenStemsOf, mainStemOf, saryeongStemOf } from '../ganji/hidden-stems';
import { completeBranchGroupsIn } from '../ganji/relations';
import { yanginOf } from '../ganji/sinsal';
import { tenGodOf } from '../ganji/ten-gods';
import { twelveStageOf } from '../ganji/twelve-stages';
import type { FourPillars } from '../types/pillars';
import { groupScoresOf } from './eokbu-yongsin';
import type { StrengthAnalysis } from './strength';

/** 지장간이 하나뿐이라 본기만 보는 지지 (「论用神变化」 除子午卯酉外，余皆有藏) */
const SINGLE_QI_BRANCHES: ReadonlySet<Branch> = new Set(['子', '午', '卯', '酉']);
/** 본기가 아닌 지장간을 보는 순서: 중기(同知) → 여기(通判) */
const OTHER_ROLE_ORDER = ['junggi', 'yeogi'] as const;

export interface GyeokgukOptions {
  /** 취격 기준 (학파 프로파일 gyeokgukBasis, 기본 투간) */
  readonly basis?: GyeokgukBasis;
  /** 월 절입 후 경과 일수: 사령 기준일 때만 쓴다 */
  readonly elapsedDaysInMonth?: number;
  readonly hiddenStemsVariant?: HiddenStemsVariant;
  /** 취격 단계 순서 (gyeokguk-selection 표 변형, T4.4. 기본은 본기 투간 먼저, T7.4) */
  readonly selectionVariant?: GyeokgukSelectionVariant;
}

/** 취격 결과 */
export interface GyeokgukSelection {
  readonly gyeokguk: RegularGyeokguk;
  /** 격을 정한 천간 */
  readonly stem: Stem;
  readonly step: GyeokgukSelectionStep;
  /** 실제로 쓴 기준 (사령인데 경과 일수가 없으면 tugan) */
  readonly basis: GyeokgukBasis;
  /** 월지 지장간 가운데 투간한 천간 (함께 쓰는 격 참고, 「论杂气如何取用」 兼透则兼用) */
  readonly revealedMonthStems: readonly Stem[];
  /** 쓴 취격 단계 순서 (T4.4) */
  readonly selectionVariant: GyeokgukSelectionVariant;
}

/** 성패: 성격 / 패격 / 패격이지만 모두 구응됨 / 맞는 규칙 없음 */
export type GyeokgukOutcome = 'formed' | 'broken' | 'rescued' | 'undetermined';

export interface GyeokgukResult extends GyeokgukSelection {
  readonly outcome: GyeokgukOutcome;
  /** 성패의 근거가 된 규칙 행 (패격·구응 또는 성격) */
  readonly matchedRules: readonly GyeokgukOutcomeRow[];
}

/** 취격 단계가 보는 사주 정보 */
interface SelectionContext {
  readonly dayStem: Stem;
  readonly month: Branch;
  readonly branches: readonly Branch[];
  /** 연·월·시 천간 (일간 제외) */
  readonly revealed: readonly Stem[];
  readonly elapsedDays: number | undefined;
  readonly variant: HiddenStemsVariant;
  readonly selectionVariant: GyeokgukSelectionVariant;
}

type StepResult = Pick<GyeokgukSelection, 'gyeokguk' | 'stem'> | null;

/** 천간의 십신으로 격 이름: 비견은 건록, 겁재는 양인 지지면 양인 아니면 월겁(건록) */
function gyeokgukOfStem(context: SelectionContext, stem: Stem): RegularGyeokguk {
  const tenGod = tenGodOf(context.dayStem, stem).id;
  if (tenGod === 'bigyeon') return 'geollok';
  if (tenGod === 'geopjae') {
    return yanginOf(context.dayStem) === context.month ? 'yangin' : 'geollok';
  }
  return tenGod;
}

/** 월지가 든 삼합이 온전하면 국 오행으로 (국이 비겁인데 본기가 투간했으면 본래 격) */
function combinationStep(context: SelectionContext): StepResult {
  const group = completeBranchGroupsIn(context.branches).find(
    (item) => item.kind === 'three-combination' && item.branches.includes(context.month),
  );
  if (group === undefined) return null;
  const centerMain = mainStemOf(group.branches[1], context.variant);
  const stem =
    context.revealed.find((item) => stemAttributes(item).element === group.element) ?? centerMain;
  const gyeokguk = gyeokgukOfStem(context, stem);
  const keepsOriginal = context.revealed.includes(mainStemOf(context.month, context.variant));
  if ((gyeokguk === 'geollok' || gyeokguk === 'yangin') && keepsOriginal) return null;
  return { gyeokguk, stem };
}

/** 월지 지장간 가운데 십신이 맞는 천간 (없으면 일간) */
function hiddenWithTenGod(context: SelectionContext, tenGod: 'bigyeon' | 'geopjae'): Stem {
  const found = hiddenStemsOf(context.month, context.variant).find(
    (item) => tenGodOf(context.dayStem, item.stem).id === tenGod,
  );
  return found?.stem ?? context.dayStem;
}

/** 본기가 아닌 지장간 가운데 중기 → 여기 순으로 처음 투간한 것 */
function revealedOtherStep(context: SelectionContext): StepResult {
  if (SINGLE_QI_BRANCHES.has(context.month)) return null;
  const hidden = hiddenStemsOf(context.month, context.variant);
  for (const role of OTHER_ROLE_ORDER) {
    const item = hidden.find((entry) => entry.role === role);
    if (item !== undefined && context.revealed.includes(item.stem)) {
      return { gyeokguk: gyeokgukOfStem(context, item.stem), stem: item.stem };
    }
  }
  return null;
}

/** 사령 천간으로 (경과 일수가 없으면 이 단계를 건너뛴다) */
function saryeongStep(context: SelectionContext): StepResult {
  if (context.elapsedDays === undefined) return null;
  const stem = saryeongStemOf(context.month, context.elapsedDays, context.variant).stem;
  return { gyeokguk: gyeokgukOfStem(context, stem), stem };
}

/** 월지가 일간의 녹(12운성 건록 자리)이면 건록격 */
function rokStep(context: SelectionContext): StepResult {
  return twelveStageOf(context.dayStem, context.month).id === 'geollok'
    ? { gyeokguk: 'geollok', stem: hiddenWithTenGod(context, 'bigyeon') }
    : null;
}

/** 양간의 월지가 양인 지지이면 양인격 */
function yanginStep(context: SelectionContext): StepResult {
  return yanginOf(context.dayStem) === context.month
    ? { gyeokguk: 'yangin', stem: hiddenWithTenGod(context, 'geopjae') }
    : null;
}

/** 음간의 월지 본기가 겁재이면 월겁 (건록과 같은 격) */
function wolgeopStep(context: SelectionContext): StepResult {
  const main = mainStemOf(context.month, context.variant);
  const isYin = stemAttributes(context.dayStem).yinYang === 'yin';
  return isYin && tenGodOf(context.dayStem, main).id === 'geopjae'
    ? { gyeokguk: 'geollok', stem: main }
    : null;
}

/** 월지 본기로 격 (투간했을 때만 또는 늘) */
function mainStep(context: SelectionContext, mustBeRevealed: boolean): StepResult {
  const main = mainStemOf(context.month, context.variant);
  if (mustBeRevealed && !context.revealed.includes(main)) return null;
  return { gyeokguk: gyeokgukOfStem(context, main), stem: main };
}

/** 단계 이름으로 단계를 돌린다 */
function runStep(step: GyeokgukSelectionStep, context: SelectionContext): StepResult {
  switch (step) {
    case 'combination':
      return combinationStep(context);
    case 'rok':
      return rokStep(context);
    case 'yangin':
      return yanginStep(context);
    case 'wolgeop':
      return wolgeopStep(context);
    case 'revealed-main':
      return mainStep(context, true);
    case 'revealed-other':
      return revealedOtherStep(context);
    case 'unrevealed-main':
      return mainStep(context, false);
    case 'saryeong':
      return saryeongStep(context);
  }
}

/** 기준의 단계를 표 순서대로 돌려 처음 나온 격 */
function selectWith(
  context: SelectionContext,
  basis: GyeokgukBasis,
): (StepResult & { step: GyeokgukSelectionStep }) | null {
  const rows = getJudgmentRows('gyeokguk-selection', context.selectionVariant);
  for (const row of rows.filter((item) => item.basis === basis)) {
    const result = runStep(row.step, context);
    if (result !== null) return { ...result, step: row.step };
  }
  return null;
}

/** 사주 정보로 취격 맥락을 만든다 */
function contextOf(pillars: FourPillars, options: GyeokgukOptions): SelectionContext {
  const all = [pillars.year, pillars.month, pillars.day, pillars.hour];
  return {
    dayStem: pillars.day.stem,
    month: pillars.month.branch,
    branches: all.flatMap((pillar) => (pillar === null ? [] : [pillar.branch])),
    revealed: [pillars.year, pillars.month, pillars.hour].flatMap((pillar) =>
      pillar === null ? [] : [pillar.stem],
    ),
    elapsedDays: options.elapsedDaysInMonth,
    variant: options.hiddenStemsVariant ?? DEFAULT_HIDDEN_STEMS_VARIANT,
    selectionVariant: options.selectionVariant ?? DEFAULT_GYEOKGUK_SELECTION_VARIANT,
  };
}

/** 월지로 격을 잡는다 (투간 기본, 사령 옵션) */
export function selectGyeokguk(
  pillars: FourPillars,
  options: GyeokgukOptions = {},
): GyeokgukSelection {
  const context = contextOf(pillars, options);
  const requested = options.basis ?? 'tugan';
  const primary = selectWith(context, requested);
  const basis = primary === null ? 'tugan' : requested;
  const chosen = primary ?? selectWith(context, 'tugan');
  if (chosen === null) throw new Error('투간 기준 취격 단계가 격을 내지 못했습니다');
  const revealedMonthStems = hiddenStemsOf(context.month, context.variant)
    .map((item) => item.stem)
    .filter((stem) => context.revealed.includes(stem));
  return { ...chosen, basis, revealedMonthStems, selectionVariant: context.selectionVariant };
}

/** 성패 규칙 한 행이 맞는지 */
function outcomeRuleHolds(
  row: GyeokgukOutcomeRow,
  pillars: FourPillars,
  strength: StrengthAnalysis,
): boolean {
  const dayStem = pillars.day.stem;
  const revealed = [pillars.year, pillars.month, pillars.hour].flatMap((pillar) =>
    pillar === null ? [] : [tenGodOf(dayStem, pillar.stem).id],
  );
  const scores = groupScoresOf(strength);
  return (
    (row.revealedAll ?? []).every((set) => set.some((tenGod) => revealed.includes(tenGod))) &&
    (row.revealedNone ?? []).every((tenGod) => !revealed.includes(tenGod)) &&
    (row.strength === undefined || row.strength === strength.level) &&
    (row.lighter === undefined || scores[row.lighter.group] < scores[row.lighter.than]) &&
    !(row.dayElementNot ?? []).includes(stemAttributes(dayStem).element)
  );
}

/** 격의 성패: 패격(구응 여부) → 성격 순으로 본다 */
export function gyeokgukOutcomeOf(
  gyeokguk: RegularGyeokguk,
  pillars: FourPillars,
  strength: StrengthAnalysis,
): Pick<GyeokgukResult, 'outcome' | 'matchedRules'> {
  const rows = getJudgmentRows('gyeokguk-outcomes').filter((row) =>
    row.gyeokguk.includes(gyeokguk),
  );
  const holds = (row: GyeokgukOutcomeRow): boolean => outcomeRuleHolds(row, pillars, strength);
  const broken = rows.filter((row) => row.kind === 'broken' && holds(row));
  const rescueOf = (id: string): GyeokgukOutcomeRow | undefined =>
    rows.find((row) => row.kind === 'rescue' && row.rescues === id && holds(row));
  const rescues = broken.flatMap((row) => rescueOf(row.id) ?? []);
  if (broken.length > 0) {
    const outcome = rescues.length === broken.length ? 'rescued' : 'broken';
    return { outcome, matchedRules: [...broken, ...rescues] };
  }
  const formed = rows.filter((row) => row.kind === 'formed' && holds(row));
  return formed.length > 0
    ? { outcome: 'formed', matchedRules: formed }
    : { outcome: 'undetermined', matchedRules: [] };
}

/** 격국: 취격과 성패 */
export function gyeokguk(
  pillars: FourPillars,
  strength: StrengthAnalysis,
  options: GyeokgukOptions = {},
): GyeokgukResult {
  const selection = selectGyeokguk(pillars, options);
  return { ...selection, ...gyeokgukOutcomeOf(selection.gyeokguk, pillars, strength) };
}
