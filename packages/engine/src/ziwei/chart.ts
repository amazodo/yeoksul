/**
 * 자미두수 명반 (T14.2, FR-ZW-02~03): 명궁과 신궁, 오행국, 열두 궁의 별과 사화를 『자미두수전서』 권2의
 * 규칙대로 놓는다. 표는 '@yeoksul/knowledge/ziwei'에서 받아 넘긴다. 점수는 score.ts가 낸다.
 */
import {
  BRANCHES,
  STEMS,
  ZIWEI_TRANSFORMS,
  type Branch,
  type FiveElement,
  type NayinRow,
  type Stem,
  type ZiweiBase,
  type ZiweiPalace,
  type ZiweiPalaceRow,
  type ZiweiStarRow,
  type ZiweiTransform,
  type ZiweiYearBranchRow,
  type ZiweiYearStemRow,
} from '@yeoksul/knowledge';

import { ganjiIndex } from '../ganji/sexagenary';
import { threeCombinationSinsalOf } from '../ganji/sinsal';
import { itemAt, positiveModulo } from '../util/math';
import type { ZiweiBirth } from './birth';

/** 명반에 쓰는 표 */
export interface ZiweiTables {
  readonly palaces: readonly ZiweiPalaceRow[];
  readonly stars: readonly ZiweiStarRow[];
  readonly yearStems: readonly ZiweiYearStemRow[];
  readonly yearBranches: readonly ZiweiYearBranchRow[];
  readonly nayin: readonly NayinRow[];
}

/** 궁에 놓인 별 하나 */
export interface PlacedStar {
  readonly star: ZiweiStarRow;
  /** 태어난 해의 천간이 이 별에 붙인 사화 */
  readonly transform: ZiweiTransform | null;
}

/** 궁 하나 */
export interface PlacedPalace {
  readonly palace: ZiweiPalaceRow;
  readonly stem: Stem;
  readonly branch: Branch;
  /** 신궁이 이 자리인지 */
  readonly isBody: boolean;
  /** 표의 차례대로: 주성 다음에 보조성 */
  readonly stars: readonly PlacedStar[];
}

/** 오행국: 명궁 간지의 납음으로 정한다 */
export interface ZiweiBureau {
  readonly element: FiveElement;
  readonly number: number;
  readonly nayin: NayinRow;
}

/** 명반 */
export interface ZiweiChart {
  readonly birth: ZiweiBirth;
  readonly bureau: ZiweiBureau;
  /** 명궁부터 거꾸로 도는 열두 궁 */
  readonly palaces: readonly PlacedPalace[];
}

const PALACE_COUNT = 12;
/** 나머지로 짝홀을 가리거나 육십갑자를 둘씩 묶을 때의 수 */
const PAIR = 2;
/** 甲년과 己년의 寅궁 천간은 丙(차례 2)이고, 다음 해마다 두 칸씩 나아간다 */
const TIGER_STEM_START = 2;
/** 정월을 놓는 寅의 차례 */
const TIGER_INDEX = 2;
/** 紫微와 天府는 寅申을 잇는 선을 두고 마주 본다: 두 자리의 차례를 더하면 4 */
const MIRROR_SUM = 4;
/** 오행국의 수: 수이·목삼·금사·토오·화육 */
const BUREAU_NUMBERS: Readonly<Record<FiveElement, number>> = {
  water: 2,
  wood: 3,
  metal: 4,
  earth: 5,
  fire: 6,
};

/** 지지의 차례 (子 0 ~ 亥 11) */
function branchIndex(branch: Branch): number {
  return BRANCHES.indexOf(branch);
}

/** 차례에 맞는 지지. 열두 칸을 돈다 */
function branchAt(index: number): Branch {
  return itemAt(BRANCHES, positiveModulo(index, PALACE_COUNT));
}

/** 명궁과 신궁을 정하는 달. 윤달에 태어나면 다음 달로 센다 (권2 「安身命例」) */
function palaceMonthOf({ lunar }: ZiweiBirth): number {
  return lunar.isLeapMonth ? lunar.month + 1 : lunar.month;
}

/** 명궁: 寅에서 달만큼 나아간 뒤 시만큼 물러난다 */
export function lifePalaceOf(birth: ZiweiBirth): Branch {
  const month = TIGER_INDEX + palaceMonthOf(birth) - 1;
  return branchAt(month - branchIndex(birth.hourBranch));
}

/** 신궁: 寅에서 달만큼 나아간 뒤 시만큼 더 나아간다 */
export function bodyPalaceOf(birth: ZiweiBirth): Branch {
  const month = TIGER_INDEX + palaceMonthOf(birth) - 1;
  return branchAt(month + branchIndex(birth.hourBranch));
}

/** 궁의 천간: 태어난 해의 천간이 寅의 천간을 정하고, 寅부터 차례로 센다 */
export function palaceStemOf(yearStem: Stem, branch: Branch): Stem {
  const tigerStem = TIGER_STEM_START + STEMS.indexOf(yearStem) * PAIR;
  const offset = positiveModulo(branchIndex(branch) - TIGER_INDEX, PALACE_COUNT);
  return itemAt(STEMS, positiveModulo(tigerStem + offset, STEMS.length));
}

