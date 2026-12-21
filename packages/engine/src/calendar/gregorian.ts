import type { CalendarDate } from '../types/calendar';
import type { InvalidDateReason } from '../types/errors';

const DAY_MS = 86_400_000;
const MONTHS_PER_YEAR = 12;

/** 양력 날짜 → 유닉스 기준 일 (1970-01-01 = 0). 날짜가 올바르다고 가정한다 */
export function epochDayOf(date: CalendarDate): number {
  return Date.UTC(date.year, date.month - 1, date.day) / DAY_MS;
}

/** 유닉스 기준 일 → 양력 날짜 */
export function calendarDateOf(epochDay: number): CalendarDate {
  const date = new Date(epochDay * DAY_MS);
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}

/** 그레고리력에 없는 날짜면 그 이유 (연도 정수, 월 1~12, 그달에 있는 날). 있으면 undefined */
export function gregorianDateProblem(date: CalendarDate): InvalidDateReason | undefined {
  if (!Number.isInteger(date.month) || date.month < 1 || date.month > MONTHS_PER_YEAR) {
    return 'month-out-of-range';
  }
  const daysInMonth = new Date(Date.UTC(date.year, date.month, 0)).getUTCDate();
  if (!Number.isInteger(date.day) || date.day < 1 || date.day > daysInMonth) {
    return 'day-out-of-range';
  }
  return undefined;
}
