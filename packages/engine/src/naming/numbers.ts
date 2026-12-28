/**
 * 획수로 보는 이름 (T11.5, FR-NM-09): 네 시기의 수와 81수의 갈래, 획수의 음양, 삼원오행.
 * 획수는 원획이고 화면에서 고른 한자에서 온다. 방법의 유래와 자료마다의 차이는 참고 칸에 적는다.
 */
import type { FiveElement, NameNumberMark, NameNumberRow } from '@yeoksul/knowledge';

import { itemAt } from '../util/math';

/** 네 시기: 원격(초년)·형격(청년)·이격(중년)·정격(말년과 평생) */
export const NAME_PERIODS = ['early', 'youth', 'middle', 'late'] as const;
export type NamePeriod = (typeof NAME_PERIODS)[number];

/** 성과 이름의 획수 */
export interface NameStrokes {
  readonly surname: readonly number[];
  readonly given: readonly number[];
}

/** 81수의 갈래: 길 / 자료마다 갈림 / 조심 */
export type NameNumberKind = 'good' | 'mixed' | 'care';

/** 한 시기의 수 */
export interface PeriodNumber {
  readonly period: NamePeriod;
  readonly number: number;
  readonly kind: NameNumberKind;
  readonly row: NameNumberRow;
}

/** 81수의 끝. 넘으면 80을 빼고 다시 센다 */
const LAST_NUMBER = 81;
const NUMBER_CYCLE = 80;
const MARK_POINTS: Readonly<Record<Exclude<NameNumberMark, 'none'>, number>> = {
  good: 2,
  half: 1,
  care: 0,
};
/** 자료 셋의 평균이 이보다 높으면 길, 낮으면 조심 */
const GOOD_AVERAGE = 1.5;
const CARE_AVERAGE = 0.5;

/** 모두 더한 값 */
function sumOf(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}

/** 81을 넘는 수를 81수 안으로 */
export function wrapNameNumber(value: number): number {
  return value > LAST_NUMBER ? wrapNameNumber(value - NUMBER_CYCLE) : value;
}

/** 자료 셋이 적은 갈래를 하나로. 말이 없는 자료는 뺀다 */
export function numberKindOf({ marks }: NameNumberRow): NameNumberKind {
  const points = marks.flatMap((mark) => (mark === 'none' ? [] : [MARK_POINTS[mark]]));
  const average = sumOf(points) / points.length;
  if (average >= GOOD_AVERAGE) return 'good';
  return average <= CARE_AVERAGE ? 'care' : 'mixed';
}

/** 성, 이름 첫 글자, 나머지 글자의 획수. 이름이 석 자가 넘으면 뒤를 합치고, 외자면 나머지가 0이다 */
function partsOf({ surname, given }: NameStrokes) {
  const [first = 0, ...rest] = given;
  return { family: sumOf(surname), first, last: sumOf(rest) };
}

/** 네 시기의 수 */
export function periodNumbersOf(
  strokes: NameStrokes,
  rows: readonly NameNumberRow[],
): PeriodNumber[] {
  const { family, first, last } = partsOf(strokes);
  const values: Readonly<Record<NamePeriod, number>> = {
    early: first + last,
    youth: family + first,
    middle: family + (last === 0 ? first : last),
    late: family + first + last,
  };
  return NAME_PERIODS.map((period) => {
    const number = wrapNameNumber(values[period]);
    const row = itemAt(rows, number - 1);
    return { period, number, kind: numberKindOf(row), row };
  });
}

/** 홀수와 짝수를 가르는 수 */
const PARITY_DIVISOR = 2;

/** 획수의 홀짝(음양)이 섞였는지 */
export function hasMixedParity({ surname, given }: NameStrokes): boolean {
  return new Set([...surname, ...given].map((value) => value % PARITY_DIVISOR)).size > 1;
}

/** 끝수 두 개마다의 오행: 1·2 목, 3·4 화, 5·6 토, 7·8 금, 9·0 수 */
const ELEMENTS_BY_DIGIT: readonly FiveElement[] = ['wood', 'fire', 'earth', 'metal', 'water'];
const DIGIT_COUNT = 10;
const DIGITS_PER_ELEMENT = 2;

/** 수의 끝수가 말하는 오행 */
export function elementOfNumber(value: number): FiveElement {
  const digit = (value + DIGIT_COUNT - 1) % DIGIT_COUNT;
  return itemAt(ELEMENTS_BY_DIGIT, Math.floor(digit / DIGITS_PER_ELEMENT));
}

/** 삼원오행: 천(성 + 1), 인(성 + 첫 글자), 지(이름의 합. 외자면 + 1) */
export function threeElementsOf(strokes: NameStrokes): FiveElement[] {
  const { family, first, last } = partsOf(strokes);
  return [family + 1, family + first, first + (last === 0 ? 1 : last)].map(elementOfNumber);
}
