/**
 * 고전 명조 대조 기준선 (T3.10, PRD 11절): 고전 명조 판단(T3.2 classical-charts)마다 엔진 판단을 맞추고,
 * 어긋나면 이유와 갈래(엔진 오류·학파 차이·원문 표현·판단 보류)를 붙인다.
 * 이유를 고르는 순서와 이유별 원인은 docs/tasks/T3.10-classical-baseline.md에 적는다.
 */
import {
  UNDECIDED_JUDGMENT,
  getSchoolProfile,
  type SchoolProfileDocument,
  type YongsinRole,
} from '@yeoksul/knowledge';

import { hiddenStemsOf } from '../ganji/hidden-stems';
import { tenGodOf } from '../ganji/ten-gods';
import type { FourPillars } from '../types/pillars';
import { profileJudgmentOf, type ProfileJudgment } from './profile-comparison';
import {
  elementOfJudgment,
  isSpecialGyeokguk,
  roleOfElement,
  specialKindsOf,
  structureOutcome,
  type StructureJudgmentKind,
  type StructureOutcome,
} from './structure-match';

/** 불일치 갈래 (PLAN T3.10): 엔진 오류 / 학파 차이 / 원문 표현 / 판단 보류 */
export const MISMATCH_CATEGORIES = ['engine', 'school', 'expression', 'held'] as const;

export type MismatchCategory = (typeof MISMATCH_CATEGORIES)[number];

/** 불일치 이유와 갈래 (고르는 순서는 항목별 함수) */
const REASON_CATEGORIES = [
  ['source-undecided', 'held'],
  ['engine-balanced', 'held'],
  ['engine-held', 'held'],
  ['engine-undecided', 'held'],
  ['johu-auxiliary', 'school'],
  ['control-method', 'school'],
  ['blade-method', 'school'],
  ['other-month-stem', 'school'],
  ['source-balanced', 'expression'],
  ['adjacent-role', 'expression'],
  ['element-pattern', 'expression'],
  ['special-name', 'expression'],
  ['strength-opposite', 'engine'],
  ['special-missed', 'engine'],
  ['special-kind', 'engine'],
  ['yongsin-selection', 'engine'],
  ['role-assignment', 'engine'],
  ['gyeokguk-selection', 'engine'],
] as const satisfies readonly (readonly [string, MismatchCategory])[];

export type MismatchReason = (typeof REASON_CATEGORIES)[number][0];

/** 불일치 이유 전체 (갈래 순) */
export const MISMATCH_REASONS: readonly MismatchReason[] = REASON_CATEGORIES.map(
  ([reason]) => reason,
);

/** 이유 → 갈래 */
const CATEGORY_OF_REASON: ReadonlyMap<MismatchReason, MismatchCategory> = new Map(
  REASON_CATEGORIES,
);

/** 불일치 이유의 갈래 */
export function categoryOfReason(reason: MismatchReason): MismatchCategory {
  return CATEGORY_OF_REASON.get(reason) ?? 'engine';
}

/** 고전 명조 판단 한 줄 (classical-charts judgments 표) */
export interface ClassicalJudgment {
  readonly caseId: string;
  readonly item: StructureJudgmentKind;
  readonly value: string;
  readonly locator: string;
  readonly term: string;
}

/** 판단 한 줄의 대조 결과. 맞으면 reason·category가 null */
export interface BaselineOutcome extends StructureOutcome, ClassicalJudgment {
  readonly reason: MismatchReason | null;
  readonly category: MismatchCategory | null;
}

/** 이유를 고를 때 보는 것 */
interface ReasonContext {
  readonly row: ClassicalJudgment;
  readonly pillars: FourPillars;
  readonly judgment: ProfileJudgment;
  /** 같은 명조의 강약이 원문과 정반대인지 */
  readonly strengthOpposite: boolean;
}

/** 원문이 '水木伤官'처럼 일간·상관 오행으로 이름 붙인 격 */
const ELEMENT_PATTERN_TERM = /[木火土金水]{2}伤官/;

/** 원문이 겁재·양인을 용신으로 쓴 경우 */
const BLADE_TERM = /[劫刃]/;

/** 원문이 식상으로 관살을 누른(制) 경우 */
const CONTROL_TERM = '制';

/** 원문 역할 → 가까운 엔진 역할 (용신↔희신, 기신→구신) */
const ADJACENT_ROLE: ReadonlyMap<StructureJudgmentKind, YongsinRole> = new Map([
  ['yongsin', 'huisin'],
  ['huisin', 'yongsin'],
  ['gisin', 'gusin'],
]);

/** 강약 */
function strengthReason({ row, judgment }: ReasonContext): MismatchReason {
  if (row.value === UNDECIDED_JUDGMENT) return 'source-undecided';
  if (judgment.strength.level === 'balanced') return 'engine-balanced';
  return row.value === 'balanced' ? 'source-balanced' : 'strength-opposite';
}

/** 아주 강함을 부르는 이름: 전왕(一行得氣)과 종왕·종강 */
function isExtremeStrong(kind: string): boolean {
  return kind.startsWith('jeonwang.') || kind === 'jongwang' || kind === 'jonggang';
}

/** 월지 지장간의 십신과 그 묶음 (원문이 다른 지장간으로 격을 잡았는지 본다) */
function monthStemGyeokguk(pillars: FourPillars): string[] {
  return hiddenStemsOf(pillars.month.branch).flatMap((hidden) => {
    const row = tenGodOf(pillars.day.stem, hidden.stem);
    return [row.id, row.group];
  });
}