/** 오행국 */
export function bureauOf(yearStem: Stem, life: Branch, nayin: readonly NayinRow[]): ZiweiBureau {
  const index = ganjiIndex(palaceStemOf(yearStem, life), life);
  if (index === undefined) throw new Error('명궁의 간지가 육십갑자에 없습니다');
  const row = itemAt(nayin, Math.floor(index / PAIR));
  return { element: row.element, number: BUREAU_NUMBERS[row.element], nayin: row };
}

/**
 * 자미성의 자리: 날을 국수로 나눈 몫(올림)만큼 寅에서 나아가고, 모자란 수가 짝수면 더 나아가고 홀수면
 * 물러난다. 권2의 국마다의 표를 식으로 옮긴 것이다
 */
export function jamiBranchOf(lunarDay: number, bureauNumber: number): Branch {
  const quotient = Math.ceil(lunarDay / bureauNumber);
  const shortage = quotient * bureauNumber - lunarDay;
  const step = shortage % PAIR === 0 ? shortage : -shortage;
  return branchAt(TIGER_INDEX + quotient - 1 + step);
}

/** 별을 놓는 기준 자리들 */
type BaseIndexes = Readonly<Record<Exclude<ZiweiBase, 'hour' | 'month'>, number>>;

/** 기준마다 별이 놓이는 자리 */
function starIndexOf(star: ZiweiStarRow, birth: ZiweiBirth, bases: BaseIndexes): number {
  if (star.base !== 'hour' && star.base !== 'month') return bases[star.base] + star.offset;
  if (star.start === undefined) throw new Error(`시작 자리가 없습니다: ${star.id}`);
  const steps = star.base === 'hour' ? branchIndex(birth.hourBranch) : birth.lunar.month - 1;
  return branchIndex(star.start) + star.offset * steps;
}

/** 태어난 해의 지지의 행 */
export function yearBranchRowOf(branch: Branch, tables: ZiweiTables): ZiweiYearBranchRow {
  const row = tables.yearBranches.find((item) => item.branch === branch);
  if (row === undefined) throw new Error(`연지의 행이 없습니다: ${branch}`);
  return row;
}

/** 자미·천부와 태어난 해로 놓는 별들의 자리 */
function baseIndexesOf(
  birth: ZiweiBirth,
  bureau: ZiweiBureau,
  row: ZiweiYearStemRow,
  { fire, bell }: ZiweiYearBranchRow,
): BaseIndexes {
  const hour = branchIndex(birth.hourBranch);
  const jami = branchIndex(jamiBranchOf(birth.lunar.day, bureau.number));
  return {
    jami,
    cheonbu: MIRROR_SUM - jami,
    nokjon: branchIndex(row.nokjon),
    yeokma: branchIndex(threeCombinationSinsalOf(birth.yearBranch).yeokma),
    goe: branchIndex(row.goe),
    wol: branchIndex(row.wol),
    // 화성과 영성은 해마다의 첫 자리에서 태어난 시만큼 나아간다 (T14.6)
    fire: branchIndex(fire) + hour,
    bell: branchIndex(bell) + hour,
  };
}

/** 별마다의 지지와 사화 */
function placeStars(birth: ZiweiBirth, bureau: ZiweiBureau, tables: ZiweiTables) {
  const row = tables.yearStems.find((item) => item.stem === birth.yearStem);
  if (row === undefined) throw new Error(`연간의 행이 없습니다: ${birth.yearStem}`);
  const bases = baseIndexesOf(birth, bureau, row, yearBranchRowOf(birth.yearBranch, tables));
  return tables.stars.map((star) => ({
    star,
    branch: branchAt(starIndexOf(star, birth, bases)),
    transform: ZIWEI_TRANSFORMS[row.transforms.indexOf(star.id)] ?? null,
  }));
}

/** 명반을 세운다 */
export function ziweiChartOf(birth: ZiweiBirth, tables: ZiweiTables): ZiweiChart {
  const life = lifePalaceOf(birth);
  const body = bodyPalaceOf(birth);
  const bureau = bureauOf(birth.yearStem, life, tables.nayin);
  const placed = placeStars(birth, bureau, tables);
  const palaces = tables.palaces.map((palace, order) => {
    const branch = branchAt(branchIndex(life) - order);
    const stars = placed
      .filter((item) => item.branch === branch)
      .map(({ star, transform }) => ({ star, transform }));
    const stem = palaceStemOf(birth.yearStem, branch);
    return { palace, stem, branch, isBody: branch === body, stars };
  });
  return { birth, bureau, palaces };
}

/** 이름으로 궁 찾기 */
export function palaceOf(chart: ZiweiChart, id: ZiweiPalace): PlacedPalace {
  const found = chart.palaces.find((item) => item.palace.id === id);
  if (found === undefined) throw new Error(`궁이 없습니다: ${id}`);
  return found;
}
