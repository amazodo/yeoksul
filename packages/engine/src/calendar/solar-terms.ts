import { getTableRows, type MonthHalf, type SolarTermRow } from '@yeoksul/knowledge';

import type { UtcInstant } from '../types/calendar';
import type { MonthTiming } from '../types/result';
import { SOLAR_TERM_TABLE } from '../generated/solar-term-table';

const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;
const TERMS_PER_YEAR = 24;
/** 해의 첫 절기 소한의 황경 */
const FIRST_LONGITUDE = 285;
const LONGITUDE_STEP = 15;
const FULL_CIRCLE = 360;
const IPCHUN_LONGITUDE = 315;
const ENCODING_RADIX = 36;
const HALF = 2;

/** 절입 시각의 출처: KASI 공식값 / astronomy-engine 계산값 (ADR-0004) */
export type SolarTermSource = 'kasi' | 'computed';

/** 절입 한 번 */
export interface SolarTermMoment {
  /** 절기: 이름·황경·절/중기·월지 (지식 데이터 24절기 표) */
  readonly term: SolarTermRow;
  /** 양력 연도 (그해 1월 소한 ~ 12월 동지) */
  readonly year: number;
  /** 절입 순간 (분 단위) */
  readonly instant: UtcInstant;
  readonly source: SolarTermSource;
}

/**
 * 절입 경계 판정 폭 (분, NFR-ACC-04). 출생 순간이 절입 순간에서 이 폭 안이면 경계 출생으로 안내한다 (T1.9).
 * - kasi: KASI 값은 분 반올림이라 실제 순간과 최대 0.5분 차이 → 1분
 * - computed: 계산값은 KASI 대비 최대 71.8초(T1.3)에 KASI 반올림 0.5분과 표의 분 반올림 0.5분을 더해 최대 약 2.2분 → 3분
 */
export const SOLAR_TERM_BOUNDARY_MARGIN_MINUTES: Readonly<Record<SolarTermSource, number>> = {
  kasi: 1,
  computed: 3,
};

/** 절입 표 출처별 근거 자료 ID: KASI 특일 정보 / astronomy-engine (ADR-0004) */
export const SOLAR_TERM_SOURCE_IDS: Readonly<Record<SolarTermSource, readonly string[]>> = {
  kasi: ['DV-D02'],
  computed: ['DV-D25'],
};

/** 표의 절입 순간 (유닉스 기준 분). 모듈을 읽을 때 한 번 풀어 둔다 */
const TABLE_MINUTES: readonly number[] = decodeTable();

/** 지식 데이터 24절기 표: 황경 → 절기 */
const TERMS_BY_LONGITUDE = new Map(getTableRows('solar-terms').map((row) => [row.longitude, row]));

/** 생성 파일의 간격 문자열을 절입 순간 목록으로 푼다 */
function decodeTable(): number[] {
  const minutes: number[] = [SOLAR_TERM_TABLE.firstMinute];
  for (const token of SOLAR_TERM_TABLE.intervals.split(',')) {
    minutes.push((minutes.at(-1) ?? 0) + Number.parseInt(token, ENCODING_RADIX));
  }
  return minutes;
}

/** 표 순번의 절입 */
function momentAt(index: number): SolarTermMoment {
  const minute = TABLE_MINUTES[index];
  if (minute === undefined) {
    throw new RangeError(
      `절입 시각 표(${String(SOLAR_TERM_TABLE.firstYear)}~${String(SOLAR_TERM_TABLE.lastYear)}년) 밖입니다`,
    );
  }
  const year = SOLAR_TERM_TABLE.firstYear + Math.floor(index / TERMS_PER_YEAR);
  const longitude = (FIRST_LONGITUDE + LONGITUDE_STEP * (index % TERMS_PER_YEAR)) % FULL_CIRCLE;
  const term = TERMS_BY_LONGITUDE.get(longitude);
  if (term === undefined) throw new Error(`24절기 표에 황경 ${String(longitude)}°가 없습니다`);
  const isKasi = year >= SOLAR_TERM_TABLE.kasiFirstYear && year <= SOLAR_TERM_TABLE.kasiLastYear;
  return {
    term,
    year,
    instant: { epochMilliseconds: minute * MINUTE_MS },
    source: isKasi ? 'kasi' : 'computed',
  };
}

/**
 * 순간보다 같거나 앞선 마지막 절입의 표 순번.
 * 표의 첫 절기(1900년 소한)보다 앞이거나 마지막 절기(2150년 동지)보다 뒤면 RangeError:
 * 마지막 절기 뒤는 다음 절입을 알 수 없어 어느 절에 드는지 정할 수 없다.
 */