/** 격국 */
function gyeokgukReason({ row, pillars, judgment }: ReasonContext): MismatchReason {
  if (row.value === UNDECIDED_JUDGMENT) return 'source-undecided';
  const kinds = specialKindsOf(judgment);
  if (isSpecialGyeokguk(row.value)) {
    if (kinds.length === 0) return 'special-missed';
    const sameExtreme = isExtremeStrong(row.value) && kinds.some(isExtremeStrong);
    return sameExtreme ? 'special-name' : 'special-kind';
  }
  if (ELEMENT_PATTERN_TERM.test(row.term)) return 'element-pattern';
  return monthStemGyeokguk(pillars).includes(row.value) ? 'other-month-stem' : 'gyeokguk-selection';
}

/** 용신·희신·기신 */
function roleReason({ row, judgment, strengthOpposite }: ReasonContext): MismatchReason {
  if (row.value === UNDECIDED_JUDGMENT) return 'source-undecided';
  const { eokbu, johu } = judgment.yongsin;
  if (eokbu.status === 'held') return 'engine-held';
  if (eokbu.status === 'undecided') return 'engine-undecided';
  const element = elementOfJudgment(row.value);
  const isYongsin = row.item === 'yongsin';
  if (isYongsin && johu.auxiliary.some((item) => item.element === element)) {
    return 'johu-auxiliary';
  }
  if (strengthOpposite) return 'strength-opposite';
  if (isYongsin && row.term.includes(CONTROL_TERM)) return 'control-method';
  if (isYongsin && BLADE_TERM.test(row.term)) return 'blade-method';
  if (ADJACENT_ROLE.get(row.item) === roleOfElement(eokbu, element)) return 'adjacent-role';
  return isYongsin ? 'yongsin-selection' : 'role-assignment';
}

/** 어긋난 판단의 이유 */
function reasonOf(context: ReasonContext): MismatchReason {
  if (context.row.item === 'strength') return strengthReason(context);
  if (context.row.item === 'gyeokguk') return gyeokgukReason(context);
  return roleReason(context);
}

/** 판단 한 줄을 맞추고, 어긋나면 이유를 붙인다 */
function baselineOutcomeOf(context: Omit<ReasonContext, 'strengthOpposite'>, opposite: boolean) {
  const outcome = structureOutcome(context.judgment, context.row.item, context.row.value);
  const reason = outcome.holds ? null : reasonOf({ ...context, strengthOpposite: opposite });
  const category = reason === null ? null : categoryOfReason(reason);
  return { ...context.row, ...outcome, reason, category } satisfies BaselineOutcome;
}

/** 고전 명조 판단 전체를 한 프로파일(기본: 기본 프로파일, 시점 모름)로 맞춘다. 명조가 없으면 예외 */
export function classicalBaseline(
  charts: ReadonlyMap<string, FourPillars>,
  rows: readonly ClassicalJudgment[],
  profile: SchoolProfileDocument = getSchoolProfile(),
): BaselineOutcome[] {
  const judgments = new Map<string, ProfileJudgment>();
  const contextOf = (row: ClassicalJudgment) => {
    const pillars = charts.get(row.caseId);
    if (pillars === undefined) throw new Error(`명조가 없습니다: ${row.caseId}`);
    const judgment = judgments.get(row.caseId) ?? profileJudgmentOf(pillars, profile);
    judgments.set(row.caseId, judgment);
    return { row, pillars, judgment };
  };
  const opposite = new Set(
    rows
      .filter((row) => row.item === 'strength')
      .map((row) => baselineOutcomeOf(contextOf(row), false))
      .filter((outcome) => outcome.reason === 'strength-opposite')
      .map((outcome) => outcome.caseId),
  );
  return rows.map((row) => baselineOutcomeOf(contextOf(row), opposite.has(row.caseId)));
}

/** 항목 하나의 기준선 수치 */
export interface BaselineSummary {
  readonly item: StructureJudgmentKind;
  readonly total: number;
  readonly matched: number;
  /** 용신: 억부·보류한 사주의 잠정(T9.1)·조후 주용신과 각각 맞은 수 */
  readonly eokbu: number;
  readonly tentative: number;
  readonly johu: number;
  readonly categories: Readonly<Record<MismatchCategory, number>>;
}

/** 대조 결과를 항목별 수치로 모은다 (항목 순서는 처음 나온 순) */
export function summarizeBaseline(outcomes: readonly BaselineOutcome[]): BaselineSummary[] {
  const items = [...new Set(outcomes.map((outcome) => outcome.item))];
  return items.map((item) => {
    const rows = outcomes.filter((outcome) => outcome.item === item);
    const count = (test: (outcome: BaselineOutcome) => boolean) => rows.filter(test).length;
    const categories = Object.fromEntries(
      MISMATCH_CATEGORIES.map((category) => [category, count((row) => row.category === category)]),
    ) as Record<MismatchCategory, number>;
    return {
      item,
      total: rows.length,
      matched: count((row) => row.holds),
      eokbu: count((row) => row.methods.includes('eokbu')),
      tentative: count((row) => row.methods.includes('tentative')),
      johu: count((row) => row.methods.includes('johu')),
      categories,
    };
  });
}
