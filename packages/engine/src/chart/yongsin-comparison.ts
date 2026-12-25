/**
 * 억부·조후 용신 비교 (T3.8, FR-YS-04): 두 결과를 함께 내고 관계를 하나로 분류한다.
 * 관계마다 설명은 규칙 카드(yongsin-comparison, 사실 chart.yongsin.relation)가 맡는다.
 */
import {
  DEFAULT_HIDDEN_STEMS_VARIANT,
  type FiveElement,
  type HiddenStemsVariant,
  type MonthHalf,
  type YongsinRelation,
  type YongsinRole,
} from '@yeoksul/knowledge';

import type { FourPillars } from '../types/pillars';
import type { YongsinRoleOptions } from './eokbu-yongsin';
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
}

export interface YongsinComparisonOptions {
  readonly hiddenStemsVariant?: HiddenStemsVariant;
  /** 그달 중기 앞/뒤: 조후의 보름 나뉜 칸에 쓴다 */
  readonly monthHalf?: MonthHalf;
  /** 희신·기신 정의 (기본: 기본 프로파일) */
  readonly roles?: YongsinRoleOptions;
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
  const eokbu = eokbuJudgment(pillars, strength, options.roles);
  const johu = johuYongsin(
    pillars,
    options.hiddenStemsVariant ?? DEFAULT_HIDDEN_STEMS_VARIANT,
    options.monthHalf,
  );
  return { eokbu, johu, relation: yongsinRelationOf(eokbu, johu) };
}
