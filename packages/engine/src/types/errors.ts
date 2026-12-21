import type { CalendarDate, LocalDateTime } from './calendar';
import type { BirthDateInput } from './input';

/**
 * 입력 때문에 계산할 수 없는 경우의 오류 코드.
 * 엔진은 이 오류를 예외가 아니라 결과 값으로 돌려주고, 화면은 이유를 설명한다 (FR-IN-06).
 * 프로그래밍 오류(테이블 누락 등)는 예외로 던진다.
 */
export const ENGINE_ERROR_CODES = ['OUT_OF_RANGE', 'INVALID_DATE', 'NONEXISTENT_TIME'] as const;

/**
 * 존재하지 않는 날짜의 이유
 * month-out-of-range: 월이 1~12 밖 / day-out-of-range: 그달에 없는 날 /
 * leap-month-not-found: 그해에 해당 윤달이 없음 (예: 윤달이 없는 해의 윤달)
 */
export const INVALID_DATE_REASONS = [
  'month-out-of-range',
  'day-out-of-range',
  'leap-month-not-found',
] as const;

/**
 * 존재하지 않는 시각의 이유. clock-out-of-range: 시 0~23·분 0~59 밖.
 * 표준시 변경·서머타임 시작으로 시계가 건너뛴 시각은 오류가 아니라 경계 정보로 다룬다 (T1.6).
 */
export const NONEXISTENT_TIME_REASONS = ['clock-out-of-range'] as const;

export type EngineErrorCode = (typeof ENGINE_ERROR_CODES)[number];
export type InvalidDateReason = (typeof INVALID_DATE_REASONS)[number];
export type NonexistentTimeReason = (typeof NONEXISTENT_TIME_REASONS)[number];

/**
 * 지원 범위 밖 (Q2): 날짜가 지원 범위를 벗어남.
 * 음력 연도가 변환 표 밖이면 양력으로 바꿀 수 없으므로 입력을 그대로 담고, 지원 범위는 양력으로 적는다 (T1.5).
 */
export interface OutOfRangeError {
  readonly code: 'OUT_OF_RANGE';
  readonly input: BirthDateInput;
  /** 지원 범위 첫날 (양력) */
  readonly supportedFrom: CalendarDate;
  /** 지원 범위 마지막 날 (양력) */
  readonly supportedTo: CalendarDate;
}

/** 존재하지 않는 날짜 (FR-IN-06) */
export interface InvalidDateError {
  readonly code: 'INVALID_DATE';
  readonly reason: InvalidDateReason;
  readonly input: BirthDateInput;
}

/** 존재하지 않는 시각 */
export interface NonexistentTimeError {
  readonly code: 'NONEXISTENT_TIME';
  readonly reason: NonexistentTimeReason;
  readonly local: LocalDateTime;
}

/** 엔진 입력 오류 */
export type EngineError = OutOfRangeError | InvalidDateError | NonexistentTimeError;

/** 엔진 함수의 결과: 값, 또는 입력 때문에 계산할 수 없을 때의 오류 (FR-IN-06) */
export type EngineResult<T> =
  { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: EngineError };
