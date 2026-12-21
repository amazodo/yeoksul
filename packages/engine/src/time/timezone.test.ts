import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import type { LocalDateTime } from '../types/calendar';
import type { EngineResult } from '../types/errors';
import { resolveLocalTime, utcOffsetAt, type LocalTimeResolution } from './timezone';

const CSV_PATH = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/timezone-transitions/transitions.csv',
);
const MINUTE_MS = 60_000;

/** 원본 전이 한 줄 */
interface Transition {
  utcMs: number;
  offsetBefore: number;
  offsetAfter: number;
  isDst: boolean;
}

/** 기준 데이터 28건을 읽는다 */
function readTransitions(): Transition[] {
  const [, ...lines] = readFileSync(CSV_PATH, 'utf8').trim().split(/\r?\n/);
  return lines.map((line) => {
    const [instant = '', before, after, isDst] = line.split(',');
    return {
      utcMs: Date.parse(instant),
      offsetBefore: Number(before),
      offsetAfter: Number(after),
      isDst: isDst === 'true',
    };
  });
}

/** 현지 시계 밀리초 → 입력 형식 */
function localOf(localMs: number): LocalDateTime {
  const date = new Date(localMs);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    hour: date.getUTCHours(),
    minute: date.getUTCMinutes(),
  };
}

/** 성공 결과만 꺼낸다 */
function value(result: EngineResult<LocalTimeResolution>): LocalTimeResolution {
  if (!result.ok) throw new Error(`오류: ${result.error.code}`);
  return result.value;
}

/** 기본 해석과 대안을 '오프셋@UTC' 문자열로 */
function summary(local: LocalDateTime): string[] {
  const resolved = value(resolveLocalTime(local));
  const text = (offset: number, ms: number): string =>
    `${String(offset)}@${new Date(ms).toISOString()}`;
  return [
    text(resolved.offsetSeconds, resolved.instant.epochMilliseconds),
    ...resolved.alternatives.map(
      (alt) => `${alt.reason}:${text(alt.offsetSeconds, alt.instant.epochMilliseconds)}`,
    ),
  ];
}

/** 현지 시각의 모든 해석 (기본 + 대안) 중 주어진 순간·오프셋이 있는지 */
function hasInterpretation(local: LocalDateTime, utcMs: number, offset: number): boolean {
  const resolved = value(resolveLocalTime(local));
  return [resolved, ...resolved.alternatives].some(
    (entry) => entry.instant.epochMilliseconds === utcMs && entry.offsetSeconds === offset,
  );
}

const TRANSITIONS = readTransitions();

describe('전이 표 (기준 데이터 28건)', () => {
  it('28건을 모두 읽는다', () => {
    expect(TRANSITIONS).toHaveLength(28);
  });

  it.each(TRANSITIONS.map((entry) => [new Date(entry.utcMs).toISOString(), entry] as const))(
    '%s 직전·직후 오프셋',
    (_label, entry) => {
      expect(utcOffsetAt({ epochMilliseconds: entry.utcMs - 1 }).offsetSeconds).toBe(
        entry.offsetBefore,
      );
      expect(utcOffsetAt({ epochMilliseconds: entry.utcMs })).toEqual({
        offsetSeconds: entry.offsetAfter,
        isDst: entry.isDst,
      });
      // 직전: 전이 전 시계로 1분 전, 직후: 전이 후 시계로 다음 정각 분 + 1분
      const beforeLocal = entry.utcMs + entry.offsetBefore * 1000 - MINUTE_MS;
      const beforeMs = Math.floor(beforeLocal / MINUTE_MS) * MINUTE_MS;
      const afterLocal = entry.utcMs + entry.offsetAfter * 1000;
      const afterMs = (Math.ceil(afterLocal / MINUTE_MS) + 1) * MINUTE_MS;
      expect(
        hasInterpretation(
          localOf(beforeMs),
          beforeMs - entry.offsetBefore * 1000,
          entry.offsetBefore,
        ),
      ).toBe(true);
      expect(
        hasInterpretation(localOf(afterMs), afterMs - entry.offsetAfter * 1000, entry.offsetAfter),
      ).toBe(true);
    },
  );
});

