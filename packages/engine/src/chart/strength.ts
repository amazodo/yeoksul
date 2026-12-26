/**
 * 일간 강약 (T3.3, FR-STR-01~03): 득령·득지·득세로 일간을 돕는 힘과 빼는 힘을 견주어
 * 신강·신약·중화(경계)를 판단하고, 글자마다 기여를 남긴다 (전문가 모드 근거 표시, T3.9).
 *
 * 근거 (docs/tasks/T3.3-strength.md):
 * - 일주의 왕약도 먼저 월령으로 보되, 돕는 글자가 많으면 실령해도 강하다
 *   (DV-D31 『명리약언』 「看月令法」, DV-D33 『滴天髓阐微』 「衰旺」 得令만 보는 것은 死法)
 * - 뿌리: 長生·祿旺은 무겁고 墓庫·餘氣는 가볍다. 천간 비견 하나 < 여기·묘고 하나,
 *   비견 둘 < 장생·녹왕 하나 (DV-D33 「衰旺」)
 * - 돕는 글자는 비겁(帮)과 인성(助) (DV-D33 「形象」)
 * 가중치의 숫자는 문헌이 주지 않아 위 대소 관계를 지키는 값으로 정했다.
 */
import {
  DEFAULT_HIDDEN_STEMS_VARIANT,
  type Branch,
  type Citation,
  type FiveElement,
  type HiddenStemsVariant,
  type Stem,
  type StrengthBorderRule,
  type StrengthCombinationRule,
  type StrengthLevel,
  type StrengthMonthBasis,
  type StrengthRootRule,
  type TenGodGroup,
} from '@yeoksul/knowledge';

import type { SolarTermMoment } from '../calendar/solar-terms';
import { stemAttributes } from '../ganji/attributes';
import { hiddenStemsOf, mainStemOf, saryeongStemOf } from '../ganji/hidden-stems';
import { tenGodGroupOfElement } from '../ganji/ten-gods';
import type { UtcInstant } from '../types/calendar';
import type { FourPillars, PillarPosition } from '../types/pillars';
import { knownPillars } from './known-pillars';
import {
  strengthCombinationsOf,
  type StrengthCombination,
  type StrengthCombinationKind,
} from './strength-combinations';

/** 강약 점수 가중치. 천간 한 글자를 1로 둔다 */
export const STRENGTH_WEIGHTS = {
  /** 천간 한 글자 */
  stem: 1,
  /** 지지 한 글자의 본기 (지지가 천간보다 무겁다: 干多不如根重) */
  branch: 2,
  /** 장생·녹왕 뿌리: 천간 비견 둘보다 무겁다 */
  heavyRoot: 2.5,
  /** 여기·묘고 뿌리: 천간 비견 하나보다 무겁다 */
  lightRoot: 1.5,
  /** 월지 배수: 월령을 먼저 본다 */
  month: 2,
} as const;

/**
 * 강약 셈법의 근거 (docs/tasks/T3.3-strength.md 결정 1). 문헌은 뿌리·월령의 대소 관계만 주고,
 * 위 가중치는 그 관계를 지키는 가장 단순한 값이다. 화면의 '강약 셈법' 근거로 낸다 (T3.11)
 */
export const STRENGTH_SOURCES: readonly Citation[] = [
  {
    id: 'DV-D33',
    locator: '通神论 「十七、衰旺」 任氏曰 (長生·祿旺은 무거운 뿌리, 墓庫·餘氣는 가벼운 뿌리)',
  },
  {
    id: 'DV-D33',
    locator: '通神论 「九、干支总论」 任氏曰 (월령이 휴수여도 장생·녹왕이 있으면 약하지 않다)',
  },
  { id: 'DV-D31', locator: '卷一 「看月令法」 (일주의 왕약도 먼저 월령으로 본다)' },
];

/** 돕는 몫이 절반에서 이 폭 안이면 중화(경계)로 내고 단정하지 않는다 (FR-STR-03) */
export const STRENGTH_BALANCED_MARGIN = 0.05;

