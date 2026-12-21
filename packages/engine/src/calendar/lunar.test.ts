import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import type { CalendarDate, LunarDate } from '../types/calendar';
import { leapMonthOf, LUNAR_TABLE_RANGE, lunarToSolar, solarToLunar, toSolarDate } from './lunar';
import type { EngineResult } from '../types/errors';

const LUNAR_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/kasi-lunar',
);

/** KASI 원본 한 줄 */
interface KasiDay {
  solar: CalendarDate;
  lunar: LunarDate;
}

/** KASI 음양력 원본 52,231일을 읽는다 */
function readKasiDays(): KasiDay[] {
  return readdirSync(LUNAR_DIR)
    .filter((name) => /^days\.\d{4}\.csv$/.test(name))
    .sort()
    .flatMap((name) => {
      const [, ...lines] = readFileSync(join(LUNAR_DIR, name), 'utf8').trim().split('\n');
      return lines.map((line) => {
        const [solarDate = '', year, month, day, leap] = line.split(',');
        const [solarYear = 0, solarMonth = 0, solarDay = 0] = solarDate.split('-').map(Number);
        return {
          solar: { year: solarYear, month: solarMonth, day: solarDay },
          lunar: {
            year: Number(year),
            month: Number(month),
            day: Number(day),
            isLeapMonth: leap === 'true',
          },
        };
      });
    });
}

/** 변환 결과의 오류 코드·이유 (성공이면 'ok') */
function outcome(result: EngineResult<unknown>): string {
  if (result.ok) return 'ok';
  return result.error.code === 'INVALID_DATE'
    ? `${result.error.code}:${result.error.reason}`
    : result.error.code;
}

const kasiDays = readKasiDays();

describe('골든 테스트 — KASI 음양력 (data/reference/kasi-lunar, NFR-ACC-02)', () => {
  it('52,231일 모두 양력 → 음력이 KASI와 같다', () => {
    expect(kasiDays).toHaveLength(52_231);
    const mismatched = kasiDays.filter(({ solar, lunar }) => {
      const result = solarToLunar(solar);
      return !result.ok || JSON.stringify(result.value) !== JSON.stringify(lunar);
    });
    expect(mismatched).toEqual([]);
  });

  it('52,231일 모두 음력 → 양력이 KASI와 같다', () => {
    const mismatched = kasiDays.filter(({ solar, lunar }) => {
      const result = lunarToSolar(lunar);
      return !result.ok || JSON.stringify(result.value) !== JSON.stringify(solar);
    });
    expect(mismatched).toEqual([]);
  });
});

describe('범위 (KASI 자료 1908-01-01 ~ 2050-12-31)', () => {
  it('변환 범위는 KASI 자료 범위와 같다', () => {
    expect(LUNAR_TABLE_RANGE).toEqual({
      first: { year: 1908, month: 1, day: 1 },
      last: { year: 2050, month: 12, day: 31 },
    });
  });

  it('양력: 1907-12-31과 2051-01-01은 범위 밖', () => {
    expect(outcome(solarToLunar({ year: 1907, month: 12, day: 31 }))).toBe('OUT_OF_RANGE');
    expect(outcome(solarToLunar({ year: 2051, month: 1, day: 1 }))).toBe('OUT_OF_RANGE');
  });

  it('음력: 표 양 끝 달에서 자료 범위 밖으로 나가는 날은 범위 밖, 안쪽은 변환된다', () => {
    expect(lunarToSolar({ year: 1907, month: 11, day: 28, isLeapMonth: false })).toEqual({
      ok: true,
      value: { year: 1908, month: 1, day: 1 },
    });
    expect(outcome(lunarToSolar({ year: 1907, month: 11, day: 27, isLeapMonth: false }))).toBe(
      'OUT_OF_RANGE',
    );
    expect(lunarToSolar({ year: 2050, month: 11, day: 18, isLeapMonth: false })).toEqual({
      ok: true,
      value: { year: 2050, month: 12, day: 31 },
    });
    expect(outcome(lunarToSolar({ year: 2050, month: 11, day: 19, isLeapMonth: false }))).toBe(
      'OUT_OF_RANGE',
    );
    expect(outcome(lunarToSolar({ year: 1906, month: 1, day: 1, isLeapMonth: false }))).toBe(
      'OUT_OF_RANGE',
    );
    expect(outcome(lunarToSolar({ year: 2050, month: 12, day: 1, isLeapMonth: false }))).toBe(
      'OUT_OF_RANGE',
    );
  });

  it('표 양 끝 해의 윤달: 윤달을 알 수 없는 1907년은 범위 밖, 윤3월이 표에 있는 2050년의 윤2월은 없는 날짜', () => {
    expect(outcome(lunarToSolar({ year: 1907, month: 4, day: 1, isLeapMonth: true }))).toBe(
      'OUT_OF_RANGE',
    );
    expect(outcome(lunarToSolar({ year: 2050, month: 2, day: 1, isLeapMonth: true }))).toBe(
      'INVALID_DATE:leap-month-not-found',
    );
    expect(outcome(lunarToSolar({ year: 2050, month: 3, day: 1, isLeapMonth: true }))).toBe('ok');
  });

  it('범위 밖 오류에는 입력과 양력 지원 범위를 담는다', () => {
    const result = lunarToSolar({ year: 1906, month: 1, day: 1, isLeapMonth: false });
    expect(result).toEqual({
      ok: false,
      error: {
        code: 'OUT_OF_RANGE',
        input: { calendar: 'lunar', year: 1906, month: 1, day: 1, isLeapMonth: false },
        supportedFrom: LUNAR_TABLE_RANGE.first,
        supportedTo: LUNAR_TABLE_RANGE.last,
      },
    });
  });
});

