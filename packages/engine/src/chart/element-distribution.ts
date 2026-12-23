import {
  DEFAULT_HIDDEN_STEMS_VARIANT,
  FIVE_ELEMENTS,
  type Branch,
  type FiveElement,
  type HiddenStemsVariant,
} from '@yeoksul/knowledge';

import { branchAttributes, stemAttributes } from '../ganji/attributes';
import { hiddenStemsOf } from '../ganji/hidden-stems';
import type { Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';

/** 오행 하나의 분포 값 (FR-CHART-02, T2.4) */
export interface ElementTally {
  readonly element: FiveElement;
  /** 천간·지지 글자 수 (8글자 기준). 지지의 오행은 지장간 본기(정기)의 오행과 같다 */
  readonly surface: number;
  /** 지장간 가운데 본기를 뺀 여기·중기 수: 본기 위주 보기에서 겸해서 보는 몫 */
  readonly hiddenExtra: number;
  /** 천간은 1, 지지 한 글자는 지장간 일수 비율로 나눈 값: 일수 비율 보기. 오행 합은 글자 수와 같다 */
  readonly dayWeighted: number;
}

/** 세는 동안 쓰는 값 */
interface MutableTally {
  surface: number;
  hiddenExtra: number;
  dayWeighted: number;
}

/** 시각을 모르면 시주를 뺀 간지들 */
function knownGanji(pillars: FourPillars): Ganji[] {
  const all = [pillars.year, pillars.month, pillars.day, pillars.hour];
  return all.filter((ganji): ganji is Ganji => ganji !== null);
}

/** 지지 한 글자: 글자 수 1, 여기·중기 수, 일수 비율 */
function addBranch(
  tallies: Record<FiveElement, MutableTally>,
  branch: Branch,
  variant: HiddenStemsVariant,
): void {
  const hidden = hiddenStemsOf(branch, variant);
  const totalDays = hidden.reduce((sum, item) => sum + item.days, 0);
  tallies[branchAttributes(branch).element].surface += 1;
  for (const item of hidden) {
    const tally = tallies[stemAttributes(item.stem).element];
    if (item.role !== 'jeonggi') tally.hiddenExtra += 1;
    tally.dayWeighted += item.days / totalDays;
  }
}

/**
 * 오행 분포: 8글자 수, 지장간 여기·중기 수, 일수 비율 값을 함께 센다.
 * 어느 값을 '지장간 포함' 보기로 쓸지는 학파 프로파일 elementDistribution.hiddenStems가 정한다
 * (본기 위주 = surface + hiddenExtra, 일수 비율 = dayWeighted).
 */
export function elementDistribution(
  pillars: FourPillars,
  variant: HiddenStemsVariant = DEFAULT_HIDDEN_STEMS_VARIANT,
): ElementTally[] {
  const tallies = Object.fromEntries(
    FIVE_ELEMENTS.map((element) => [element, { surface: 0, hiddenExtra: 0, dayWeighted: 0 }]),
  ) as Record<FiveElement, MutableTally>;
  for (const ganji of knownGanji(pillars)) {
    const stemTally = tallies[stemAttributes(ganji.stem).element];
    stemTally.surface += 1;
    stemTally.dayWeighted += 1;
    addBranch(tallies, ganji.branch, variant);
  }
  return FIVE_ELEMENTS.map((element) => ({ element, ...tallies[element] }));
}