function lastIndexAtOrBefore(instant: UtcInstant): number {
  const minute = instant.epochMilliseconds / MINUTE_MS;
  const first = TABLE_MINUTES[0] ?? Number.POSITIVE_INFINITY;
  const last = TABLE_MINUTES.at(-1) ?? Number.NEGATIVE_INFINITY;
  if (!(minute >= first && minute <= last)) {
    throw new RangeError(
      `절입 시각 표(${String(SOLAR_TERM_TABLE.firstYear)}년 소한 ~ ${String(SOLAR_TERM_TABLE.lastYear)}년 동지) 밖의 순간입니다`,
    );
  }
  let low = 0;
  let high = TABLE_MINUTES.length - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / HALF);
    if ((TABLE_MINUTES[middle] ?? Number.POSITIVE_INFINITY) <= minute) low = middle;
    else high = middle - 1;
  }
  return low;
}

/** 연도·황경의 절입 (황경은 0~345 사이 15의 배수) */
export function solarTermOf(year: number, longitude: number): SolarTermMoment {
  const validLongitude =
    Number.isInteger(longitude) &&
    longitude >= 0 &&
    longitude < FULL_CIRCLE &&
    longitude % LONGITUDE_STEP === 0;
  if (!Number.isInteger(year) || !validLongitude) {
    throw new RangeError(`연도·황경이 올바르지 않습니다: ${String(year)}, ${String(longitude)}`);
  }
  const offset = ((longitude - FIRST_LONGITUDE + FULL_CIRCLE) % FULL_CIRCLE) / LONGITUDE_STEP;
  return momentAt((year - SOLAR_TERM_TABLE.firstYear) * TERMS_PER_YEAR + offset);
}

/** 한 해의 24절기 (소한부터 동지까지) */
export function solarTermsOfYear(year: number): SolarTermMoment[] {
  return Array.from({ length: TERMS_PER_YEAR }, (_, index) =>
    solarTermOf(year, (FIRST_LONGITUDE + LONGITUDE_STEP * index) % FULL_CIRCLE),
  );
}

/** 순간과 같거나 그 앞의 마지막 절입 (절과 중기를 가리지 않는다) */
export function termOnOrBefore(instant: UtcInstant): SolarTermMoment {
  return momentAt(lastIndexAtOrBefore(instant));
}

/**
 * 순간과 같거나 그 앞의 가장 가까운 '절'(입춘·경칩·…·소한): 월주의 경계 (D8).
 * 출생 순간이 절입 순간과 같으면 새 절에 든 것으로 본다.
 */
export function jeolOnOrBefore(instant: UtcInstant): SolarTermMoment {
  for (let index = lastIndexAtOrBefore(instant); index >= 0; index -= 1) {
    const moment = momentAt(index);
    if (moment.term.kind === 'jeol') return moment;
  }
  throw new RangeError('절입 시각 표의 첫 절보다 앞입니다');
}

/**
 * 순간이 그달의 앞 보름(절입 ~ 중기 전)인지 뒤 보름(중기 ~ 다음 절입 전)인지 (T3.8 조후 칸 나누기).
 * 중기 순간과 같으면 뒤 보름이다.
 */
export function monthHalfOf(instant: UtcInstant): MonthHalf {
  return momentAt(lastIndexAtOrBefore(instant)).term.kind === 'jeol' ? 'early' : 'late';
}

/** 순간의 그달 안 시점: 월 절입 후 경과 일수와 보름 (사령파 강약·격국, 조후 보름 나누기) */
export function monthTimingOf(instant: UtcInstant): MonthTiming {
  const jeol = jeolOnOrBefore(instant);
  return {
    elapsedDaysInMonth: (instant.epochMilliseconds - jeol.instant.epochMilliseconds) / DAY_MS,
    half: monthHalfOf(instant),
  };
}

/** 순간 뒤의 첫 '절' (경계 안내·대운) */
export function nextJeolAfter(instant: UtcInstant): SolarTermMoment {
  for (let index = lastIndexAtOrBefore(instant) + 1; ; index += 1) {
    const moment = momentAt(index);
    if (moment.term.kind === 'jeol') return moment;
  }
}

/**
 * 입춘 기준 사주 연도 (FR-CAL-05): 순간과 같거나 그 앞의 마지막 입춘이 속한 해.
 * 표의 첫 입춘(1900년)보다 앞이면 1899년이다.
 */
export function sajuYearOf(instant: UtcInstant): number {
  for (let index = lastIndexAtOrBefore(instant); index >= 0; index -= 1) {
    const moment = momentAt(index);
    if (moment.term.longitude === IPCHUN_LONGITUDE) return moment.year;
  }
  return SOLAR_TERM_TABLE.firstYear - 1;
}
