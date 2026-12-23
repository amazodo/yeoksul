/**
 * 명조 판단 어휘 (data/reference/textbook-charts T2.1, classical-charts T3.2).
 * 판단 항목 코드는 '<종류>' 또는 '<종류>.<대상>'이고, 값은 지식 데이터의 기호 어휘를 쓴다.
 * 원국 구조(십신·12운성·합충·신살)는 T2.1, 강약·용신·격국은 T3.2에서 더했다.
 * 엔진 대조(T2.2·T3.10)도 이 어휘로 원문 판단과 엔진 결과를 맞춘다.
 */
import {
  BRANCHES,
  EXTENDED_SINSAL_IDS,
  FIVE_ELEMENTS,
  SINSAL_IDS,
  STEMS,
  TEN_GOD_GROUPS,
  TEN_GODS,
  TWELVE_STAGES,
  type ExtendedSinsalId,
  type SinsalId,
} from './constants';

/** 기둥 자리 (연·월·일·시) */
export const CHART_POSITIONS = ['year', 'month', 'day', 'hour'] as const;
export type ChartPosition = (typeof CHART_POSITIONS)[number];

/** 기둥 안의 부분: 천간 / 지지 / 기둥 전체 */
export const CHART_PARTS = ['Stem', 'Branch', 'Pillar'] as const;
export type ChartPart = (typeof CHART_PARTS)[number];

/** 글자 자리 (예: monthStem, dayBranch, dayPillar) */
export type ChartSlot = `${ChartPosition}${ChartPart}`;

/** 글자 자리 전체 (연간·연지·연주 … 시주) */
export const CHART_SLOTS: readonly ChartSlot[] = CHART_POSITIONS.flatMap((position) =>
  CHART_PARTS.map((part): ChartSlot => `${position}${part}`),
);

/** 십신을 적을 수 있는 자리 (일간 자신은 빼고, 지지는 정기 기준) */
export const TEN_GOD_SLOTS = [
  'yearStem',
  'monthStem',
  'hourStem',
  'yearBranch',
  'monthBranch',
  'dayBranch',
  'hourBranch',
] as const satisfies readonly ChartSlot[];
export type TenGodSlot = (typeof TEN_GOD_SLOTS)[number];

/** 천간 사이 관계: 합 / 충 */
export const STEM_RELATION_JUDGMENTS = ['combination', 'clash'] as const;

/** 지지 사이 관계: 육합 / 반합(두 글자 삼합, 엔진에 아직 없음) / 충 / 형 / 파 / 해 / 원진 */
export const BRANCH_RELATION_JUDGMENTS = [
  'six-combination',
  'half-combination',
  'clash',
  'punishment',
  'destruction',
  'harm',
  'wonjin',
] as const;

/** 세 지지 묶음: 삼합 / 방합 */
export const BRANCH_GROUP_KINDS = ['three-combination', 'directional-combination'] as const;

/** 공망 기준: 일주 / 연주 */
export const GONGMANG_BASES = ['day', 'year'] as const;

/** 일간 강약 (T3.2): 강 / 약 / 중화 / 극강(旺極) / 극약(衰極) */
export const STRENGTH_JUDGMENTS = [
  'strong',
  'weak',
  'balanced',
  'extreme-strong',
  'extreme-weak',
] as const;

/** 용신 계열 판단 (T3.2): 용신 / 희신 / 기신. 값은 천간(원문이 천간을 짚을 때) 또는 오행 */
export const YONGSIN_JUDGMENT_KINDS = ['yongsin', 'huisin', 'gisin'] as const;

/** 정격 (T3.2): 십신 격(비견·겁재 제외)과 건록격·양인(월겁)격 */
export const REGULAR_GYEOKGUK = [
  'siksin',
  'sanggwan',
  'pyeonjae',
  'jeongjae',
  'pyeongwan',
  'jeonggwan',
  'pyeonin',
  'jeongin',
  'geollok',
  'yangin',
] as const;