describe('건너뛴 시각·두 번 있는 시각', () => {
  it('1908-04-01 00:01: 지방시 → UTC+8:30 전환으로 건너뜀, 기본은 전환 전', () => {
    expect(summary({ year: 1908, month: 4, day: 1, hour: 0, minute: 1 })).toEqual([
      '30472@1908-03-31T15:33:08.000Z',
      'skipped:30600@1908-03-31T15:31:00.000Z',
    ]);
  });

  it('1954-03-20 23:45: UTC+9 → UTC+8:30 전환으로 두 번 있음, 기본은 앞의 순간', () => {
    expect(summary({ year: 1954, month: 3, day: 20, hour: 23, minute: 45 })).toEqual([
      '32400@1954-03-20T14:45:00.000Z',
      'repeated:30600@1954-03-20T15:15:00.000Z',
    ]);
  });

  it('1961-08-10 00:15: UTC+8:30 → UTC+9 전환으로 건너뜀', () => {
    expect(summary({ year: 1961, month: 8, day: 10, hour: 0, minute: 15 })).toEqual([
      '30600@1961-08-09T15:45:00.000Z',
      'skipped:32400@1961-08-09T15:15:00.000Z',
    ]);
  });

  it('1987-05-10 02:30: 서머타임 시작으로 건너뜀', () => {
    expect(summary({ year: 1987, month: 5, day: 10, hour: 2, minute: 30 })).toEqual([
      '32400@1987-05-09T17:30:00.000Z',
      'skipped:36000@1987-05-09T16:30:00.000Z',
    ]);
  });

  it('1987-10-11 02:30: 서머타임 종료로 두 번 있음', () => {
    expect(summary({ year: 1987, month: 10, day: 11, hour: 2, minute: 30 })).toEqual([
      '36000@1987-10-10T16:30:00.000Z',
      'repeated:32400@1987-10-10T17:30:00.000Z',
    ]);
  });

  it('경계 분: 1987-05-10 01:59·03:00은 하나, 1987-10-11 01:59는 하나·02:00은 둘', () => {
    expect(summary({ year: 1987, month: 5, day: 10, hour: 1, minute: 59 })).toHaveLength(1);
    expect(summary({ year: 1987, month: 5, day: 10, hour: 3, minute: 0 })).toHaveLength(1);
    expect(summary({ year: 1987, month: 5, day: 10, hour: 2, minute: 0 })).toHaveLength(2);
    expect(summary({ year: 1987, month: 10, day: 11, hour: 1, minute: 59 })).toHaveLength(1);
    expect(summary({ year: 1987, month: 10, day: 11, hour: 2, minute: 0 })).toHaveLength(2);
    expect(summary({ year: 1987, month: 10, day: 11, hour: 3, minute: 0 })).toHaveLength(1);
  });
});

describe('보통 시각과 출처 불일치 기간', () => {
  it('2000-01-01 00:00: UTC+9, 대안 없음, 근거 tzdata·Wikipedia', () => {
    const resolved = value(resolveLocalTime({ year: 2000, month: 1, day: 1, hour: 0, minute: 0 }));
    expect(resolved).toMatchObject({ offsetSeconds: 32400, isDst: false, alternatives: [] });
    expect(resolved.instant.epochMilliseconds).toBe(Date.parse('1999-12-31T15:00Z'));
    expect(resolved.sources).toEqual(['DV-D24', 'DV-D07']);
  });

  it('1955-07-01 12:00: UTC+8:30 서머타임(+9:30)', () => {
    expect(summary({ year: 1955, month: 7, day: 1, hour: 12, minute: 0 })).toEqual([
      '34200@1955-07-01T02:30:00.000Z',
    ]);
  });

  it('1950-07-01: tzdata와 국가기록원 모두 서머타임 → 대안 없음', () => {
    expect(summary({ year: 1950, month: 7, day: 1, hour: 12, minute: 0 })).toHaveLength(1);
  });

  it('1952-07-01: tzdata는 서머타임 없음, 국가기록원 기준 대안 +1시간', () => {
    const resolved = value(resolveLocalTime({ year: 1952, month: 7, day: 1, hour: 12, minute: 0 }));
    expect(summary({ year: 1952, month: 7, day: 1, hour: 12, minute: 0 })).toEqual([
      '32400@1952-07-01T03:00:00.000Z',
      'uncertain-dst:36000@1952-07-01T02:00:00.000Z',
    ]);
    expect(resolved.alternatives[0]?.isDst).toBe(true);
    expect(resolved.sources).toContain('DV-D08');
  });

  it('1948-09-12: tzdata는 서머타임, 대안은 −1시간 표준시', () => {
    expect(summary({ year: 1948, month: 9, day: 12, hour: 12, minute: 0 })).toEqual([
      '36000@1948-09-12T02:00:00.000Z',
      'uncertain-dst:32400@1948-09-12T03:00:00.000Z',
    ]);
  });

  it('기간 경계: 1945-04-30·1961-08-10은 대안 없음, 1945-05-01·1961-08-09는 있음', () => {
    const count = (month: number, day: number, year: number): number =>
      summary({ year, month, day, hour: 12, minute: 0 }).length;
    expect(count(4, 30, 1945)).toBe(1);
    expect(count(5, 1, 1945)).toBe(2);
    expect(count(8, 9, 1961)).toBe(2);
    expect(count(8, 10, 1961)).toBe(1);
  });
});

describe('입력 오류', () => {
  it('24시·60분은 NONEXISTENT_TIME(clock-out-of-range)', () => {
    for (const local of [
      { year: 2000, month: 1, day: 1, hour: 24, minute: 0 },
      { year: 2000, month: 1, day: 1, hour: 23, minute: 60 },
      { year: 2000, month: 1, day: 1, hour: -1, minute: 0 },
      { year: 2000, month: 1, day: 1, hour: 1.5, minute: 0 },
    ]) {
      const result = resolveLocalTime(local);
      expect(result.ok ? undefined : result.error).toEqual({
        code: 'NONEXISTENT_TIME',
        reason: 'clock-out-of-range',
        local,
      });
    }
  });

  it('2023-02-29는 INVALID_DATE', () => {
    const result = resolveLocalTime({ year: 2023, month: 2, day: 29, hour: 12, minute: 0 });
    expect(result.ok ? undefined : result.error).toEqual({
      code: 'INVALID_DATE',
      reason: 'day-out-of-range',
      input: { calendar: 'solar', year: 2023, month: 2, day: 29 },
    });
  });
});
