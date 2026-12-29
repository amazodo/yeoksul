/**
 * 궁합 비교 결과를 궁합 카드의 조건(pair.*)으로 옮긴다 (T10.3, FR-GH-02~05). 맞은 카드를 묶어 보여 줄 문장은 reading.ts가 고른다.
 * 첫째 사람이 '나', 둘째 사람이 '상대'다. 카드는 '@yeoksul/knowledge/gunghap'에서 받아 넘긴다.
 */
import {
  NEEDED_ELEMENT_GRADES,
  type GunghapFacts,
  type NeededElementGrade,
  type PairFilledValue,
  type PairNeededValue,
  type RuleCard,
} from '@yeoksul/knowledge';

import { conditionHolds } from '../chart/rule-match';
import type { BranchRelation } from '../ganji/relations';
import type { Sex } from '../types/input';
import type { DayStemComparison, GunghapComparison, GunghapSide } from './compare';

/** 없는 오행이 필요한 쪽이라고 보는 등급 */
export const NEEDED_FILL_GRADES: readonly (NeededElementGrade | null)[] = ['fills', 'supports'];

/** 잘 맞는 점으로 읽는 필요한 기운 값 */
export const FIT_NEEDED_VALUES: readonly PairNeededValue[] = ['fills', 'supports', 'assists'];

/** 필요한 기운: 상대에게 많은 오행이 여럿이면 가장 좋은 등급. 읽을 것이 없으면 unread */
function neededValueOf({ neededElement }: GunghapSide): PairNeededValue {
  const grades = neededElement?.abundant.map((item) => item.grade) ?? [];
  return NEEDED_ELEMENT_GRADES.find((grade) => grades.includes(grade)) ?? 'unread';
}

/** 오행 보완: 채우는 오행 가운데 하나라도 필요한 쪽이면 needed */
function filledValueOf({ filledElements }: GunghapSide): PairFilledValue {
  if (filledElements.length === 0) return 'none';
  const isNeeded = filledElements.some((item) => NEEDED_FILL_GRADES.includes(item.grade));
  return isNeeded ? 'needed' : 'different';
}

/** 경계(중화) 사주의 잠정 용신으로 잘 맞는 점을 읽는지. 이때는 가볍게 보라는 카드를 붙인다 (T10.4) */
function readsTentatively(side: GunghapSide): boolean {
  if (side.neededElement?.provisional !== true) return false;
  return FIT_NEEDED_VALUES.includes(neededValueOf(side)) || filledValueOf(side) === 'needed';
}

/** 두 일간 사실 */
function dayStemFacts({ same, relations }: DayStemComparison) {
  return {
    'pair.dayStem.same': same,
    'pair.dayStem.combination': relations.some((relation) => relation.kind === 'combination'),
    'pair.dayStem.clash': relations.some((relation) => relation.kind === 'clash'),
  };
}

/** 비교 결과 → 궁합 카드 사실 */
export function gunghapFacts(comparison: GunghapComparison): GunghapFacts {
  const { dayStems, dayBranches, forFirst, forSecond } = comparison;
  const hasBranch = (kind: BranchRelation['kind']) =>
    dayBranches.relations.some((relation) => relation.kind === kind);
  return {
    'pair.needed.mine': neededValueOf(forFirst),
    'pair.needed.partner': neededValueOf(forSecond),
    'pair.needed.tentativeMine': readsTentatively(forFirst),
    'pair.needed.tentativePartner': readsTentatively(forSecond),
    'pair.filled.mine': filledValueOf(forFirst),
    'pair.filled.partner': filledValueOf(forSecond),
    ...dayStemFacts(dayStems),
    'pair.dayBranch.same': dayBranches.same,
    'pair.dayBranch.sixCombination': hasBranch('six-combination'),
    'pair.dayBranch.halfCombination': hasBranch('half-combination'),
    'pair.dayBranch.clash': hasBranch('clash'),
    'pair.dayBranch.punishment': hasBranch('punishment'),
  };
}

/** 조건이 성립하는 궁합 카드만 고른다. 카드 순서는 그대로 둔다 */
export function matchGunghapCards(cards: readonly RuleCard[], facts: GunghapFacts): RuleCard[] {
  return cards.filter((card) => conditionHolds(card.when, facts));
}

/**
 * 궁합에서 각자의 배우자 별을 읽을 성별 (FR-GH-05). chartFacts의 sex로 넘긴다.
 * 배우자 별은 이성 부부를 전제로 한 규칙이라, 두 사람의 성별이 같거나 한쪽이라도 모르면(null) 읽지 않는다
 */
export function spouseStarSexOf(mine: Sex | null, partner: Sex | null): Sex | null {
  return mine === null || partner === null || mine === partner ? null : mine;
}
