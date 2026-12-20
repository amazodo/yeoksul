import type { CalendarDate } from './calendar';

/**
 * 지원하는 출생 연도의 시작 (Q2: 1908년 표준시 도입일부터).
 * 정확한 첫날은 T1.2(c)·T1.6에서 표준시 전이 테이블로 확정한다.
 */
export const SUPPORTED_FIRST_BIRTH_YEAR = 1908;

/** 지원하는 출생일의 마지막 날 (Q2) */
export const SUPPORTED_LAST_BIRTH_DATE: CalendarDate = { year: 2050, month: 12, day: 31 };

/** 절입 시각을 계산해 두는 연도 범위 (Q2, D6). 대운 등 출생 뒤 연도까지 덮는다 */
export const SOLAR_TERM_YEAR_RANGE = { first: 1900, last: 2150 } as const;
