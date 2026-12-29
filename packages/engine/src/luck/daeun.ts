/**
 * 대운 (T4.5, FR-LUCK-01~03): 순역, 절입까지의 거리, 대운수, 교운 순간, 대운표.
 * 셈법은 Q5 결정(T4.1, docs/proposal-q5.md)을 따른다. 출생 순간에서 가까운 절입 순간까지를 분 단위로 잰다.
 * 『三命通會』 「論大運」의 三日為一年·一日為四月·一時為十日을 분으로 옮겨
 * 4,320분 = 1년, 360분 = 1개월, 12분 = 1일, 1분 = 2시간으로 센다 (DV-D29).
 */
import type { Stem } from '@yeoksul/knowledge';

import {
  jeolOnOrBefore,
  nextJeolAfter,
  sajuYearOf,
  type SolarTermMoment,
} from '../calendar/solar-terms';
import { stemAttributes } from '../ganji/attributes';
import { ganjiAt, type Ganji } from '../ganji/sexagenary';
import { monthPillarOf, yearPillarOf } from '../pillars/four-pillars';
import type { UtcInstant } from '../types/calendar';
import type { Sex } from '../types/input';

/** 순행(월주 다음 간지로)·역행(앞 간지로) */
export const DAEUN_DIRECTIONS = ['forward', 'backward'] as const;
export type DaeunDirection = (typeof DAEUN_DIRECTIONS)[number];

/** 대운수 정수 만들기: 반올림(기본, 최소 1)·버림(전문가 설정) (Q5) */
export const DAEUN_ROUNDINGS = ['round', 'floor'] as const;
export type DaeunRounding = (typeof DAEUN_ROUNDINGS)[number];

/** 셈법 근거 자료 ID: 『三命通會』 「論大運」 */
export const DAEUN_SOURCE_IDS = ['DV-D29'] as const;

/** 대운표의 대운 수와 한 대운의 길이 (년) */
export const DAEUN_COUNT = 10;
export const DAEUN_SPAN_YEARS = 10;
/** 대운의 앞쪽(천간)과 뒤쪽(지지)의 길이 (년). 요즘 널리 쓰는 나눔이다 (T18.5) */
export const DAEUN_HALF_YEARS = 5;

/** 三日為一年: 3일(4,320분) = 1년 */
const MINUTES_PER_YEAR = 4320;
/** 一日為四月: 하루(1,440분) = 4개월이라 1개월 = 360분 */
const MINUTES_PER_MONTH = 360;
/** 一時為十日: 한 시진(120분) = 10일이라 1일 = 12분 */
const MINUTES_PER_DAY = 12;
/** 1분 = 2시간 (1일 = 12분) */
const HOURS_PER_MINUTE = 2;
/** 반올림한 대운수의 최솟값 (절입 1.5일 안쪽 출생) */
const MIN_ROUNDED_START_AGE = 1;
const MONTHS_PER_YEAR = 12;

const SECOND_MS = 1000;
const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;

/** 대운 계산 설정 */
export interface DaeunOptions {
  readonly rounding?: DaeunRounding;
  /** 대운표에 낼 대운 수 (기본 10) */
  readonly count?: number;
}

/** 출생에서 첫 교운까지의 길이 (4,320분 = 1년 셈법) */
export interface DaeunSpan {
  readonly years: number;
  readonly months: number;
  readonly days: number;
  /** 남은 분 × 2시간 (소수 포함) */
  readonly hours: number;
}

/** 대운의 시작: 순역·기준 절입·거리·대운수·첫 교운 순간 */
export interface DaeunStart {
  readonly birth: UtcInstant;
  /** 출생 때 표준시·서머타임 오프셋 (초). 교운 날짜는 이 현지 달력으로 센다 */
  readonly offsetSeconds: number;
  readonly direction: DaeunDirection;
  /** 거리를 잰 절입: 순행은 출생 뒤 첫 절, 역행은 출생 앞 마지막 절 */
  readonly jeol: SolarTermMoment;
  readonly distanceMinutes: number;
  /** 거리 ÷ 4,320 (소수 그대로) */
  readonly exactYears: number;
  readonly span: DaeunSpan;
  /** 대운수: 첫 대운이 드는 만 나이 */
  readonly startAge: number;
  readonly rounding: DaeunRounding;
  /** 첫 교운 순간: 출생 현지 달력에 span을 더한다 */
  readonly handover: UtcInstant;
}

