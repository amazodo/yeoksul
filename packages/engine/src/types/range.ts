import type { CalendarDate } from './calendar';

/**
 * 지원하는 출생일의 첫날 (Q2: 1908년 표준시 도입일부터).
 * 1908-04-01 00:00(지방시)에 표준시 UTC+8:30이 도입되었다 — IANA tzdata(DV-D24)와 timeanddate(DV-D07) 일치 (T1.2).
 */
export const SUPPORTED_FIRST_BIRTH_DATE: CalendarDate = { year: 1908, month: 4, day: 1 };

/** 지원하는 출생일의 마지막 날 (Q2) */
export const SUPPORTED_LAST_BIRTH_DATE: CalendarDate = { year: 2050, month: 12, day: 31 };

/** 절입 시각을 계산해 두는 연도 범위 (Q2, D6). 대운 등 출생 뒤 연도까지 덮는다 */
export const SOLAR_TERM_YEAR_RANGE = { first: 1900, last: 2150 } as const;
