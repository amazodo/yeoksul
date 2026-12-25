/**
 * 4주 산출 (FR-CAL-04~08, T1.8).
 * - 연주: 입춘 절입 순간 기준 사주 연도 (D8: UTC 순간 비교)
 * - 월주: 12절 절입 순간 기준 월지, 월간은 연간에 따라 (오호둔: 甲己년 丙寅월부터)
 * - 일주: 사주 시계(지방평균태양시 또는 당시 표준시)의 날짜. 정자시면 23시부터 다음 날 일진
 * - 시주: 사주 시계의 시진, 시간은 일간에 따라 (오서둔: 甲己일 甲子시부터)
 * 연·월·일·시 간지는 모두 60갑자로 끊기지 않고 이어진다. 그래서 순번 계산 하나로 오호둔·오서둔을 함께 만족한다.
 */
import type { JasiRule, TrueSolarTimeMode } from '@yeoksul/knowledge';
import { BRANCHES, type Branch } from '@yeoksul/knowledge';

import { calendarDateOf, epochDayOf } from '../calendar/gregorian';
import { jeolOnOrBefore, sajuYearOf, type SolarTermMoment } from '../calendar/solar-terms';
import { ganjiAt, type Ganji } from '../ganji/sexagenary';
import { sajuClockOf, type SajuClock } from '../time/true-solar-time';
import type { CalendarDate, UtcInstant } from '../types/calendar';
import type { FourPillars } from '../types/pillars';
import type { TimeZoneTable } from '../types/time-zone';
import { itemAt, positiveModulo } from '../util/math';

const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;
const MONTHS_PER_YEAR = 12;

/** 甲子년: 1984년 (서기 4년도 甲子) */
const GAPJA_YEAR = 1984;

/** 甲子년 寅월(입춘~경칩)의 월주 순번: 丙寅 */
const GAPJA_YEAR_FIRST_MONTH_INDEX = 2;

/** 寅월의 지지 순번 (월주는 寅월부터 센다) */
const FIRST_MONTH_BRANCH_INDEX = 2;

/** 1970-01-01(유닉스 기준일)의 일진 순번: 辛巳 (KASI 2000-01-01 戊午에서 역산, 52,231일 대조) */
const EPOCH_DAY_GANJI_INDEX = 17;

/** 시진 하나의 길이 (2시간) */
const HOURS_PER_BRANCH = 2;

/** 자시가 시작되는 시각 (23시). 이 시각부터 시주는 다음 날 일간을 따른다 */
const JASI_START_HOUR = 23;

/** 4주 산출 설정 (학파 프로파일 + 덮어쓴 값을 푼 결과) */
export interface PillarSettings {
  readonly jasiRule: JasiRule;
  readonly trueSolarTime: TrueSolarTimeMode;
  /** 표준시를 읽을 출생지 시간대 (생략: 국내 Asia/Seoul, T6.4) */
  readonly timeZone?: TimeZoneTable;
}

/** 4주와 그 근거 (경계 감지 T1.9·계산 과정 T1.10이 쓴다) */
export interface PillarComputation {
  readonly pillars: FourPillars & { readonly hour: Ganji };
  /** 입춘 기준 사주 연도 */
  readonly sajuYear: number;
  /** 월주를 정한 절 (출생 순간과 같거나 앞의 마지막 절) */
  readonly jeol: SolarTermMoment;
  /** 일주·시주를 정한 사주 시계 */
  readonly clock: SajuClock;
  /** 일주의 날짜 (정자시 23시대면 사주 시계 날짜의 다음 날) */
  readonly dayDate: CalendarDate;
  /** 사주 시계가 23시대(자시 앞쪽)인지: 자시 규칙에 따라 일주가 달라지는 구간 */
  readonly isLateJasi: boolean;
}

/** 사주 연도의 연주 */
export function yearPillarOf(sajuYear: number): Ganji {
  return ganjiAt(sajuYear - GAPJA_YEAR);
}

/** 사주 연도와 월지의 월주 (오호둔). 丑월(소한~입춘)은 그 사주 연도의 마지막 달이다 */
export function monthPillarOf(sajuYear: number, monthBranch: Branch): Ganji {
  const monthOffset = positiveModulo(
    BRANCHES.indexOf(monthBranch) - FIRST_MONTH_BRANCH_INDEX,
    MONTHS_PER_YEAR,
  );
  return ganjiAt(
    (sajuYear - GAPJA_YEAR) * MONTHS_PER_YEAR + monthOffset + GAPJA_YEAR_FIRST_MONTH_INDEX,
  );
}

/** 양력 날짜의 일진 (FR-CAL-07) */
export function dayPillarOf(date: CalendarDate): Ganji {
  return ganjiAt(epochDayOf(date) + EPOCH_DAY_GANJI_INDEX);
}

/** 하루 안의 밀리초(0 이상 하루 미만) → 시진 지지. 子 = 23:00~00:59 */
export function hourBranchOf(millisecondsOfDay: number): Branch {
  const hour = Math.floor(millisecondsOfDay / HOUR_MS);
  return itemAt(BRANCHES, Math.floor((hour + 1) / HOURS_PER_BRANCH) % BRANCHES.length);
}

/** 시주를 따르는 날의 일주와 시진 → 시주 (오서둔) */
export function hourPillarOf(dayPillar: Ganji, hourBranch: Branch): Ganji {
  return ganjiAt(dayPillar.index * BRANCHES.length + BRANCHES.indexOf(hourBranch));
}

/**
 * 출생 순간(UTC)과 출생지 경도로 4주를 낸다.
 * 연주·월주는 UTC 순간을 절입 순간과 비교하고(D8), 일주·시주는 사주 시계로 정한다.
 * 23시대 출생의 시주는 두 규칙 모두 다음 날 일간을 따른다 (시주 60갑자가 이어지도록, T1.8 기록 참고).
 * 일주는 정자시면 다음 날, 야자시면 그날 일진이다.
 */
export function fourPillarsOf(
  instant: UtcInstant,
  longitude: number,
  settings: PillarSettings,
): PillarComputation {
  const sajuYear = sajuYearOf(instant);
  const jeol = jeolOnOrBefore(instant);
  const clock = sajuClockOf(instant, longitude, settings.trueSolarTime, settings.timeZone);
  const clockDay = Math.floor(clock.clockMilliseconds / DAY_MS);
  const millisecondsOfDay = clock.clockMilliseconds - clockDay * DAY_MS;
  const isLateJasi = millisecondsOfDay >= JASI_START_HOUR * HOUR_MS;
  const hourDay = isLateJasi ? clockDay + 1 : clockDay;
  const dayDate = calendarDateOf(settings.jasiRule === 'jeongJasi' ? hourDay : clockDay);
  const pillars = {
    year: yearPillarOf(sajuYear),
    month: monthPillarOf(sajuYear, jeol.term.monthBranch),
    day: dayPillarOf(dayDate),
    hour: hourPillarOf(dayPillarOf(calendarDateOf(hourDay)), hourBranchOf(millisecondsOfDay)),
  };
  return { pillars, sajuYear, jeol, clock, dayDate, isLateJasi };
}