/** 대운표의 한 칸 */
export interface DaeunPillar {
  /** 1부터 */
  readonly order: number;
  readonly ganji: Ganji;
  /** 이 대운이 드는 만 나이 (대운수 + 10년씩) */
  readonly startAge: number;
  /** 세는 나이 표시(옵션): 교운 연도 − 출생 연도 + 1 (lunar-javascript 대운 나이와 같은 셈) */
  readonly koreanAge: number;
  /** 이 대운이 드는 순간 (첫 교운 + 10년씩, 현지 달력) */
  readonly handover: UtcInstant;
}

/** 출생 순간 하나의 대운 */
export interface Daeun {
  readonly yearPillar: Ganji;
  readonly monthPillar: Ganji;
  readonly start: DaeunStart;
  readonly pillars: readonly DaeunPillar[];
}

/** 순역: 연간이 양이면 남자 순행·여자 역행, 음이면 그 반대 (양남음녀 순행, FR-LUCK-01) */
export function daeunDirectionOf(yearStem: Stem, sex: Sex): DaeunDirection {
  const yang = stemAttributes(yearStem).yinYang === 'yang';
  return yang === (sex === 'male') ? 'forward' : 'backward';
}

/** 거리(분) → 년·개월·일·시간 */
export function daeunSpanOf(distanceMinutes: number): DaeunSpan {
  const years = Math.floor(distanceMinutes / MINUTES_PER_YEAR);
  const afterYears = distanceMinutes - years * MINUTES_PER_YEAR;
  const months = Math.floor(afterYears / MINUTES_PER_MONTH);
  const afterMonths = afterYears - months * MINUTES_PER_MONTH;
  const days = Math.floor(afterMonths / MINUTES_PER_DAY);
  const hours = (afterMonths - days * MINUTES_PER_DAY) * HOURS_PER_MINUTE;
  return { years, months, days, hours };
}

/** 대운수: 반올림은 0.5년 이상 올리고 최소 1, 버림은 소수를 버린다 (0일 수 있다) */
export function daeunStartAgeOf(distanceMinutes: number, rounding: DaeunRounding): number {
  const exact = distanceMinutes / MINUTES_PER_YEAR;
  return rounding === 'floor'
    ? Math.floor(exact)
    : Math.max(MIN_ROUNDED_START_AGE, Math.round(exact));
}

