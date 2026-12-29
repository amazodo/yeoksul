import {
  utcOffsetAt,
  type LocalDateTime,
  type TimeZoneTable,
  type UtcInstant,
} from '@yeoksul/engine';

import { viewedTimeZone } from './viewed-place';

const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;
const NOON_HOUR = 12;
const MS_PER_SECOND = 1000;
const CLOCK_DIGITS = 2;
/** 보정량을 보여 줄 소수 자릿수 */
const MINUTE_FRACTION_DIGITS = 2;

/** 두 자리 */
function pad(value: number): string {
  return String(value).padStart(CLOCK_DIGITS, '0');
}

/** 시계 시각 '14:30' */
export function formatClock(local: Pick<LocalDateTime, 'hour' | 'minute'>): string {
  return `${pad(local.hour)}:${pad(local.minute)}`;
}

/** 시를 말로: '오전 3시', '낮 12시', '밤 12시'(0시) */
export function spokenHour(hour: number): string {
  if (hour % HOURS_PER_DAY === 0) return '밤 12시';
  if (hour === NOON_HOUR) return '낮 12시';
  return hour < NOON_HOUR ? `오전 ${String(hour)}시` : `오후 ${String(hour - NOON_HOUR)}시`;
}

/** 시각을 말로 '오후 2시 30분' (정각이면 분을 뺀다) */
export function spokenClock({ hour, minute }: Pick<LocalDateTime, 'hour' | 'minute'>): string {
  return minute === 0 ? spokenHour(hour) : `${spokenHour(hour)} ${String(minute)}분`;
}

/** 날짜와 시각 '1990년 5월 15일 14:30' */
export function formatLocal(local: LocalDateTime): string {
  return `${String(local.year)}년 ${String(local.month)}월 ${String(local.day)}일 ${formatClock(local)}`;
}

/**
 * UTC 순간의 그때 출생지 시계 시각 (당시 표준시·서머타임 적용, 분 아래 버림).
 * 절입·경계 시각을 사용자가 아는 시계로 보여 줄 때 쓴다. zone 생략: 보고 있는 출생지 (입력 전에는 국내)
 */
export function localClockOf(
  instant: UtcInstant,
  zone: TimeZoneTable = viewedTimeZone(),
): LocalDateTime {
  const { offsetSeconds } = utcOffsetAt(instant, zone);
  const shifted = new Date(instant.epochMilliseconds + offsetSeconds * MS_PER_SECOND);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
  };
}

/** 시간 차이를 '5시간 27분'처럼 (1분 미만은 '1분 미만') */
export function formatDuration(minutes: number): string {
  const rounded = Math.round(Math.abs(minutes));
  if (rounded < 1) return '1분 미만';
  const hours = Math.floor(rounded / MINUTES_PER_HOUR);
  const rest = rounded % MINUTES_PER_HOUR;
  if (hours === 0) return `${String(rest)}분`;
  return rest === 0 ? `${String(hours)}시간` : `${String(hours)}시간 ${String(rest)}분`;
}

/** 보정량을 '−32.07분'·'+60.00분'처럼 부호와 함께 */
export function formatSignedMinutes(minutes: number): string {
  const sign = minutes < 0 ? '−' : '+';
  return `${sign}${Math.abs(minutes).toFixed(MINUTE_FRACTION_DIGITS)}분`;
}
