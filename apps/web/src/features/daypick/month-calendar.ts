/** 날 고르기 달력의 칸 (T16.4): 첫 주의 빈칸, 날마다의 점수와 등급, 권하는 날과 오늘 */
import type { CalendarDate, FortuneScore } from '@yeoksul/engine';

import { WEEKDAYS, type DayView, type MonthView, type YearMonth } from './daypick-view';

/** 달력의 하루. 지난 날이나 싣지 않는 날은 view가 null이다 */
export interface CalendarDay {
  readonly day: number;
  readonly result: FortuneScore | null;
  readonly isPick: boolean;
  readonly isToday: boolean;
}

/** 한 달의 달력 */
export interface MonthCalendar {
  /** 1일 앞의 빈칸 수 (일요일부터 센다) */
  readonly leading: number;
  /** 마지막 날 뒤의 빈칸 수 (토요일까지) */
  readonly trailing: number;
  readonly days: readonly CalendarDay[];
}

/** 그 달 1일의 요일 (일요일이 0) */
function firstWeekdayOf({ year, month }: YearMonth): number {
  return new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
}

/** 그 달의 날수 */
function dayCountOf({ year, month }: YearMonth): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** 날짜 → 그날의 점수 */
function resultsOf(views: readonly DayView[]): ReadonlyMap<number, FortuneScore> {
  return new Map(views.map(({ day, result }) => [day.date.day, result]));
}

/** 한 달의 달력 칸 */
export function monthCalendarOf(
  month: YearMonth,
  { picks, others }: MonthView,
  today: CalendarDate,
): MonthCalendar {
  const picked = resultsOf(picks);
  const rest = resultsOf(others.flatMap((group) => group.days));
  const isThisMonth = month.year === today.year && month.month === today.month;
  const leading = firstWeekdayOf(month);
  const dayCount = dayCountOf(month);
  const week = WEEKDAYS.length;
  return {
    leading,
    trailing: (week - ((leading + dayCount) % week)) % week,
    days: Array.from({ length: dayCount }, (_, index) => {
      const day = index + 1;
      return {
        day,
        result: picked.get(day) ?? rest.get(day) ?? null,
        isPick: picked.has(day),
        isToday: isThisMonth && day === today.day,
      };
    }),
  };
}

/** 달력 머리의 요일 */
export const CALENDAR_WEEKDAYS = WEEKDAYS;

/** 날짜 칸의 id. 달력에서 누르면 이 칸으로 간다 */
export function dayItemId(day: number): string {
  return `day-${String(day)}`;
}