describe('존재하지 않는 날짜 (FR-IN-06)', () => {
  it('양력: 평년 2월 29일, 13월은 없는 날짜', () => {
    expect(outcome(solarToLunar({ year: 2023, month: 2, day: 29 }))).toBe(
      'INVALID_DATE:day-out-of-range',
    );
    expect(outcome(solarToLunar({ year: 2024, month: 2, day: 29 }))).toBe('ok');
    expect(outcome(solarToLunar({ year: 2024, month: 13, day: 1 }))).toBe(
      'INVALID_DATE:month-out-of-range',
    );
  });

  it('음력: 13월, 윤달이 없는 해의 윤달, 29일인 달의 30일은 없는 날짜', () => {
    expect(outcome(lunarToSolar({ year: 2024, month: 13, day: 1, isLeapMonth: false }))).toBe(
      'INVALID_DATE:month-out-of-range',
    );
    expect(outcome(lunarToSolar({ year: 2021, month: 4, day: 1, isLeapMonth: true }))).toBe(
      'INVALID_DATE:leap-month-not-found',
    );
    expect(outcome(lunarToSolar({ year: 2020, month: 4, day: 1, isLeapMonth: true }))).toBe('ok');
    const shortMonth = kasiDays.find(
      ({ lunar }, index) => lunar.day === 29 && kasiDays[index + 1]?.lunar.day === 1,
    );
    expect(shortMonth).toBeDefined();
    const { year, month, isLeapMonth } = shortMonth?.lunar ?? {
      year: 0,
      month: 0,
      isLeapMonth: false,
    };
    expect(outcome(lunarToSolar({ year, month, day: 30, isLeapMonth }))).toBe(
      'INVALID_DATE:day-out-of-range',
    );
  });
});

describe('윤달 번호와 입력 변환', () => {
  it('윤달: 2017년 5월, 2020년 4월, 2023년 2월, 2050년 3월, 2021년은 없음', () => {
    expect([2017, 2020, 2023, 2050, 2021].map(leapMonthOf)).toEqual([5, 4, 2, 3, undefined]);
    const leapYears = new Set(
      kasiDays.filter(({ lunar }) => lunar.isLeapMonth).map(({ lunar }) => lunar.year),
    );
    expect(leapYears.size).toBe(53);
  });

  it('생년월일 입력: 양력은 확인만, 음력은 양력으로 바꾼다', () => {
    expect(toSolarDate({ calendar: 'solar', year: 2000, month: 1, day: 1 })).toEqual({
      ok: true,
      value: { year: 2000, month: 1, day: 1 },
    });
    expect(
      toSolarDate({ calendar: 'lunar', year: 1999, month: 11, day: 25, isLeapMonth: false }),
    ).toEqual({ ok: true, value: { year: 2000, month: 1, day: 1 } });
    expect(outcome(toSolarDate({ calendar: 'solar', year: 2023, month: 2, day: 30 }))).toBe(
      'INVALID_DATE:day-out-of-range',
    );
  });
});