/** 돕는 몫과 빼는 몫이 같은 비율 */
const HALF = 0.5;

/** 하루 (밀리초) */
const DAY_MS = 86_400_000;

/** 뿌리 종류: 녹왕(본기가 같은 오행) / 장생(생지 중기) / 여기·묘고(고지 여기·중기) */
export type StrengthRootKind = 'rokwang' | 'jangsaeng' | 'yeogi-myogo';

/** 강약 요소: 득령(월지) / 득지(뿌리) / 득세(천간과 다른 지지의 인성) */
export type StrengthFactor = 'deukryeong' | 'deukji' | 'deukse';

/** 생지: 중기가 장생하는 천간 (寅 丙, 巳 庚, 申 壬, 亥 甲) */
const SAENGJI: readonly Branch[] = ['寅', '巳', '申', '亥'];

/** 고지: 여기는 餘氣, 중기는 墓庫 (예: 辰의 乙은 목의 여기, 癸는 수의 묘고) */
const GOJI: readonly Branch[] = ['辰', '未', '戌', '丑'];

/** noon-earth (RV-032): 午 안의 己는 戊·己 일간의 녹왕 뿌리 (己祿在午, 戊의 양인) */
const NOON_EARTH_ROOT: { readonly branch: Branch; readonly element: FiveElement } = {
  branch: '午',
  element: 'earth',
};

/** 뿌리 종류별 점수 */
const ROOT_SCORE: Readonly<Record<StrengthRootKind, number>> = {
  rokwang: STRENGTH_WEIGHTS.heavyRoot,
  jangsaeng: STRENGTH_WEIGHTS.heavyRoot,
  'yeogi-myogo': STRENGTH_WEIGHTS.lightRoot,
};

/** 글자 하나의 기여 (계산 과정) */
export interface StrengthContribution {
  readonly position: PillarPosition;
  readonly part: 'stem' | 'branch';
  /** 판단에 쓴 천간: 천간 자리면 그 글자, 지지면 본기·사령 천간 또는 뿌리가 된 지장간 */
  readonly stem: Stem;
  readonly tenGodGroup: TenGodGroup;
  /** 돕는 힘이면 득령·득지·득세 가운데 하나, 빼는 힘(식상·재성·관성)이면 null */
  readonly factor: StrengthFactor | null;
  readonly root: StrengthRootKind | null;
  /** 점수 (0보다 크다) */
  readonly score: number;
  /** 지지가 합으로 화신 오행이 되어 그 오행으로 셌으면 합의 종류 (T8.3 settings.strength.combinations) */
  readonly combined?: StrengthCombinationKind;
}

/** 요소 하나의 결과 */
export interface StrengthFactorResult {
  readonly factor: StrengthFactor;
  /** 득령: 월지 천간이 비겁·인성 / 득지: 뿌리가 있음 / 득세: 월지를 뺀 글자에서 돕는 힘이 빼는 힘보다 큼 */
  readonly met: boolean;
  readonly score: number;
}

/** 일간 강약 결과 */
export interface StrengthAnalysis {
  readonly dayMaster: Stem;
  readonly level: StrengthLevel;
  /** 돕는 몫이 절반보다 크면 strong (중화 경계일 때 어느 쪽에 가까운지) */
  readonly leaning: 'strong' | 'weak';
  /** 돕는 몫 = support / (support + opposition) */
  readonly supportRatio: number;
  readonly support: number;
  readonly opposition: number;
  /** 득령·득지·득세 순 */
  readonly factors: readonly StrengthFactorResult[];
  readonly contributions: readonly StrengthContribution[];
  /** 득령에 실제로 쓴 기준 (사령인데 절입 후 일수를 모르면 main) */
  readonly monthBasis: StrengthMonthBasis;
  /** 득령을 본 월지 천간 */
  readonly monthStem: Stem;
  /** 경계 보정(T4.4)으로 신약을 경계로 올렸는지 */
  readonly borderLifted: boolean;
}

