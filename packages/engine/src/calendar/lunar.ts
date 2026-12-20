import { LUNAR_TABLE } from '../generated/lunar-table';
import type { CalendarDate, LunarDate } from '../types/calendar';
import type { EngineError, InvalidDateReason } from '../types/errors';
import type { BirthDateInput } from '../types/input';

const DAY_MS = 86_400_000;
const MONTHS_PER_YEAR = 12;
const SHORT_MONTH = 29;
const LONG_MONTH = 30;
const LONG_FLAG = 1;
const LEAP_FLAG = 2;
const HALF = 2;

/** 날짜 변환 결과, 또는 입력 때문에 변환할 수 없을 때의 오류 (FR-IN-06) */
export type DateConversion<T> =
  { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: EngineError };

/** 음력 달 하나 */
interface LunarMonthEntry {
  readonly startDay: number;
  readonly length: number;
  readonly year: number;
  readonly month: number;
  readonly isLeap: boolean;
}

/** 유닉스 기준 일 → 양력 날짜 */
function calendarDateOf(epochDay: number): CalendarDate {
  const date = new Date(epochDay * DAY_MS);
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}

/** 양력 날짜 → 유닉스 기준 일 (날짜가 올바르다고 가정) */
function epochDayOf(date: CalendarDate): number {
  return Date.UTC(date.year, date.month - 1, date.day) / DAY_MS;
}

/** 표의 달 글자를 풀어 시작일·길이·연·월·윤달을 이어 계산한다 */
function decodeMonths(): LunarMonthEntry[] {
  const months: LunarMonthEntry[] = [];
  let previous: LunarMonthEntry | undefined;
  for (const code of LUNAR_TABLE.months) {
    const flags = Number(code);
    const isLeap = (flags & LEAP_FLAG) !== 0;
    const length = (flags & LONG_FLAG) !== 0 ? LONG_MONTH : SHORT_MONTH;
    const entry: LunarMonthEntry =
      previous === undefined
        ? {
            startDay: LUNAR_TABLE.firstMonthStartDay,
            length,
            year: LUNAR_TABLE.firstLunarYear,
            month: LUNAR_TABLE.firstLunarMonth,
            isLeap,
          }
        : {
            startDay: previous.startDay + previous.length,
            length,
            isLeap,
            ...nextMonthNumber(previous, isLeap),
          };
    months.push(entry);
    previous = entry;
  }
  return months;
}

/** 앞 달 다음 달의 연·월 (윤달은 앞 달과 같은 번호, 12월 다음은 이듬해 1월) */
function nextMonthNumber(
  previous: LunarMonthEntry,
  isLeap: boolean,
): { year: number; month: number } {
  if (isLeap) return { year: previous.year, month: previous.month };
  const wraps = previous.month === MONTHS_PER_YEAR;
  return { year: previous.year + (wraps ? 1 : 0), month: wraps ? 1 : previous.month + 1 };
}

/** 음력 달 표 (모듈을 읽을 때 한 번 푼다) */
const MONTHS: readonly LunarMonthEntry[] = decodeMonths();

/** '연-월-윤달' → 표 순번 */
const MONTH_INDEX = new Map(
  MONTHS.map((entry, index) => [monthKey(entry.year, entry.month, entry.isLeap), index]),
);

/** 조회 키 */
function monthKey(year: number, month: number, isLeap: boolean): string {
  return `${String(year)}-${String(month)}-${String(isLeap)}`;
}

/** 변환할 수 있는 양력 범위 (KASI 자료 범위, T1.2(a)) */
export const LUNAR_TABLE_RANGE: { readonly first: CalendarDate; readonly last: CalendarDate } = {
  first: calendarDateOf(LUNAR_TABLE.firstDay),
  last: calendarDateOf(LUNAR_TABLE.lastDay),
};

/** 오류 결과 */
function failure(error: EngineError): DateConversion<never> {
  return { ok: false, error };
}

/** 범위 밖 오류 */
function outOfRange(input: BirthDateInput): DateConversion<never> {
  return failure({
    code: 'OUT_OF_RANGE',
    input,
    supportedFrom: LUNAR_TABLE_RANGE.first,
    supportedTo: LUNAR_TABLE_RANGE.last,
  });
}

/** 없는 날짜 오류 */
function invalidDate(reason: InvalidDateReason, input: BirthDateInput): DateConversion<never> {
  return failure({ code: 'INVALID_DATE', reason, input });
}

/** 그레고리력에 없는 날짜면 그 이유 (월 1~12, 그달에 있는 날) */
function solarDateProblem(date: CalendarDate): InvalidDateReason | undefined {
  if (!Number.isInteger(date.month) || date.month < 1 || date.month > MONTHS_PER_YEAR)
    return 'month-out-of-range';
  const daysInMonth = new Date(Date.UTC(date.year, date.month, 0)).getUTCDate();
  if (!Number.isInteger(date.day) || date.day < 1 || date.day > daysInMonth)
    return 'day-out-of-range';
  return undefined;
}

