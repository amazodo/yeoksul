/**
 * 억부 용신 (T3.4, FR-YS-01): 일간 강약(T3.3)에 따라 용신의 십신 묶음을 고르고,
 * 용신 오행과의 관계로 희신·기신·구신·한신을 정한다. 구신·한신은 전문가 모드에서만 보인다 (T3.9).
 * 규칙과 출처는 지식 데이터 eokbu-yongsin·yongsin-roles 표에 있다 (docs/tasks/T3.4-eokbu-yongsin.md).
 */
import {
  FIVE_ELEMENTS,
  TEN_GOD_GROUPS,
  type EokbuYongsinRow,
  type FiveElement,
  type TenGodGroup,
  type YongsinAbundance,
  type YongsinRole,
} from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';

import { stemAttributes } from '../ganji/attributes';
import { elementRelation, tenGodGroupOfElement } from '../ganji/ten-gods';
import type { StrengthAnalysis } from './strength';

/** 신약일 때 가장 센 빼는 힘을 고르는 순서 (점수가 같으면 앞) */
const WEAK_DOMINANT_ORDER: readonly TenGodGroup[] = ['gwanseong', 'siksang', 'jaeseong'];

/** 신강일 때 가장 센 돕는 힘을 고르는 순서 (점수가 같으면 앞) */
const STRONG_DOMINANT_ORDER: readonly TenGodGroup[] = ['bigeop', 'inseong'];

/** 일간을 돕는 묶음 */
const HELPING_GROUPS: readonly TenGodGroup[] = ['bigeop', 'inseong'];

/** 역할 하나: 오행과, 일간에서 본 십신 묶음 */
export interface YongsinRoleElement {
  readonly role: YongsinRole;
  readonly element: FiveElement;
  readonly tenGodGroup: TenGodGroup;
  /** 원국 글자(지장간 뿌리 포함)에 이 묶음이 있는지 */
  readonly inChart: boolean;
}

/** 억부 용신 결과 */
export interface EokbuYongsin {
  /** decided: 용신을 정함 / undecided: 중화(경계)라 단정하지 않음 (FR-STR-03) */
  readonly status: 'decided' | 'undecided';
  /** 쓴 규칙 (id·설명·출처). 보류면 null */
  readonly rule: EokbuYongsinRow | null;
  /** 신약이면 가장 센 빼는 힘, 신강이면 가장 센 돕는 힘. 보류면 null */
  readonly dominant: TenGodGroup | null;
  /** 용신·희신·기신·구신·한신 순. 보류면 빈 배열 */
  readonly roles: readonly YongsinRoleElement[];
  /** 십신 묶음별 강약 점수 (계산 과정) */
  readonly groupScores: Readonly<Record<TenGodGroup, number>>;
}

/** 강약 기여를 십신 묶음별로 더한다 */
export function groupScoresOf(strength: StrengthAnalysis): Record<TenGodGroup, number> {
  const scores = Object.fromEntries(TEN_GOD_GROUPS.map((group) => [group, 0])) as Record<
    TenGodGroup,
    number
  >;
  for (const item of strength.contributions) scores[item.tenGodGroup] += item.score;
  return scores;
}

/** 후보 가운데 점수가 가장 큰 묶음 (같으면 순서가 앞인 것) */
function dominantOf(
  scores: Record<TenGodGroup, number>,
  order: readonly TenGodGroup[],
): TenGodGroup {
  return order.reduce((best, group) => (scores[group] > scores[best] ? group : best));
}

/** 일간 오행에서 십신 묶음에 해당하는 오행 */
function elementOfGroup(dayElement: FiveElement, group: TenGodGroup): FiveElement {
  const found = FIVE_ELEMENTS.find(
    (element) => tenGodGroupOfElement(dayElement, element) === group,
  );
  if (found === undefined) throw new Error(`십신 묶음의 오행을 찾을 수 없습니다: ${group}`);
  return found;
}

/** 규칙 행의 조건이 모두 맞는지 */
function ruleHolds(
  row: EokbuYongsinRow,
  dominant: TenGodGroup,
  monthGroup: TenGodGroup,
  scores: Record<TenGodGroup, number>,
): boolean {
  const monthDraining = !HELPING_GROUPS.includes(monthGroup);
  return (
    (row.dominant === undefined || row.dominant === dominant) &&
    (row.monthDraining === undefined || row.monthDraining === monthDraining) &&
    (row.present === undefined || scores[row.present] > 0)
  );
}

/**
 * 용신 오행에서 희신·기신·구신·한신을 정한다 (yongsin-roles 표, 「闲神」).
 * 억부 용신은 모자란 기운이라 기본이 deficient다.
 */
export function yongsinRolesOf(
  dayElement: FiveElement,
  yongsin: FiveElement,
  abundance: YongsinAbundance,
  scores: Readonly<Record<TenGodGroup, number>>,
): YongsinRoleElement[] {
  const toRole = (role: YongsinRole, element: FiveElement): YongsinRoleElement => {
    const group = tenGodGroupOfElement(dayElement, element);
    return { role, element, tenGodGroup: group, inChart: scores[group] > 0 };
  };
  const others = getJudgmentRows('yongsin-roles')
    .filter((row) => row.abundance === abundance)
    .map((row) => {
      const element = FIVE_ELEMENTS.find(
        (item) => item !== yongsin && elementRelation(yongsin, item) === row.relation,
      );
      if (element === undefined) throw new Error(`역할 오행을 찾을 수 없습니다: ${row.role}`);
      return toRole(row.role, element);
    });
  return [toRole('yongsin', yongsin), ...others];
}

/**
 * 억부 용신을 정한다 (FR-YS-01). 중화(경계)이면 용신을 단정하지 않는다.
 * 규칙은 eokbu-yongsin 표의 강약이 같은 행 가운데 조건이 맞는 첫 행이다.
 */
export function eokbuYongsin(strength: StrengthAnalysis): EokbuYongsin {
  const groupScores = groupScoresOf(strength);
  const { level } = strength;
  if (level === 'balanced') {
    return { status: 'undecided', rule: null, dominant: null, roles: [], groupScores };
  }
  const dayElement = stemAttributes(strength.dayMaster).element;
  const monthGroup = tenGodGroupOfElement(dayElement, stemAttributes(strength.monthStem).element);
  const dominant = dominantOf(
    groupScores,
    level === 'weak' ? WEAK_DOMINANT_ORDER : STRONG_DOMINANT_ORDER,
  );
  const rule = getJudgmentRows('eokbu-yongsin').find(
    (row) => row.strength === level && ruleHolds(row, dominant, monthGroup, groupScores),
  );
  if (rule === undefined) throw new Error(`억부 용신 규칙이 없습니다: ${level}·${dominant}`);
  const group = rule.yongsin === 'month' ? monthGroup : rule.yongsin;
  const roles = yongsinRolesOf(
    dayElement,
    elementOfGroup(dayElement, group),
    'deficient',
    groupScores,
  );
  return { status: 'decided', rule, dominant, roles, groupScores };
}