/** 강약 판단 설정 (학파 프로파일 settings.strength·tableVariants) */
export interface StrengthOptions {
  readonly monthBasis?: StrengthMonthBasis;
  /** 월 절입 후 경과 일수: 사령 기준일 때만 쓴다 */
  readonly elapsedDaysInMonth?: number;
  readonly hiddenStemsVariant?: HiddenStemsVariant;
  /** 경계 보정 (T4.4): day-root면 돕는 몫 40~45%에 일지가 녹왕·장생 뿌리일 때 경계로 본다. 빠지면 기본(day-root) */
  readonly border?: StrengthBorderRule;
  /** 뿌리 (T8.3): noon-earth면 午 안의 己도 戊·己의 녹왕 뿌리. 빠지면 기본 */
  readonly roots?: StrengthRootRule;
  /** 지지 합 (T8.3): full이면 월지를 낀 온전한 삼합·방합을 화신 오행으로 센다. 빠지면 기본 */
  readonly combinations?: StrengthCombinationRule;
}

/** 경계 보정을 보는 돕는 몫의 아래 끝 (T4.4, 규칙표 1-③ 판정자 의견 40~45%) */
export const BORDER_ROOT_MIN_RATIO = 0.4;

/** 무거운 뿌리 (녹왕·장생) */
const HEAVY_ROOT_KINDS: ReadonlySet<StrengthRootKind> = new Set(['rokwang', 'jangsaeng']);

/** 일간 오행에서 본 천간의 십신 묶음 */
function groupOf(dayElement: FiveElement, stem: Stem): TenGodGroup {
  return tenGodGroupOfElement(dayElement, stemAttributes(stem).element);
}

/** 일간을 돕는 묶음인지 (비겁·인성) */
function helps(group: TenGodGroup): boolean {
  return group === 'bigeop' || group === 'inseong';
}

/** 뿌리를 볼 때 쓰는 표와 규칙 */
export interface RootTable {
  readonly variant: HiddenStemsVariant;
  readonly roots: StrengthRootRule;
}

/** noon-earth 규칙에서 午 안의 己가 일간의 녹왕 뿌리인지 */
function noonEarthRoot(dayElement: FiveElement, branch: Branch, roots: StrengthRootRule): boolean {
  return (
    roots === 'noon-earth' &&
    branch === NOON_EARTH_ROOT.branch &&
    dayElement === NOON_EARTH_ROOT.element
  );
}

/** 지지에 있는 그 오행의 뿌리 (가장 무거운 것 하나). 억부 규칙의 통근(rootedFree)에도 쓴다 */
export function rootOf(
  dayElement: FiveElement,
  branch: Branch,
  table: RootTable,
): { readonly kind: StrengthRootKind; readonly stem: Stem } | null {
  const same = hiddenStemsOf(branch, table.variant).filter(
    (hidden) => stemAttributes(hidden.stem).element === dayElement,
  );
  const main = same.find((hidden) => hidden.role === 'jeonggi');
  if (main !== undefined) return { kind: 'rokwang', stem: main.stem };
  const middle = same.find((hidden) => hidden.role === 'junggi');
  if (middle !== undefined && noonEarthRoot(dayElement, branch, table.roots)) {
    return { kind: 'rokwang', stem: middle.stem };
  }
  if (SAENGJI.includes(branch) && middle !== undefined) {
    return { kind: 'jangsaeng', stem: middle.stem };
  }
  const first = same[0];
  return GOJI.includes(branch) && first !== undefined
    ? { kind: 'yeogi-myogo', stem: first.stem }
    : null;
}

/** 천간 한 글자의 기여 */
function stemContribution(
  dayElement: FiveElement,
  position: PillarPosition,
  stem: Stem,
): StrengthContribution {
  const group = groupOf(dayElement, stem);
  const factor = helps(group) ? 'deukse' : null;
  return {
    position,
    part: 'stem',
    stem,
    tenGodGroup: group,
    factor,
    root: null,
    score: STRENGTH_WEIGHTS.stem,
  };
}

