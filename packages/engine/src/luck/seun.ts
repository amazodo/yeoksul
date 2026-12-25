/**
 * 세운·월운 (FR-LUCK-04·05, T4.6).
 * - 세운: 입춘 절입 순간부터 다음 입춘 전까지 한 해의 간지. 연주와 같은 셈이다 (FR-CAL-05)
 * - 월운: 12절 절입 순간부터 다음 절 전까지 한 달의 간지. 월주와 같은 셈이다 (FR-CAL-06, 오호둔)
 * 경계는 연주·월주처럼 UTC 순간으로 비교한다 (D8). 절입 순간은 새 해·새 달에 든다.
 */
import { BRANCHES, type Branch } from '@yeoksul/knowledge';

import {
  jeolOnOrBefore,
  sajuYearOf,
  solarTermOf,
  type SolarTermMoment,
} from '../calendar/solar-terms';
import { SOLAR_TERM_TABLE } from '../generated/solar-term-table';
import type { Ganji } from '../ganji/sexagenary';
import { monthPillarOf, yearPillarOf } from '../pillars/four-pillars';
import type { UtcInstant } from '../types/calendar';
import { itemAt, positiveModulo } from '../util/math';

import type { Daeun, DaeunPillar } from './daeun';

/** 입춘 황경 (寅월의 절) */
const IPCHUN_LONGITUDE = 315;

/** 한 달(절에서 다음 절까지)의 황경 차이 */
const MONTH_LONGITUDE_STEP = 30;

const FULL_CIRCLE = 360;
const MONTHS_PER_YEAR = 12;

/** 寅월의 지지 순번 (월운은 寅월부터 센다) */
const FIRST_MONTH_BRANCH_INDEX = 2;

/** 세운을 낼 수 있는 사주 연도: 절입 시각 표의 첫 입춘부터, 다음 입춘이 표에 있는 해까지 */
export const SEUN_YEAR_RANGE = {
  first: SOLAR_TERM_TABLE.firstYear,
  last: SOLAR_TERM_TABLE.lastYear - 1,
} as const;

/** 세운: 한 사주 연도의 간지와 그 기간 */
export interface Seun {
  /** 사주 연도 (입춘이 든 양력 연도) */
  readonly year: number;
  readonly ganji: Ganji;
  /** 이 해의 입춘 (이 순간부터 이 세운) */
  readonly start: SolarTermMoment;
  /** 다음 해의 입춘 (이 순간부터 다음 세운) */
  readonly end: SolarTermMoment;
}

/** 월운: 한 달의 간지와 그 기간 */
export interface Wolun {
  readonly sajuYear: number;
  /** 사주 연도 안의 순서: 1 = 寅월(입춘) … 12 = 丑월(소한) */
  readonly order: number;
  readonly branch: Branch;
  readonly ganji: Ganji;
  /** 이 달의 절 (이 순간부터 이 월운) */
  readonly start: SolarTermMoment;
  /** 다음 달의 절 (이 순간부터 다음 월운) */
  readonly end: SolarTermMoment;
}

/** 사주 연도가 표 범위 안인지 확인한다 */
function assertSeunYear(year: number): void {
  if (!Number.isInteger(year) || year < SEUN_YEAR_RANGE.first || year > SEUN_YEAR_RANGE.last) {
    const range = `${String(SEUN_YEAR_RANGE.first)}~${String(SEUN_YEAR_RANGE.last)}`;
    throw new RangeError(`세운·월운은 ${range}년만 낼 수 있습니다: ${String(year)}`);
  }
}

/** 사주 연도의 세운 (연도 선택, FR-LUCK-04) */
export function seunOf(year: number): Seun {
  assertSeunYear(year);
  return {
    year,
    ganji: yearPillarOf(year),
    start: solarTermOf(year, IPCHUN_LONGITUDE),
    end: solarTermOf(year + 1, IPCHUN_LONGITUDE),
  };
}

/** 순간이 든 세운 (입춘 기준) */
export function seunAt(instant: UtcInstant): Seun {
  return seunOf(sajuYearOf(instant));
}

/**
 * 기본으로 보이는 세운: 올해와 내년 (FR-LUCK-04).
 * '올해'는 지금이 든 사주 연도다. 양력 1월 1일부터 입춘 전까지는 아직 전년 세운이 올해다.
 */
export function defaultSeun(now: UtcInstant): readonly [Seun, Seun] {
  const current = seunAt(now);
  return [current, seunOf(current.year + 1)];
}

/** 사주 연도의 n번째 달(1 = 寅월)을 여는 절. 丑월의 소한은 다음 양력 연도 1월이다 */
function jeolOfMonth(sajuYear: number, order: number): SolarTermMoment {
  const longitude = (IPCHUN_LONGITUDE + MONTH_LONGITUDE_STEP * (order - 1)) % FULL_CIRCLE;
  return solarTermOf(order === MONTHS_PER_YEAR ? sajuYear + 1 : sajuYear, longitude);
}

/** 사주 연도의 n번째 월운 */
function wolunOfOrder(sajuYear: number, order: number): Wolun {
  const branch = itemAt(BRANCHES, (FIRST_MONTH_BRANCH_INDEX + order - 1) % BRANCHES.length);
  const end =
    order === MONTHS_PER_YEAR
      ? solarTermOf(sajuYear + 1, IPCHUN_LONGITUDE)
      : jeolOfMonth(sajuYear, order + 1);
  return {
    sajuYear,
    order,
    branch,
    ganji: monthPillarOf(sajuYear, branch),
    start: jeolOfMonth(sajuYear, order),
    end,
  };
}

/** 사주 연도의 월운 12개: 寅월부터 丑월까지 (FR-LUCK-05) */
export function wolunOf(sajuYear: number): readonly Wolun[] {
  assertSeunYear(sajuYear);
  return Array.from({ length: MONTHS_PER_YEAR }, (_, index) => wolunOfOrder(sajuYear, index + 1));
}

/** 순간이 든 월운 (12절 기준) */
export function wolunAt(instant: UtcInstant): Wolun {
  const sajuYear = sajuYearOf(instant);
  assertSeunYear(sajuYear);
  const branch = jeolOnOrBefore(instant).term.monthBranch;
  const order =
    positiveModulo(BRANCHES.indexOf(branch) - FIRST_MONTH_BRANCH_INDEX, MONTHS_PER_YEAR) + 1;
  return wolunOfOrder(sajuYear, order);
}

/**
 * 그해(입춘부터 다음 입춘 전까지) 안에 교운하는 대운 칸 (T5.5, T4.8 결정 6). 없으면 null.
 * 세운은 그해 입춘에 흐르는 대운과 맞춰 보므로, 이 칸이 있으면 해 가운데서 대운이 바뀐다.
 */
export function daeunHandoverIn(daeun: Daeun, seun: Seun): DaeunPillar | null {
  const start = seun.start.instant.epochMilliseconds;
  const end = seun.end.instant.epochMilliseconds;
  const found = daeun.pillars.find((pillar) => {
    const at = pillar.handover.epochMilliseconds;
    return at >= start && at < end;
  });
  return found ?? null;
}