export type RegularGyeokguk = (typeof REGULAR_GYEOKGUK)[number];

/** 종격 (T3.2): 종왕·종강·종아·종재·종살(종관 포함)·종세. 가종(假從)은 원문 용어(term)로 구분 */
export const FOLLOW_GYEOKGUK = [
  'jongwang',
  'jonggang',
  'jonga',
  'jongjae',
  'jongsal',
  'jongse',
] as const;

export type FollowGyeokguk = (typeof FOLLOW_GYEOKGUK)[number];

/** 오행이 붙는 특수격 (T3.2): 전왕(一行得氣: 곡직·염상·가색·종혁·윤하)·화기(化氣) */
export const ELEMENT_GYEOKGUK_KINDS = ['jeonwang', 'hwagi'] as const;

/** 판단 보류 (T3.2): 원문이 강약·격국·용신을 정하지 않았거나 후보를 둘 이상 든 경우 */
export const UNDECIDED_JUDGMENT = 'undecided';

/** 신살 ID (1군 + 2군) */
const ALL_SINSAL_IDS: readonly (SinsalId | ExtendedSinsalId)[] = [
  ...SINSAL_IDS,
  ...EXTENDED_SINSAL_IDS,
];

/** 판단 항목 하나 (코드를 풀어 놓은 것) */
export type ChartJudgmentItem =
  | { kind: 'tenGod'; slot: TenGodSlot }
  | { kind: 'hiddenStem' | 'twelveStage'; position: ChartPosition }
  | { kind: 'stemRelation' | 'branchRelation'; positions: readonly [ChartPosition, ChartPosition] }
  | { kind: 'branchGroup' }
  | { kind: 'gongmang'; basis: (typeof GONGMANG_BASES)[number] }
  | { kind: 'sinsal'; sinsal: SinsalId | ExtendedSinsalId }
  | { kind: 'strength' | 'gyeokguk' }
  | { kind: (typeof YONGSIN_JUDGMENT_KINDS)[number] };

/** 목록에 있는 값인지 (타입 좁히기) */
function isOneOf<T extends string>(list: readonly T[], value: string | undefined): value is T {
  return value !== undefined && (list as readonly string[]).includes(value);
}

/** 'year-month'처럼 앞 기둥이 먼저인 두 기둥 */
function positionPairOf(target: string | undefined): [ChartPosition, ChartPosition] | undefined {
  const [first, second, extra] = (target ?? '').split('-');
  if (
    extra !== undefined ||
    !isOneOf(CHART_POSITIONS, first) ||
    !isOneOf(CHART_POSITIONS, second)
  ) {
    return undefined;
  }
  const ordered = CHART_POSITIONS.indexOf(first) < CHART_POSITIONS.indexOf(second);
  return ordered ? [first, second] : undefined;
}

/** 판단 항목 코드를 푼다. 어휘에 없으면 undefined */
export function parseChartJudgmentItem(code: string): ChartJudgmentItem | undefined {
  const [kind, target, extra] = code.split('.');
  if (extra !== undefined) return undefined;
  switch (kind) {
    case 'tenGod':
      return isOneOf(TEN_GOD_SLOTS, target) ? { kind, slot: target } : undefined;
    case 'hiddenStem':
    case 'twelveStage':
      return isOneOf(CHART_POSITIONS, target) ? { kind, position: target } : undefined;
    case 'stemRelation':
    case 'branchRelation': {
      const positions = positionPairOf(target);
      return positions === undefined ? undefined : { kind, positions };
    }
    case 'branchGroup':
      return target === undefined ? { kind } : undefined;
    case 'gongmang':
      return isOneOf(GONGMANG_BASES, target) ? { kind, basis: target } : undefined;
    case 'sinsal':
      return isOneOf(ALL_SINSAL_IDS, target) ? { kind, sinsal: target } : undefined;
    case 'strength':
    case 'gyeokguk':
    case 'yongsin':
    case 'huisin':
    case 'gisin':
      return target === undefined ? { kind } : undefined;
    default:
      return undefined;
  }
}