/** 그달의 마지막 날 */
function lastDayOf(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

/** 날짜에 달 수를 더하고, 그달에 없는 날이면 말일로 맞춘다 (1월 31일 + 1개월 = 2월 말일) */
function addMonthsClamped(
  date: { readonly year: number; readonly monthIndex: number; readonly day: number },
  months: number,
): { year: number; monthIndex: number; day: number } {
  const total = date.monthIndex + months;
  const year = date.year + Math.floor(total / MONTHS_PER_YEAR);
  const monthIndex = total - Math.floor(total / MONTHS_PER_YEAR) * MONTHS_PER_YEAR;
  return { year, monthIndex, day: Math.min(date.day, lastDayOf(year, monthIndex)) };
}

/**
 * 현지 달력에 년 → 개월 → 일 → 시간 순서로 더한 순간 (오프셋은 출생 때 값으로 고정).
 * 년·개월을 더해 그달에 없는 날이 되면 말일로 맞춘다 (2월 29일 + 1년 = 2월 28일). lunar-javascript 교운 날짜와 같은 셈
 */
export function addLocalSpan(
  instant: UtcInstant,
  offsetSeconds: number,
  span: DaeunSpan,
): UtcInstant {
  const offsetMs = offsetSeconds * SECOND_MS;
  const local = new Date(instant.epochMilliseconds + offsetMs);
  const birthDate = {
    year: local.getUTCFullYear(),
    monthIndex: local.getUTCMonth(),
    day: local.getUTCDate(),
  };
  const afterYears = addMonthsClamped(birthDate, span.years * MONTHS_PER_YEAR);
  const { year, monthIndex, day } = addMonthsClamped(afterYears, span.months);
  const timeOfDayMs =
    instant.epochMilliseconds +
    offsetMs -
    Date.UTC(birthDate.year, birthDate.monthIndex, birthDate.day);
  const shifted = Date.UTC(year, monthIndex, day + span.days) + timeOfDayMs;
  return { epochMilliseconds: shifted + span.hours * HOUR_MS - offsetMs };
}

/** 대운의 시작: 순행은 다음 절, 역행은 지난 절까지 잰다 (FR-LUCK-02) */
export function daeunStartOf(
  birth: UtcInstant,
  direction: DaeunDirection,
  offsetSeconds: number,
  rounding: DaeunRounding,
): DaeunStart {
  const jeol = direction === 'forward' ? nextJeolAfter(birth) : jeolOnOrBefore(birth);
  const distanceMs = Math.abs(jeol.instant.epochMilliseconds - birth.epochMilliseconds);
  const distanceMinutes = distanceMs / MINUTE_MS;
  const span = daeunSpanOf(distanceMinutes);
  return {
    birth,
    offsetSeconds,
    direction,
    jeol,
    distanceMinutes,
    exactYears: distanceMinutes / MINUTES_PER_YEAR,
    span,
    startAge: daeunStartAgeOf(distanceMinutes, rounding),
    rounding,
    handover: addLocalSpan(birth, offsetSeconds, span),
  };
}

/** 현지 달력 연도 */
function localYearOf(instant: UtcInstant, offsetSeconds: number): number {
  return new Date(instant.epochMilliseconds + offsetSeconds * SECOND_MS).getUTCFullYear();
}

/** 대운표: 월주에서 한 칸씩 나아가거나 물러나고, 10년마다 교운한다 (FR-LUCK-03) */
export function daeunPillarsOf(
  monthPillar: Ganji,
  start: DaeunStart,
  count: number = DAEUN_COUNT,
): DaeunPillar[] {
  const step = start.direction === 'forward' ? 1 : -1;
  const birthYear = localYearOf(start.birth, start.offsetSeconds);
  return Array.from({ length: count }, (_, index) => {
    const years = DAEUN_SPAN_YEARS * index;
    const span = { years, months: 0, days: 0, hours: 0 };
    const handover = addLocalSpan(start.handover, start.offsetSeconds, span);
    return {
      order: index + 1,
      ganji: ganjiAt(monthPillar.index + step * (index + 1)),
      startAge: start.startAge + years,
      koreanAge: localYearOf(handover, start.offsetSeconds) - birthYear + 1,
      handover,
    };
  });
}

/** 한 대운의 앞쪽 다섯 해인지 뒤쪽 다섯 해인지와, 그 다섯 해가 끝나는 순간 */
export interface DaeunHalf {
  readonly half: 'front' | 'back';
  readonly until: UtcInstant;
}

/** 순간이 그 대운의 앞쪽과 뒤쪽 가운데 어디에 드는지 (T18.5). 끝은 출생 현지 달력으로 센다 */
export function daeunHalfAt(
  { offsetSeconds }: Pick<DaeunStart, 'offsetSeconds'>,
  { handover }: Pick<DaeunPillar, 'handover'>,
  instant: UtcInstant,
): DaeunHalf {
  const after = (years: number) =>
    addLocalSpan(handover, offsetSeconds, { years, months: 0, days: 0, hours: 0 });
  const middle = after(DAEUN_HALF_YEARS);
  return instant.epochMilliseconds < middle.epochMilliseconds
    ? { half: 'front', until: middle }
    : { half: 'back', until: after(DAEUN_SPAN_YEARS) };
}

/** 출생 순간의 대운. 연주·월주는 그 순간의 절입으로 다시 정한다 */
export function daeunAt(
  birth: UtcInstant,
  sex: Sex,
  offsetSeconds: number,
  options: DaeunOptions = {},
): Daeun {
  const sajuYear = sajuYearOf(birth);
  const yearPillar = yearPillarOf(sajuYear);
  const monthPillar = monthPillarOf(sajuYear, jeolOnOrBefore(birth).term.monthBranch);
  const direction = daeunDirectionOf(yearPillar.stem, sex);
  const start = daeunStartOf(birth, direction, offsetSeconds, options.rounding ?? 'round');
  const pillars = daeunPillarsOf(monthPillar, start, options.count);
  return { yearPillar, monthPillar, start, pillars };
}
