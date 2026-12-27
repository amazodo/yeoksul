/**
 * 궁합 비교 (T10.2, FR-GH-02~04): 두 사주를 네 가지로 견준다.
 * - 필요한 기운: 상대에게 많은 오행이 내 용신을 채우는지 (needed-element.ts)
 * - 일지끼리(배우자 자리)·일간끼리: 합·충·형과 같은 글자. 두 사람 사이에 쓰는 것은 요즘 방식이다
 * - 오행 보완: 나에게 없는 오행을 상대가 가졌는지
 * 점수와 좋고 나쁨은 내지 않는다 (FR-GH-06). 문장은 규칙 카드(T10.3)가 맡고, 엔진은 사실만 낸다.
 */
import {
  DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
  type BranchDestructionsVariant,
  type FiveElement,
  type NeededElementGrade,
} from '@yeoksul/knowledge';

import { elementDistribution } from '../chart/element-distribution';
import type { EokbuJudgment } from '../chart/special-structures';
import { stemAttributes } from '../ganji/attributes';
import {
  branchRelationsOf,
  stemRelationsOf,
  type BranchRelation,
  type StemRelation,
} from '../ganji/relations';
import type { Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { neededElementFitOf, neededElementGradeOf, type NeededElementFit } from './needed-element';

/** 없는 오행을 채워 준다고 보는 상대의 최소 글자 수 (자문 전) */
export const FILLING_ELEMENT_COUNT = 2;

/** 풀이하지 않고 전문가 모드에 이름만 보이는 일지 관계: 파·해·원진 (FR-GH-03, 계획서 G4) */
export const NAME_ONLY_BRANCH_KINDS: readonly BranchRelation['kind'][] = [
  'destruction',
  'harm',
  'wonjin',
];

/** 비교하는 사람: 네 기둥(시각을 모르면 시주 null)과 그 사주의 억부 판단 */
export interface GunghapPerson {
  readonly pillars: FourPillars;
  readonly eokbu: EokbuJudgment;
}

/** 두 일간 사이 */
export interface DayStemComparison {
  readonly same: boolean;
  readonly relations: readonly StemRelation[];
}

/** 두 일지(배우자 자리) 사이 */
export interface DayBranchComparison {
  readonly same: boolean;
  /** 육합·반합·충·형 (풀이하는 관계) */
  readonly relations: readonly BranchRelation[];
  /** 파·해·원진 (이름만) */
  readonly nameOnly: readonly BranchRelation[];
}

/** 나에게 없고 상대에게 있는 오행 */
export interface FilledElement {
  readonly element: FiveElement;
  /** 상대의 글자 수 */
  readonly count: number;
  /** 내 여덟 글자에는 없지만 지장간(여기·중기)에는 있는지 */
  readonly hiddenInMine: boolean;
  /**
   * 이 오행이 내 용신에 맞는 등급. 쓸 용신이 없으면 null.
   * 없는 오행이 언제나 필요한 오행은 아니라서(缺者宜缺, T8.5) 함께 낸다
   */
  readonly grade: NeededElementGrade | null;
}

/** 한 사람이 상대에게서 받는 것 */
export interface GunghapSide {
  /** 쓸 용신이 없으면 null (판단 보류, 전왕 순세) */
  readonly neededElement: NeededElementFit | null;
  readonly filledElements: readonly FilledElement[];
  /** 시각을 모르면 false: 없다고 본 오행이 시주에 있을 수 있다 */
  readonly hourKnown: boolean;
}

/** 두 사주의 비교 */
export interface GunghapComparison {
  readonly dayStems: DayStemComparison;
  readonly dayBranches: DayBranchComparison;
  /** 첫째 사람이 둘째 사람에게서 받는 것 */
  readonly forFirst: GunghapSide;
  /** 둘째 사람이 첫째 사람에게서 받는 것 */
  readonly forSecond: GunghapSide;
}

/** 일지끼리: 풀이하는 관계와 이름만 보이는 관계로 나눈다 */
function compareDayBranches(
  first: Ganji,
  second: Ganji,
  variant: BranchDestructionsVariant,
): DayBranchComparison {
  const all = branchRelationsOf(first.branch, second.branch, variant);
  const isNameOnly = (relation: BranchRelation) => NAME_ONLY_BRANCH_KINDS.includes(relation.kind);
  return {
    same: first.branch === second.branch,
    relations: all.filter((relation) => !isNameOnly(relation)),
    nameOnly: all.filter(isNameOnly),
  };
}

/** 내 여덟 글자에 없는 오행 가운데 상대가 두 글자 이상 가진 것 */
function filledElementsOf(
  mine: FourPillars,
  partner: FourPillars,
  needed: FiveElement | null,
): FilledElement[] {
  const dayElement = stemAttributes(mine.day.stem).element;
  const partnerCounts = new Map(
    elementDistribution(partner).map(({ element, surface }) => [element, surface]),
  );
  return elementDistribution(mine).flatMap(({ element, surface, hiddenExtra }) => {
    const count = partnerCounts.get(element) ?? 0;
    if (surface > 0 || count < FILLING_ELEMENT_COUNT) return [];
    const grade = needed === null ? null : neededElementGradeOf(dayElement, needed, element);
    return [{ element, count, hiddenInMine: hiddenExtra > 0, grade }];
  });
}

/** 한 사람 쪽에서 본 비교 */
function sideOf(mine: GunghapPerson, partner: GunghapPerson): GunghapSide {
  const dayElement = stemAttributes(mine.pillars.day.stem).element;
  const neededElement = neededElementFitOf(dayElement, mine.eokbu, partner.pillars);
  return {
    neededElement,
    filledElements: filledElementsOf(mine.pillars, partner.pillars, neededElement?.needed ?? null),
    hourKnown: mine.pillars.hour !== null,
  };
}

/** 두 사주를 비교한다. 두 사람을 바꾸면 forFirst·forSecond만 서로 바뀐다 (형의 방향은 뒤집힌다) */
export function compareGunghap(
  first: GunghapPerson,
  second: GunghapPerson,
  destructionVariant: BranchDestructionsVariant = DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
): GunghapComparison {
  const [a, b] = [first.pillars.day, second.pillars.day];
  return {
    dayStems: { same: a.stem === b.stem, relations: stemRelationsOf(a.stem, b.stem) },
    dayBranches: compareDayBranches(a, b, destructionVariant),
    forFirst: sideOf(first, second),
    forSecond: sideOf(second, first),
  };
}