/** 세 지지 묶음 값 (예: three-combination.fire) */
const BRANCH_GROUP_VALUES: ReadonlySet<string> = new Set(
  BRANCH_GROUP_KINDS.flatMap((kind) => FIVE_ELEMENTS.map((element) => `${kind}.${element}`)),
);

/** 격국 값 (예: jeonggwan, inseong, jongjae, hwagi.earth) */
const GYEOKGUK_VALUES: ReadonlySet<string> = new Set([
  ...REGULAR_GYEOKGUK,
  ...TEN_GOD_GROUPS,
  ...FOLLOW_GYEOKGUK,
  ...ELEMENT_GYEOKGUK_KINDS.flatMap((kind) => FIVE_ELEMENTS.map((element) => `${kind}.${element}`)),
]);

/** 공망으로 빠지는 지지 수 */
const GONGMANG_BRANCH_COUNT = 2;

/** 공망 값: 서로 다른 지지 두 글자 (예: 戌亥. 지지 한자는 모두 UTF-16 한 단위) */
function isBranchPair(value: string): boolean {
  const [first, second] = [value.charAt(0), value.charAt(1)];
  return (
    value.length === GONGMANG_BRANCH_COUNT &&
    isOneOf(BRANCHES, first) &&
    isOneOf(BRANCHES, second) &&
    first !== second
  );
}

/** 판단 항목에 맞는 값인지 */
export function isValidChartJudgmentValue(item: ChartJudgmentItem, value: string): boolean {
  switch (item.kind) {
    case 'tenGod':
      return isOneOf(TEN_GODS, value) || isOneOf(TEN_GOD_GROUPS, value);
    case 'hiddenStem':
      return isOneOf(STEMS, value);
    case 'twelveStage':
      return isOneOf(TWELVE_STAGES, value);
    case 'stemRelation':
      return isOneOf(STEM_RELATION_JUDGMENTS, value);
    case 'branchRelation':
      return isOneOf(BRANCH_RELATION_JUDGMENTS, value);
    case 'branchGroup':
      return BRANCH_GROUP_VALUES.has(value);
    case 'gongmang':
      return isBranchPair(value);
    case 'sinsal':
      return isOneOf(CHART_SLOTS, value);
    case 'strength':
    case 'gyeokguk':
    case 'yongsin':
    case 'huisin':
    case 'gisin':
      return value === UNDECIDED_JUDGMENT || isValidAnalysisValue(item.kind, value);
  }
}

/** 강약·격국·용신 계열 값인지 (판단 보류 값은 isValidChartJudgmentValue가 따로 받는다) */
function isValidAnalysisValue(
  kind: 'strength' | 'gyeokguk' | (typeof YONGSIN_JUDGMENT_KINDS)[number],
  value: string,
): boolean {
  if (kind === 'strength') return isOneOf(STRENGTH_JUDGMENTS, value);
  if (kind === 'gyeokguk') return GYEOKGUK_VALUES.has(value);
  return isOneOf(STEMS, value) || isOneOf(FIVE_ELEMENTS, value);
}

/** 글자 자리가 속한 기둥 */
export function positionOfSlot(slot: ChartSlot): ChartPosition {
  return CHART_POSITIONS.find((position) => slot.startsWith(position)) ?? 'day';
}

/** 판단이 가리키는 기둥들 (그 기둥이 명조에 있어야 한다). 값이 어휘에 없으면 빈 목록 */
export function positionsOfJudgment(item: ChartJudgmentItem, value: string): ChartPosition[] {
  switch (item.kind) {
    case 'tenGod':
      return [positionOfSlot(item.slot)];
    case 'hiddenStem':
    case 'twelveStage':
      return [item.position];
    case 'stemRelation':
    case 'branchRelation':
      return [...item.positions];
    case 'sinsal':
      return isOneOf(CHART_SLOTS, value) ? [positionOfSlot(value)] : [];
    default:
      return [];
  }
}
