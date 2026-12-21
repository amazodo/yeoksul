import {
  leapMonthOf,
  lunarToSolar,
  type BirthDateInput,
  type CalendarDate,
  type EngineError,
  type InvalidDateError,
} from '@yeoksul/engine';

/** 음력 큰달의 마지막 날 (작은달은 29일) */
const LUNAR_LONG_MONTH_DAYS = 30;

/** 날짜를 '1908년 4월 1일'처럼 쓴다 */
export function formatKoreanDate(date: CalendarDate): string {
  return `${String(date.year)}년 ${String(date.month)}월 ${String(date.day)}일`;
}

/** 달 이름: 양력 2월 / 음력 윤4월 */
function monthLabel(date: BirthDateInput): string {
  const leap = date.calendar === 'lunar' && date.isLeapMonth ? '윤' : '';
  const calendar = date.calendar === 'lunar' ? '음력' : '양력';
  return `${calendar} ${String(date.year)}년 ${leap}${String(date.month)}월`;
}

/** 양력 그달의 마지막 날 (UTC 달력으로 계산해 기기 시간대와 무관) */
function solarMonthLength(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** 음력 그달이 큰달(30일)인지: 30일을 양력으로 바꿀 수 있으면 큰달 */
function isLunarLongMonth(date: BirthDateInput): boolean {
  if (date.calendar !== 'lunar') return false;
  return lunarToSolar({ ...date, day: LUNAR_LONG_MONTH_DAYS }).ok;
}

/** 그달에 없는 날의 설명 */
function dayOutOfRangeMessage(date: BirthDateInput): string {
  if (date.calendar === 'solar') {
    const days = solarMonthLength(date.year, date.month);
    return `${monthLabel(date)}은 ${String(days)}일까지 있습니다.`;
  }
  const long = isLunarLongMonth(date);
  const days = long ? LUNAR_LONG_MONTH_DAYS : LUNAR_LONG_MONTH_DAYS - 1;
  return `${monthLabel(date)}은 ${long ? '큰달' : '작은달'}이라 ${String(days)}일까지 있습니다.`;
}

/** 그해에 없는 윤달의 설명 */
function leapMonthMessage(date: BirthDateInput): string {
  const year = `음력 ${String(date.year)}년`;
  const leapMonth = leapMonthOf(date.year);
  if (leapMonth === undefined) return `${year}에는 윤달이 없습니다. 윤달 표시를 끄세요.`;
  return `${year}의 윤달은 윤${String(leapMonth)}월입니다. 윤${String(date.month)}월은 없습니다.`;
}

/** 존재하지 않는 날짜의 설명 */
function invalidDateMessage(error: InvalidDateError): string {
  switch (error.reason) {
    case 'month-out-of-range':
      return '월은 1월부터 12월까지입니다.';
    case 'day-out-of-range':
      return dayOutOfRangeMessage(error.input);
    case 'leap-month-not-found':
      return leapMonthMessage(error.input);
  }
}

/**
 * 엔진이 돌려준 날짜·시각 오류를 사용자에게 보여 줄 문장으로 (FR-IN-06).
 * 왜 안 되는지와 무엇을 고치면 되는지를 함께 쓴다.
 */
export function birthDateErrorMessage(error: EngineError): string {
  switch (error.code) {
    case 'OUT_OF_RANGE':
      return (
        `${formatKoreanDate(error.supportedFrom)}부터 ${formatKoreanDate(error.supportedTo)}까지 ` +
        '태어난 경우만 계산할 수 있습니다. 첫날은 한국 표준시가 처음 시행된 날입니다.'
      );
    case 'INVALID_DATE':
      return invalidDateMessage(error);
    case 'NONEXISTENT_TIME':
      return '시는 0~23, 분은 0~59 사이로 입력하세요.';
  }
}
