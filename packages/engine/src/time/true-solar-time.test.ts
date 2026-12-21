import { describe, expect, it } from 'vitest';

import type { LocalDateTime } from '../types/calendar';
import { resolveLocalTime } from './timezone';
import {
  longitudeOffsetMilliseconds,
  sajuClockOf,
  standardOffsetMilliseconds,
} from './true-solar-time';

const MINUTE_MS = 60_000;

/** 현지 시계 시각 → UTC 순간 (기본 해석) */
function instantOf(local: LocalDateTime): { epochMilliseconds: number } {
  const result = resolveLocalTime(local);
  if (!result.ok) throw new Error(result.error.code);
  return result.value.instant;
}

describe('지방평균태양시 (D9)', () => {
  it('경도 × 4분: 135° = 9시간, 127.5° = 8시간 30분, 126.98° = 8시간 27분 55.2초', () => {
    expect(longitudeOffsetMilliseconds(135)).toBe(9 * 60 * MINUTE_MS);
    expect(longitudeOffsetMilliseconds(127.5)).toBe(510 * MINUTE_MS);
    expect(longitudeOffsetMilliseconds(126.98)).toBe(30_475_200);
  });

  it('경도 소수 넷째 자리까지 밀리초로 반영한다 (126.9784° → 30,474,816ms)', () => {
    expect(longitudeOffsetMilliseconds(126.9784)).toBe(30_474_816);
  });

  it('잘못된 경도는 RangeError', () => {
    expect(() => longitudeOffsetMilliseconds(Number.NaN)).toThrow(RangeError);
    expect(() => longitudeOffsetMilliseconds(181)).toThrow(RangeError);
  });
});

describe('UTC+9 시기: 보정 = (경도 − 135°) × 4분', () => {
  it.each([
    ['서울 126.9784', 126.9784],
    ['부산 129.0756', 129.0756],
    ['울릉 130.9057', 130.9057],
    ['백령 124.7155', 124.7155],
    ['135° 그대로', 135],
  ])('%s', (_label, longitude) => {
    const instant = instantOf({ year: 2000, month: 6, day: 15, hour: 12, minute: 0 });
    const clock = sajuClockOf(instant, longitude, 'longitude');
    expect(clock.correctionMilliseconds).toBe(Math.round((longitude - 135) * 4 * MINUTE_MS));
    expect(clock.clockMilliseconds - Date.parse('2000-06-15T12:00Z')).toBe(
      clock.correctionMilliseconds,
    );
  });

  it('서울 2000-06-15 12:00 → 진태양시 11:27 (−32.0864분)', () => {
    const instant = instantOf({ year: 2000, month: 6, day: 15, hour: 12, minute: 0 });
    expect(sajuClockOf(instant, 126.9784, 'longitude').local).toEqual({
      year: 2000,
      month: 6,
      day: 15,
      hour: 11,
      minute: 27,
    });
  });
});

describe('다른 표준시·서머타임 시기', () => {
  it('UTC+8:30 시기(1958-01-10): 보정 = (경도 − 127.5°) × 4분', () => {
    const instant = instantOf({ year: 1958, month: 1, day: 10, hour: 12, minute: 0 });
    const clock = sajuClockOf(instant, 126.9784, 'longitude');
    expect(clock.correctionMilliseconds).toBe(Math.round((126.9784 - 127.5) * 4 * MINUTE_MS));
  });

  it('서머타임(1988-07-01 12:00): 표준시 기준 보정은 (경도 − 135°) × 4분, 시계로는 1시간 더 이르다', () => {
    const local = { year: 1988, month: 7, day: 1, hour: 12, minute: 0 };
    const instant = instantOf(local);
    expect(standardOffsetMilliseconds(instant)).toBe(9 * 60 * MINUTE_MS);
    const clock = sajuClockOf(instant, 126.9784, 'longitude');
    expect(clock.correctionMilliseconds).toBe(Math.round((126.9784 - 135) * 4 * MINUTE_MS));
    expect(clock.local).toMatchObject({ hour: 10, minute: 27 });
  });

  it('1908년 이전 지방시(LMT) 시기에도 경도 × 4분을 쓴다', () => {
    const instant = instantOf({ year: 1900, month: 1, day: 1, hour: 12, minute: 0 });
    const clock = sajuClockOf(instant, 126.9784, 'longitude');
    expect(clock.offsetMilliseconds).toBe(30_474_816);
  });
});

describe('진태양시 끔: 당시 표준시', () => {
  it('보정 0, 서머타임 기간에는 시계에서 1시간 뺀 표준시', () => {
    const instant = instantOf({ year: 1988, month: 7, day: 1, hour: 12, minute: 0 });
    const clock = sajuClockOf(instant, 126.9784, 'off');
    expect(clock.correctionMilliseconds).toBe(0);
    expect(clock.local).toMatchObject({ day: 1, hour: 11, minute: 0 });
  });

  it('보통 시기에는 입력한 시계 시각 그대로', () => {
    const local = { year: 2000, month: 1, day: 1, hour: 0, minute: 30 };
    expect(sajuClockOf(instantOf(local), 126.9784, 'off').local).toEqual(local);
  });

  it('날짜를 넘는 보정: 2000-01-01 00:10 서울 진태양시는 전날 23:37(초 버림)', () => {
    const instant = instantOf({ year: 2000, month: 1, day: 1, hour: 0, minute: 10 });
    expect(sajuClockOf(instant, 126.9784, 'longitude').local).toEqual({
      year: 1999,
      month: 12,
      day: 31,
      hour: 23,
      minute: 37,
    });
  });
});