/** 지지의 돕는 힘: 본기(월지는 득령 천간)와 뿌리 가운데 센 것 하나 */
function branchSupport(
  dayElement: FiveElement,
  position: PillarPosition,
  commanding: Stem,
  root: ReturnType<typeof rootOf>,
): StrengthContribution | null {
  const group = groupOf(dayElement, commanding);
  const scale = position === 'month' ? STRENGTH_WEIGHTS.month : 1;
  const mainScore =
    group === 'bigeop' ? STRENGTH_WEIGHTS.heavyRoot : helps(group) ? STRENGTH_WEIGHTS.branch : 0;
  const rootScore = root === null ? 0 : ROOT_SCORE[root.kind];
  if (mainScore === 0 && root === null) return null;
  const useRoot = root !== null && rootScore > mainScore;
  const factor: StrengthFactor =
    position === 'month' && helps(group)
      ? 'deukryeong'
      : useRoot || group === 'bigeop'
        ? 'deukji'
        : 'deukse';
  return {
    position,
    part: 'branch',
    stem: useRoot ? root.stem : commanding,
    tenGodGroup: useRoot ? 'bigeop' : group,
    factor,
    root: useRoot ? root.kind : group === 'bigeop' ? 'rokwang' : null,
    score: Math.max(mainScore, rootScore) * scale,
  };
}

/** 지지 한 글자의 기여: 돕는 힘과, 본기가 식상·재성·관성이면 빼는 힘 */
function branchContributions(
  dayElement: FiveElement,
  position: PillarPosition,
  branch: Branch,
  commanding: Stem,
  table: RootTable,
): StrengthContribution[] {
  const support = branchSupport(
    dayElement,
    position,
    commanding,
    rootOf(dayElement, branch, table),
  );
  const group = groupOf(dayElement, commanding);
  const scale = position === 'month' ? STRENGTH_WEIGHTS.month : 1;
  const opposition: StrengthContribution | null = helps(group)
    ? null
    : {
        position,
        part: 'branch',
        stem: commanding,
        tenGodGroup: group,
        factor: null,
        root: null,
        score: STRENGTH_WEIGHTS.branch * scale,
      };
  return [support, opposition].filter((item): item is StrengthContribution => item !== null);
}

/**
 * 합으로 화신 오행이 된 지지의 기여: 화신이 비겁이면 녹왕처럼, 인성이면 본기처럼 돕고, 그 밖이면 뺀다.
 * 지장간 뿌리는 화신으로 바뀌었으므로 따로 보지 않는다 (RV-033 '화신 오행으로 센다')
 */
function combinedContribution(
  dayElement: FiveElement,
  position: PillarPosition,
  combination: StrengthCombination,
): StrengthContribution {
  const group = groupOf(dayElement, combination.stem);
  const scale = position === 'month' ? STRENGTH_WEIGHTS.month : 1;
  const bigeop = group === 'bigeop';
  const base = bigeop ? STRENGTH_WEIGHTS.heavyRoot : STRENGTH_WEIGHTS.branch;
  const factor: StrengthFactor | null = !helps(group)
    ? null
    : position === 'month'
      ? 'deukryeong'
      : bigeop
        ? 'deukji'
        : 'deukse';
  return {
    position,
    part: 'branch',
    stem: combination.stem,
    tenGodGroup: group,
    factor,
    root: bigeop ? 'rokwang' : null,
    score: base * scale,
    combined: combination.kind,
  };
}

