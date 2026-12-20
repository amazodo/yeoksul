/** 달력 날짜 (양력이면 그레고리력). 월·일은 1부터 센다 */
export interface CalendarDate {
  readonly year: number;
  readonly month: number;
  readonly day: number;
}

/** 음력 날짜. 윤달이면 isLeapMonth가 true */
export interface LunarDate extends CalendarDate {
  readonly isLeapMonth: boolean;
}

/** 시계 시각: 시 0~23, 분 0~59 */
export interface ClockTime {
  readonly hour: number;
  readonly minute: number;
}

/**
 * 현지 시계 시각: 그 시절 그 장소의 벽시계가 가리킨 날짜·시각.
 * 당시 표준시(UTC+8:30·UTC+9)와 서머타임이 섞여 있는 값이며, 엔진은 이를 UTC 순간으로 바꿔 계산한다 (D7).
 */
export interface LocalDateTime extends CalendarDate, ClockTime {}

/**
 * UTC 순간 (D7): 1970-01-01T00:00Z부터 지난 밀리초.
 * 엔진 내부의 시각 비교(절입 판정 등)는 모두 이 값으로 한다 (D8).
 * 진태양시 보정(경도 × 4분)에서 분 단위 소수가 생기므로 밀리초로 둔다.
 */
export interface UtcInstant {
  readonly epochMilliseconds: number;
}
