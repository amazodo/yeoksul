/**
 * 테스트용: Q3 용신 자문 블라인드 판정지의 명조 24개 (T3.10, docs/consultation/q3-judgment-sheet.md).
 * 고전 명조 12개(T3.2 테스트셋에서 고름)와 고정 시드로 만든 무작위 명조 12개를 같은 시드로 섞는다.
 * 무작위 명조는 실제 날짜를 거치지 않고 사주 연도·월지·일진·시지를 뽑아 둔법으로 만든다 (실제 생년월일과 무관).
 */
import { BRANCHES } from '@yeoksul/knowledge';

import { ganjiAt } from '../ganji/sexagenary';
import { hourPillarOf, monthPillarOf, yearPillarOf } from '../pillars/four-pillars';
import type { FourPillars } from '../types/pillars';
import { loadClassicalCharts } from './classical-charts.fixture';

/** 판정지에 넣은 고전 명조 (고른 이유는 docs/tasks/T3.10-classical-baseline.md) */
export const Q3_CLASSICAL_CASE_IDS = [
  'dv-d33-005',
  'dv-d33-069',
  'dv-d33-092',
  'dv-d33-097',
  'dv-d33-108',
  'dv-d33-131',
  'dv-d33-162',
  'dv-d33-205',
  'dv-d33-224',
  'dv-d33-226',
  'dv-d33-232',
  'dv-d33-245',
] as const;

/** 무작위 명조 수 */
const RANDOM_CASE_COUNT = 12;

/** 무작위 명조와 섞는 순서를 정하는 시드 */
const RANDOM_SEED = 20_261_224;

/** 무작위 명조의 사주 연도 범위: 1950년부터 60년 (갑자 한 바퀴) */
const FIRST_SAJU_YEAR = 1950;
const SAJU_YEAR_SPAN = 60;

/** 60갑자 수 */
const GANJI_COUNT = 60;

/** mulberry32 난수 상수 */
const MULBERRY_INCREMENT = 0x6d_2b_79_f5;
const MULBERRY_SHIFT_A = 15;
const MULBERRY_SHIFT_B = 7;
const MULBERRY_SHIFT_C = 14;
const MULBERRY_MULTIPLIER = 61;
/** 32비트 부호 없는 정수의 개수 (2^32) */
const UINT32_RANGE = 0x1_00_00_00_00;

/** 판정지 번호 자릿수 (Q3-01) */
const SHEET_ID_DIGITS = 2;

/** 시드가 같으면 같은 수열을 내는 0 이상 1 미만 난수 (mulberry32) */
function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + MULBERRY_INCREMENT) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> MULBERRY_SHIFT_A), value | 1);
    value ^= value + Math.imul(value ^ (value >>> MULBERRY_SHIFT_B), value | MULBERRY_MULTIPLIER);
    return ((value ^ (value >>> MULBERRY_SHIFT_C)) >>> 0) / UINT32_RANGE;
  };
}

/** 0 이상 count 미만 정수 */
function pick(random: () => number, count: number): number {
  return Math.floor(random() * count);
}

/** 둔법에 맞는 무작위 네 기둥 */
function randomPillars(random: () => number): FourPillars {
  const sajuYear = FIRST_SAJU_YEAR + pick(random, SAJU_YEAR_SPAN);
  const monthBranch = BRANCHES[pick(random, BRANCHES.length)] ?? '寅';
  const day = ganjiAt(pick(random, GANJI_COUNT));
  const hourBranch = BRANCHES[pick(random, BRANCHES.length)] ?? '子';
  return {
    year: yearPillarOf(sajuYear),
    month: monthPillarOf(sajuYear, monthBranch),
    day,
    hour: hourPillarOf(day, hourBranch),
  };
}

/** 판정지 명조 하나: 판정지 번호, 출처(고전 사례 ID 또는 random-N), 네 기둥 */
export interface Q3SheetCase {
  readonly sheetId: string;
  readonly origin: string;
  readonly pillars: FourPillars;
}

/** 판정지 명조 24개 (판정지 번호 순) */
export function q3SheetCases(): Q3SheetCase[] {
  const { charts } = loadClassicalCharts();
  const random = seededRandom(RANDOM_SEED);
  const cases: Omit<Q3SheetCase, 'sheetId'>[] = Q3_CLASSICAL_CASE_IDS.map((origin) => {
    const pillars = charts.get(origin);
    if (pillars === undefined) throw new Error(`고전 명조가 없습니다: ${origin}`);
    return { origin, pillars };
  });
  for (let index = 1; index <= RANDOM_CASE_COUNT; index += 1) {
    cases.push({ origin: `random-${String(index)}`, pillars: randomPillars(random) });
  }
  // 고전·무작위가 번호로 드러나지 않게, 명조마다 난수 열쇠를 붙여 그 순서로 섞는다
  return cases
    .map((item) => ({ item, key: random() }))
    .sort((a, b) => a.key - b.key)
    .map(({ item }, index) => ({
      sheetId: `Q3-${String(index + 1).padStart(SHEET_ID_DIGITS, '0')}`,
      ...item,
    }));
}