/** 득령을 볼 월지 천간: 사령 기준이고 경과 일수를 알면 사령 천간, 아니면 본기 */
function monthCommand(
  branch: Branch,
  options: StrengthOptions,
  variant: HiddenStemsVariant,
): { readonly stem: Stem; readonly basis: StrengthMonthBasis } {
  const days = options.elapsedDaysInMonth;
  if (options.monthBasis === 'saryeong' && days !== undefined) {
    return { stem: saryeongStemOf(branch, days, variant).stem, basis: 'saryeong' };
  }
  return { stem: mainStemOf(branch, variant), basis: 'main' };
}

/** 점수 합 */
function total(items: readonly StrengthContribution[]): number {
  return items.reduce((sum, item) => sum + item.score, 0);
}

/** 득령·득지·득세 결과 */
function factorResults(
  contributions: readonly StrengthContribution[],
  monthHelps: boolean,
): StrengthFactorResult[] {
  const scoreOf = (factor: StrengthFactor): number =>
    total(contributions.filter((item) => item.factor === factor));
  const outside = contributions.filter(
    (item) => !(item.position === 'month' && item.part === 'branch'),
  );
  const outsideSupport = total(outside.filter((item) => item.factor !== null));
  const outsideOpposition = total(outside.filter((item) => item.factor === null));
  return [
    { factor: 'deukryeong', met: monthHelps, score: scoreOf('deukryeong') },
    {
      factor: 'deukji',
      met: contributions.some((item) => item.root !== null),
      score: scoreOf('deukji'),
    },
    { factor: 'deukse', met: outsideSupport > outsideOpposition, score: scoreOf('deukse') },
  ];
}

/** 돕는 몫으로 강약을 정한다 */
function levelOf(supportRatio: number): StrengthLevel {
  if (Math.abs(supportRatio - HALF) <= STRENGTH_BALANCED_MARGIN) return 'balanced';
  return supportRatio > HALF ? 'strong' : 'weak';
}

/** 기본 프로파일의 경계 보정 (T7.4 자문 전 기본값, 경계 잠정 용신 leaning과 함께 쓴다) */
export const DEFAULT_STRENGTH_BORDER: StrengthBorderRule = 'day-root';

/** 기본 프로파일의 뿌리 (T8.3 자문 전 기본값) */
export const DEFAULT_STRENGTH_ROOTS: StrengthRootRule = 'basic';

/** 기본 프로파일의 지지 합 (T8.3 자문 전 기본값) */
export const DEFAULT_STRENGTH_COMBINATIONS: StrengthCombinationRule = 'none';

/** 경계 보정에서 녹왕·장생 뿌리를 보는 지지 자리 */
const BORDER_ROOT_POSITIONS: Readonly<Record<StrengthBorderRule, readonly PillarPosition[]>> = {
  none: [],
  'day-root': ['day'],
  'day-year-root': ['day', 'year'],
};

/**
 * 경계 보정 (T4.4): 신약이어도 돕는 몫이 40% 이상이고 일지가 녹왕·장생 뿌리면 경계로 끌어올린다.
 * 일지는 일간에 가장 가깝다 (DV-D31 「看日主法」). day-year-root는 연지도 본다 (DV-D33 「伤官」 例6 日主坐长生·年支禄旺).
 * 월지는 득령으로 이미 두 배를 받으므로 보지 않는다.
 */
function borderLifted(
  supportRatio: number,
  contributions: readonly StrengthContribution[],
  rule: StrengthBorderRule,
): boolean {
  const positions = BORDER_ROOT_POSITIONS[rule];
  if (positions.length === 0 || supportRatio < BORDER_ROOT_MIN_RATIO) return false;
  return contributions.some(
    (item) =>
      positions.includes(item.position) &&
      item.part === 'branch' &&
      item.root !== null &&
      HEAVY_ROOT_KINDS.has(item.root),
  );
}

/** 기여를 셀 때 함께 보는 것 */
interface ContributionContext {
  readonly dayElement: FiveElement;
  readonly monthStem: Stem;
  readonly table: RootTable;
  readonly combinations: ReadonlyMap<PillarPosition, StrengthCombination>;
}

