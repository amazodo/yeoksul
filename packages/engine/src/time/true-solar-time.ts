import type { TrueSolarTimeMode } from '@yeoksul/knowledge';

import type { LocalDateTime, UtcInstant } from '../types/calendar';
import { utcOffsetAt } from './timezone';

/** 경도 1°당 시간 (밀리초): 360° = 24시간 → 4분 */
const MS_PER_DEGREE = 240_000;
const SECOND_MS = 1000;
/** 한국 서머타임은 늘 1시간 */
const DST_SAVING_MS = 3_600_000;
const MAX_LONGITUDE = 180;

/** 사주 계산에 쓰는 시계: 진태양시(지방평균태양시) 또는 당시 표준시 */
export interface SajuClock {
  readonly mode: TrueSolarTimeMode;
  /** 이 시계의 UTC 오프셋 (밀리초). 진태양시면 경도 × 4분 */
  readonly offsetMilliseconds: number;
  /** 당시 표준시 대비 보정 (밀리초). 표준시 모드면 0 */
  readonly correctionMilliseconds: number;
  /** 이 시계를 UTC처럼 센 밀리초 (시주·자시 경계 비교용) */
  readonly clockMilliseconds: number;
  /** 이 시계의 날짜·시·분 (초 이하 버림) */
  readonly local: LocalDateTime;
}

/** 동경(도) → 지방평균태양시의 UTC 오프셋 (밀리초, D9) */
export function longitudeOffsetMilliseconds(longitude: number): number {
  if (!Number.isFinite(longitude) || Math.abs(longitude) > MAX_LONGITUDE) {
    throw new RangeError(`경도가 올바르지 않습니다: ${String(longitude)}`);
  }
  return Math.round(longitude * MS_PER_DEGREE);
}

/** UTC 순간의 당시 표준시 오프셋 (밀리초, 서머타임 1시간 제외) */
export function standardOffsetMilliseconds(instant: UtcInstant): number {
  const { offsetSeconds, isDst } = utcOffsetAt(instant);
  return offsetSeconds * SECOND_MS - (isDst ? DST_SAVING_MS : 0);
}

/** 밀리초 → 날짜·시·분 (UTC로 센 값) */
function localOf(clockMilliseconds: number): LocalDateTime {
  const date = new Date(clockMilliseconds);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    hour: date.getUTCHours(),
    minute: date.getUTCMinutes(),
  };
}

/**
 * 출생 순간(UTC)을 사주 계산용 시계로 바꾼다 (FR-CAL-03).
 * longitude: 지방평균태양시 = UTC + 경도 × 4분 (균시차 없음). off: 당시 표준시 (서머타임 제외).
 * UTC+9 시기의 진태양시 보정은 '(경도 − 135°) × 4분', UTC+8:30 시기는 '(경도 − 127.5°) × 4분'과 같다.
 */
export function sajuClockOf(
  instant: UtcInstant,
  longitude: number,
  mode: TrueSolarTimeMode,
): SajuClock {
  const standard = standardOffsetMilliseconds(instant);
  const offsetMilliseconds =
    mode === 'longitude' ? longitudeOffsetMilliseconds(longitude) : standard;
  const clockMilliseconds = instant.epochMilliseconds + offsetMilliseconds;
  return {
    mode,
    offsetMilliseconds,
    correctionMilliseconds: offsetMilliseconds - standard,
    clockMilliseconds,
    local: localOf(clockMilliseconds),
  };
}