/** 양력 날짜를 확인하고 유닉스 기준 일로 바꾼다 (없는 날짜·범위 밖이면 오류) */
function checkedSolarDay(date: CalendarDate): DateConversion<number> {
  const input: BirthDateInput = { calendar: 'solar', ...date };
  if (!Number.isInteger(date.year)) return outOfRange(input);
  const problem = solarDateProblem(date);
  if (problem !== undefined) return invalidDate(problem, input);
  const epochDay = epochDayOf(date);
  if (epochDay < LUNAR_TABLE.firstDay || epochDay > LUNAR_TABLE.lastDay) return outOfRange(input);
  return { ok: true, value: epochDay };
}

/** 유닉스 기준 일이 속한 음력 달의 표 순번 (이진 탐색) */
function monthIndexOf(epochDay: number): number {
  let low = 0;
  let high = MONTHS.length - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / HALF);
    if ((MONTHS[middle]?.startDay ?? Number.POSITIVE_INFINITY) <= epochDay) low = middle;
    else high = middle - 1;
  }
  return low;
}

/** 양력 → 음력 (FR-CAL-10) */
export function solarToLunar(date: CalendarDate): DateConversion<LunarDate> {
  const checked = checkedSolarDay(date);
  if (!checked.ok) return checked;
  const entry = MONTHS[monthIndexOf(checked.value)];
  if (entry === undefined) throw new Error('음력 달 표가 비어 있습니다');
  const day = checked.value - entry.startDay + 1;
  return {
    ok: true,
    value: { year: entry.year, month: entry.month, day, isLeapMonth: entry.isLeap },
  };
}

/** 그해 윤달을 표로 확실히 알 수 있는지: 정월부터 섣달까지 모두 표 안이거나, 그해 윤달이 표에 있으면 */
function knowsLeapMonthOf(year: number): boolean {
  const wholeYear =
    MONTH_INDEX.has(monthKey(year, 1, false)) &&
    MONTH_INDEX.has(monthKey(year, MONTHS_PER_YEAR, false));
  return wholeYear || leapMonthOf(year) !== undefined;
}

/** 음력 연·월·윤달의 표 순번 (없는 달이면 오류) */
function findMonth(date: LunarDate, input: BirthDateInput): DateConversion<number> {
  if (!Number.isInteger(date.month) || date.month < 1 || date.month > MONTHS_PER_YEAR) {
    return invalidDate('month-out-of-range', input);
  }
  const index = MONTH_INDEX.get(monthKey(date.year, date.month, date.isLeapMonth));
  if (index !== undefined) return { ok: true, value: index };
  if (date.isLeapMonth && knowsLeapMonthOf(date.year))
    return invalidDate('leap-month-not-found', input);
  return outOfRange(input);
}

/** 음력 → 양력 (FR-CAL-10). 표 양 끝 달에서 자료 범위 밖으로 나가는 날은 범위 밖 오류 */
export function lunarToSolar(date: LunarDate): DateConversion<CalendarDate> {
  const input: BirthDateInput = { calendar: 'lunar', ...date };
  const found = findMonth(date, input);
  if (!found.ok) return found;
  const entry = MONTHS[found.value];
  if (entry === undefined) throw new Error('음력 달 표 순번이 잘못되었습니다');
  if (!Number.isInteger(date.day) || date.day < 1) return invalidDate('day-out-of-range', input);
  const epochDay = entry.startDay + date.day - 1;
  const isLastMonth = found.value === MONTHS.length - 1;
  if (isLastMonth && epochDay > LUNAR_TABLE.lastDay) return outOfRange(input);
  if (date.day > entry.length) return invalidDate('day-out-of-range', input);
  if (epochDay < LUNAR_TABLE.firstDay || epochDay > LUNAR_TABLE.lastDay) return outOfRange(input);
  return { ok: true, value: calendarDateOf(epochDay) };
}

/** 생년월일 입력을 양력 날짜로 (양력은 확인만, 음력은 변환) */
export function toSolarDate(input: BirthDateInput): DateConversion<CalendarDate> {
  if (input.calendar === 'lunar') return lunarToSolar(input);
  const checked = checkedSolarDay(input);
  if (!checked.ok) return checked;
  return { ok: true, value: { year: input.year, month: input.month, day: input.day } };
}

/** 음력 연도의 윤달 번호 (없으면 undefined). 표 양 끝 해(1907·2050년)는 표에 있는 달만 본다 */
export function leapMonthOf(lunarYear: number): number | undefined {
  return MONTHS.find((entry) => entry.year === lunarYear && entry.isLeap)?.month;
}