/** 아는 기둥의 글자마다 기여 (일간은 빼고, 월지는 득령 천간으로, 합으로 바뀐 지지는 화신 오행으로 본다) */
function contributionsOf(pillars: FourPillars, ctx: ContributionContext): StrengthContribution[] {
  const { dayElement, table } = ctx;
  return knownPillars(pillars).flatMap(([position, ganji]) => {
    const stem = position === 'day' ? [] : [stemContribution(dayElement, position, ganji.stem)];
    const combination = ctx.combinations.get(position);
    if (combination !== undefined) {
      return [...stem, combinedContribution(dayElement, position, combination)];
    }
    const commanding =
      position === 'month' ? ctx.monthStem : mainStemOf(ganji.branch, table.variant);
    return [...stem, ...branchContributions(dayElement, position, ganji.branch, commanding, table)];
  });
}

/** 득령했는지: 월지가 합으로 바뀌었으면 화신 오행, 아니면 득령 천간으로 본다 */
function monthHelpsOf(
  dayElement: FiveElement,
  monthStem: Stem,
  combinations: ReadonlyMap<PillarPosition, StrengthCombination>,
): boolean {
  return helps(groupOf(dayElement, combinations.get('month')?.stem ?? monthStem));
}

/** 설정에 맞춰 글자마다 기여를 셈한다 (뿌리 규칙·지지 합) */
function contributionsFor(
  pillars: FourPillars,
  monthStem: Stem,
  variant: HiddenStemsVariant,
  options: StrengthOptions,
): {
  readonly contributions: StrengthContribution[];
  readonly combinations: ReadonlyMap<PillarPosition, StrengthCombination>;
} {
  const combinations = strengthCombinationsOf(
    pillars,
    options.combinations ?? DEFAULT_STRENGTH_COMBINATIONS,
  );
  const contributions = contributionsOf(pillars, {
    dayElement: stemAttributes(pillars.day.stem).element,
    monthStem,
    table: { variant, roots: options.roots ?? DEFAULT_STRENGTH_ROOTS },
    combinations,
  });
  return { contributions, combinations };
}

/**
 * 일간 강약을 판단한다 (FR-STR-01). 시각을 모르면 시주를 빼고 본다.
 * 득령은 월지 본기, 사령 기준이면 출생일에 사령하는 지장간으로 본다 (학파 프로파일 settings.strength).
 */
export function analyzeStrength(
  pillars: FourPillars,
  options: StrengthOptions = {},
): StrengthAnalysis {
  const dayMaster = pillars.day.stem;
  const dayElement = stemAttributes(dayMaster).element;
  const variant = options.hiddenStemsVariant ?? DEFAULT_HIDDEN_STEMS_VARIANT;
  const month = monthCommand(pillars.month.branch, options, variant);
  const { contributions, combinations } = contributionsFor(pillars, month.stem, variant, options);
  const support = total(contributions.filter((item) => item.factor !== null));
  const opposition = total(contributions.filter((item) => item.factor === null));
  const supportRatio = support / (support + opposition);
  const baseLevel = levelOf(supportRatio);
  const lifted =
    baseLevel === 'weak' &&
    borderLifted(supportRatio, contributions, options.border ?? DEFAULT_STRENGTH_BORDER);
  return {
    dayMaster,
    level: lifted ? 'balanced' : baseLevel,
    borderLifted: lifted,
    leaning: supportRatio > HALF ? 'strong' : 'weak',
    supportRatio,
    support,
    opposition,
    factors: factorResults(contributions, monthHelpsOf(dayElement, month.stem, combinations)),
    contributions,
    monthBasis: month.basis,
    monthStem: month.stem,
  };
}

/** 월 절입 후 경과 일수 (사령 기준 강약·격국에 넘긴다) */
export function elapsedDaysSinceJeol(birth: UtcInstant, jeol: SolarTermMoment): number {
  return (birth.epochMilliseconds - jeol.instant.epochMilliseconds) / DAY_MS;
}
