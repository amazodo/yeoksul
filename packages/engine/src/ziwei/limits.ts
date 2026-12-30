/**
 * 자미두수의 때의 운 (T14.6, FR-ZW-09): 열 해마다 머무는 궁(대한), 나이마다의 소한, 해마다의 태세궁과
 * 그해의 네 가지 변화. 나이는 태어난 해를 한 살로 세는 나이다.
 *
 * 첫 대한의 자리: 『자미두수전서』의 노래는 명궁 다음 궁에서 시작한다고 적었으나, 지금 널리 쓰는 법과 견준
 * 명반 120개는 명궁에서 시작한다. 널리 쓰는 법을 따른다.
 */
import {
  BRANCHES,
  STEMS,
  ZIWEI_TRANSFORMS,
  type Branch,
  type Stem,
  type ZiweiLightRow,
} from '@yeoksul/knowledge';

import type { FortuneScore } from '../fortune/score';
import { yearPillarOf } from '../pillars/four-pillars';
import type { Sex } from '../types/input';
import { itemAt, positiveModulo } from '../util/math';
import { yearBranchRowOf, type PlacedPalace, type ZiweiChart, type ZiweiTables } from './chart';
import { scoreZiweiAt } from './score';

const DECADE_YEARS = 10;
const PALACE_COUNT = 12;
const PAIR = 2;

/** 열 해 하나 */
export interface ZiweiDecade {
  readonly fromAge: number;
  readonly toAge: number;
  readonly fromYear: number;
  readonly toYear: number;
  readonly place: PlacedPalace;
  readonly result: FortuneScore;
}

/** 음력 한 해 */
export interface ZiweiYear {
  readonly year: number;
  readonly stem: Stem;
  readonly branch: Branch;
  readonly age: number;
  /** 그해의 지지가 있는 궁 */
  readonly place: PlacedPalace;
  /** 소한이 머무는 궁 */
  readonly minor: PlacedPalace;
  /** 그해의 네 가지 변화를 붙여 본 열두 궁 */
  readonly palaces: readonly PlacedPalace[];
  readonly result: FortuneScore;
  readonly minorResult: FortuneScore;
}

/** 때의 운을 셈하는 데 쓰는 것 */
export interface ZiweiLimitInput {
  readonly chart: ZiweiChart;
  readonly sex: Sex;
  readonly tables: ZiweiTables;
  readonly lights: readonly ZiweiLightRow[];
}

/** 양의 해에 난 남자와 음의 해에 난 여자는 대한이 나아가고, 나머지는 물러난다 */
function decadeStepOf(yearStem: Stem, sex: Sex): number {
  const isYang = STEMS.indexOf(yearStem) % PAIR === 0;
  return isYang === (sex === 'male') ? 1 : -1;
}

/** 지지로 찾은 궁의 차례 */
function orderAt(palaces: readonly PlacedPalace[], branchIndex: number): number {
  const branch = itemAt(BRANCHES, positiveModulo(branchIndex, PALACE_COUNT));
  return palaces.findIndex((item) => item.branch === branch);
}

/** 열두 번의 열 해. 첫 열 해는 오행국의 수의 나이에 명궁에서 시작한다 */
export function ziweiDecades({ chart, sex, lights }: ZiweiLimitInput): ZiweiDecade[] {
  const { palaces, birth, bureau } = chart;
  const step = decadeStepOf(birth.yearStem, sex);
  return palaces.map((_, index) => {
    // 궁은 명궁부터 지지를 거꾸로 돌므로, 지지로 나아가면 차례는 물러난다
    const order = positiveModulo(-step * index, PALACE_COUNT);
    const fromAge = bureau.number + index * DECADE_YEARS;
    const fromYear = birth.lunar.year + fromAge - 1;
    return {
      fromAge,
      toAge: fromAge + DECADE_YEARS - 1,
      fromYear,
      toYear: fromYear + DECADE_YEARS - 1,
      place: itemAt(palaces, order),
      result: scoreZiweiAt(palaces, order, lights).result,
    };
  });
}

/** 그해의 천간이 붙이는 네 가지 변화로 바꿔 단 열두 궁 */
function palacesOfYear(chart: ZiweiChart, stem: Stem, tables: ZiweiTables): PlacedPalace[] {
  const row = tables.yearStems.find((item) => item.stem === stem);
  if (row === undefined) throw new Error(`연간의 행이 없습니다: ${stem}`);
  return chart.palaces.map((item) => ({
    ...item,
    stars: item.stars.map(({ star }) => ({
      star,
      transform: ZIWEI_TRANSFORMS[row.transforms.indexOf(star.id)] ?? null,
    })),
  }));
}

/** 소한의 지지의 차례: 해마다 정한 자리에서 남자는 나아가고 여자는 물러난다 */
function minorBranchIndex({ chart, sex, tables }: ZiweiLimitInput, age: number): number {
  const start = BRANCHES.indexOf(yearBranchRowOf(chart.birth.yearBranch, tables).minor);
  return start + (sex === 'male' ? age - 1 : 1 - age);
}

/** 음력 한 해의 운 */
export function ziweiYearOf(input: ZiweiLimitInput, year: number): ZiweiYear {
  const { chart, tables, lights } = input;
  const { stem, branch } = yearPillarOf(year);
  const age = year - chart.birth.lunar.year + 1;
  const palaces = palacesOfYear(chart, stem, tables);
  const order = orderAt(palaces, BRANCHES.indexOf(branch));
  const minorOrder = orderAt(palaces, minorBranchIndex(input, age));
  return {
    year,
    stem,
    branch,
    age,
    place: itemAt(palaces, order),
    minor: itemAt(palaces, minorOrder),
    palaces,
    result: scoreZiweiAt(palaces, order, lights).result,
    minorResult: scoreZiweiAt(palaces, minorOrder, lights).result,
  };
}
