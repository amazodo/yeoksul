/**
 * 억부·조후 용신 비교 (T3.8, FR-YS-04): 두 결과를 함께 내고 관계를 하나로 분류한다.
 * 관계마다 설명은 규칙 카드(yongsin-comparison, 사실 chart.yongsin.relation)가 맡는다.
 */
import {
  DEFAULT_HIDDEN_STEMS_VARIANT,
  type Branch,
  type FiveElement,
  type HiddenStemsVariant,
  type MonthHalf,
  type YongsinRelation,
  type SpecialStructureSettings,
  type YongsinRole,
} from '@yeoksul/knowledge';

import { stemAttributes } from '../ganji/attributes';
import { hiddenStemsOf } from '../ganji/hidden-stems';
import type { FourPillars } from '../types/pillars';
import type { EokbuRuleOptions, YongsinRoleOptions } from './eokbu-yongsin';
import { knownPillars } from './known-pillars';
import { johuYongsin, type JohuYongsin } from './johu-yongsin';
import { eokbuJudgment, type EokbuJudgment } from './special-structures';
import type { StrengthAnalysis } from './strength';

/** 억부·조후 비교 결과 */
export interface YongsinComparison {
  /** 억부 용신 또는 판단 보류 (T3.4·T3.7) */
  readonly eokbu: EokbuJudgment;
  /** 조후 용신 (T3.5) */
  readonly johu: JohuYongsin;
  readonly relation: YongsinRelation;
  /** 조후 급: 한겨울에 火가, 한여름에 水가 원국에 없어 조후를 앞세울 만한지 (T4.4, 규칙표 3-②) */
  readonly johuUrgent: boolean;
}

export interface YongsinComparisonOptions {
  readonly hiddenStemsVariant?: HiddenStemsVariant;
  /** 그달 중기 앞/뒤: 조후의 보름 나뉜 칸에 쓴다 */
  readonly monthHalf?: MonthHalf;
  /** 희신·기신 정의 (기본: 기본 프로파일) */
  readonly roles?: YongsinRoleOptions;
  /** 억부 규칙 변형·경계 처리 (T4.4) */
  readonly rules?: EokbuRuleOptions;
  /** 특수 구조 조건 (T4.4) */
  readonly special?: SpecialStructureSettings;
}

/** 조후 급을 보는 계절과 그때 원국에 있어야 할 오행 (亥子丑월 火, 巳午未월 水) */
const URGENT_SEASONS: readonly {
  readonly months: readonly Branch[];
  readonly needed: FiveElement;
}[] = [
  { months: ['亥', '子', '丑'], needed: 'fire' },
  { months: ['巳', '午', '未'], needed: 'water' },
];

/** 조후 급: 극단 계절에 그 기후를 푸는 오행이 일간 밖의 천간·지장간에 하나도 없다 */
export function johuUrgentOf(pillars: FourPillars, variant: HiddenStemsVariant): boolean {
  const season = URGENT_SEASONS.find((item) => item.months.includes(pillars.month.branch));
  if (season === undefined) return false;
  const stems = knownPillars(pillars).flatMap(([position, ganji]) => [
    ...(position === 'day' ? [] : [ganji.stem]),
    ...hiddenStemsOf(ganji.branch, variant).map((item) => item.stem),
  ]);
  return !stems.some((stem) => stemAttributes(stem).element === season.needed);
}

/** 조후 주용신이 억부 역할로 이것이면 부딪힘 */
const CONFLICT_ROLES: ReadonlySet<YongsinRole> = new Set(['gisin', 'gusin']);

/** 억부 결과와 조후 결과의 관계 (YONGSIN_RELATIONS 순서대로 먼저 맞는 것) */
export function yongsinRelationOf(eokbu: EokbuJudgment, johu: JohuYongsin): YongsinRelation {
  if (eokbu.status === 'held') return 'eokbu-held';
  const yongsin = eokbu.roles.find((item) => item.role === 'yongsin')?.element;
  if (eokbu.status === 'undecided' || yongsin === undefined) return 'eokbu-undecided';
  const primary = new Set<FiveElement>(johu.primary.map((item) => item.element));
  if (primary.has(yongsin)) return 'same';
  if (johu.auxiliary.some((item) => item.element === yongsin)) return 'johu-auxiliary';
  const primaryRoles = eokbu.roles
    .filter((item) => primary.has(item.element))
    .map((item) => item.role);
  if (primaryRoles.some((role) => CONFLICT_ROLES.has(role))) return 'conflict';
  if (primaryRoles.includes('huisin')) return 'johu-favorable';
  return 'different';
}

/** 억부(특수 구조 보류 포함)와 조후를 함께 내고 관계를 붙인다 */
export function compareYongsin(
  pillars: FourPillars,
  strength: StrengthAnalysis,
  options: YongsinComparisonOptions = {},
): YongsinComparison {
  const { roles, rules, special } = options;
  const variant = options.hiddenStemsVariant ?? DEFAULT_HIDDEN_STEMS_VARIANT;
  const eokbu = eokbuJudgment(pillars, strength, {
    ...(roles === undefined ? {} : { roles }),
    ...(rules === undefined ? {} : { rules }),
    ...(special === undefined ? {} : { special }),
    hiddenStemsVariant: variant,
  });
  const johu = johuYongsin(pillars, variant, options.monthHalf);
  const johuUrgent = johuUrgentOf(pillars, variant);
  return { eokbu, johu, relation: yongsinRelationOf(eokbu, johu), johuUrgent };
}
