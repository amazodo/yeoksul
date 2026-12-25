/**
 * 대운 사례 대조 (T4.5): T4.2 데이터셋(data/reference/daeun-cases)의 공개 구현 3곳·『三命通會』 사례를
 * 엔진 셈법(분 단위, 4,320분 = 1년, 현지 달력 더하기)으로 다시 계산해 견준다.
 * 셈법이 다른 출처(일·시진 차, 1일 = 121.7475일 연속 환산)는 차이를 기록으로 남긴다.
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { lunarToSolar } from '../calendar/lunar';
import { formatGanji } from '../ganji/sexagenary';
import type { Sex } from '../types/input';
import { daeunAt, daeunSpanOf, daeunStartAgeOf, type Daeun, type DaeunRounding } from './daeun';

const DATASET_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/daeun-cases',
);
const MINUTE_MS = 60_000;
const DAY_MINUTES = 1440;
const HOUR_SECONDS = 3600;

type Row = ReadonlyMap<string, string>;

/** 데이터셋 CSV (따옴표 없는 단순 CSV) */
function readCsv(name: string): Row[] {
  const [header = '', ...lines] = readFileSync(join(DATASET_DIR, name), 'utf8')
    .trim()
    .split(/\r?\n/);
  const columns = header.split(',');
  return lines.map((line) => {
    const cells = line.split(',');
    return new Map(columns.map((column, index) => [column, cells[index] ?? '']));
  });
}

/** 열 값 (없으면 빈 문자열) */
function cell(row: Row, column: string): string {
  return row.get(column) ?? '';
}

/** 출생 현지 시각과 고정 시차 → UTC 순간과 오프셋(초). 음력이면 양력으로 바꾼다 */
function birthOf(row: Row): { instant: { epochMilliseconds: number }; offsetSeconds: number } {
  const [date = '', time = ''] = cell(row, 'birth').split('T');
  let [year, month, day] = date.split('-').map(Number) as [number, number, number];
  if (cell(row, 'birthCalendar') === 'lunar') {
    const solar = lunarToSolar({ year, month, day, isLeapMonth: false });
    if (!solar.ok) throw new Error(`음력 변환 실패: ${cell(row, 'caseId')}`);
    ({ year, month, day } = solar.value);
  }
  const [hour, minute] = time.split(':').map(Number) as [number, number];
  const offsetSeconds = Number(cell(row, 'utcOffset').slice(0, 3)) * HOUR_SECONDS;
  const local = Date.UTC(year, month - 1, day, hour, minute);
  return { instant: { epochMilliseconds: local - offsetSeconds * 1000 }, offsetSeconds };
}

/** 출처 셈법에 맞춘 대운수 정수 방식 (버림 셈법만 floor) */
function roundingOf(row: Row): DaeunRounding {
  return cell(row, 'method') === 'floor-years' ? 'floor' : 'round';
}

/** 사례 한 줄의 엔진 대운 */
function engineOf(row: Row): Daeun {
  const { instant, offsetSeconds } = birthOf(row);
  return daeunAt(instant, cell(row, 'sex') as Sex, offsetSeconds, { rounding: roundingOf(row) });
}

/** 출생 현지 날짜 (YYYY-MM-DD) */
function localDate(instant: { epochMilliseconds: number }, offsetSeconds: number): string {
  return new Date(instant.epochMilliseconds + offsetSeconds * 1000).toISOString().slice(0, 10);
}

const cases = readCsv('cases.csv').map((row) => ({ row, daeun: engineOf(row) }));
const has = (row: Row, column: string) => cell(row, column) !== '';

/**
 * 셈법이 달라 엔진과 다른 값: 일·시진 차(lunar-javascript 기본)는 시진 단위(2시간 = 10일)로 끊어 세서
 * 엔진(분 단위)과 최대 10일 남짓 다르다. 대운수(정수)는 같다
 */
const DAY_SHICHEN_DIFFS = [
  { caseId: 'dv-d15-01', source: '8/0/20 1989-02-18', engine: '8/0/27 1989-02-25' },
  { caseId: 'dv-d15-02', source: '0/1/0 2020-02-06', engine: '0/0/29 2020-02-04' },
  { caseId: 'dv-d15-03', source: '0/1/0 2020-02-06', engine: '0/0/29 2020-02-04' },
  { caseId: 'dv-d15-04', source: '// 2030-12-19', engine: '8/9/2 2030-12-12' },
];

/** pysaju 교운 순간(1일 = 121.7475일 연속 환산)과 엔진(현지 달력 더하기)의 차이 (시간) */
const PYSAJU_HANDOVER_DIFF_HOURS = [{ caseId: 'dv-d17-01', hours: 19.5 }];

describe('대운 사례 대조 (T4.2 데이터셋 40행)', () => {
  it('순역과 대운 간지 셋이 모두 같다', () => {
    const directed = cases.filter(({ row }) => has(row, 'direction'));
    expect(directed.length).toBe(18);
    for (const { row, daeun } of directed) {
      expect(daeun.start.direction, cell(row, 'caseId')).toBe(cell(row, 'direction'));
    }
    for (const { row, daeun } of cases.filter((item) => has(item.row, 'luck1'))) {
      const expected = ['luck1', 'luck2', 'luck3'].map((column) => cell(row, column));
      const engine = daeun.pillars.slice(0, 3).map((pillar) => formatGanji(pillar.ganji));
      expect(engine, cell(row, 'caseId')).toEqual(expected);
    }
  });

  it('대운수: 버림 16·반올림 16·pysaju 2가 모두 같다', () => {
    const aged = cases.filter(({ row }) => has(row, 'startAge'));
    expect(aged.length).toBe(34);
    for (const { row, daeun } of aged) {
      expect(daeun.start.startAge, cell(row, 'caseId')).toBe(Number(cell(row, 'startAge')));
    }
  });

  it('절입까지 거리(일)가 1분 안에서 같다', () => {
    const measured = cases.filter(({ row }) => has(row, 'distanceDays'));
    expect(measured.length).toBe(16);
    for (const { row, daeun } of measured) {
      const diffMinutes =
        daeun.start.distanceMinutes - Number(cell(row, 'distanceDays')) * DAY_MINUTES;
      expect(Math.abs(diffMinutes), cell(row, 'caseId')).toBeLessThanOrEqual(1);
    }
  });

  it('분 셈법(lunar-javascript 방식 2)은 년·개월·일과 교운 날짜가 같다', () => {
    const minutes = cases.filter(({ row }) => cell(row, 'method') === 'minutes');
    expect(minutes.length).toBe(2);
    for (const { row, daeun } of minutes) {
      const { span, handover } = daeun.start;
      const { offsetSeconds } = birthOf(row);
      if (has(row, 'startYears')) {
        const expected = ['startYears', 'startMonths', 'startDays'].map((column) =>
          Number(cell(row, column)),
        );
        expect([span.years, span.months, span.days], cell(row, 'caseId')).toEqual(expected);
      }
      expect(localDate(handover, offsetSeconds), cell(row, 'caseId')).toBe(
        cell(row, 'handoverDate'),
      );
    }
  });

  it('일·시진 셈법(lunar-javascript 기본) 4행과의 차이는 기록과 같다', () => {
    const diffs = cases
      .filter(({ row }) => cell(row, 'method') === 'day-shichen')
      .map(({ row, daeun }) => {
        const { span, handover } = daeun.start;
        return {
          caseId: cell(row, 'caseId'),
          source: `${cell(row, 'startYears')}/${cell(row, 'startMonths')}/${cell(row, 'startDays')} ${cell(row, 'handoverDate')}`,
          engine: `${[span.years, span.months, span.days].join('/')} ${localDate(handover, birthOf(row).offsetSeconds)}`,
        };
      });
    expect(diffs).toEqual(DAY_SHICHEN_DIFFS);
  });

  it('pysaju 교운 순간과의 차이는 기록과 같다 (연속 환산 대 달력 더하기)', () => {
    const diffs = cases
      .filter(({ row }) => has(row, 'handoverUtc'))
      .map(({ row, daeun }) => {
        const source = Date.parse(cell(row, 'handoverUtc'));
        const hours = (daeun.start.handover.epochMilliseconds - source) / MINUTE_MS / 60;
        return { caseId: cell(row, 'caseId'), hours: Math.round(hours * 10) / 10 };
      });
    expect(diffs).toEqual(PYSAJU_HANDOVER_DIFF_HOURS);
  });
});

describe('거리 환산 사례 (conversions 6행)', () => {
  const rows = readCsv('conversions.csv');

  it('『三命通會』 五日三時는 1년 9개월', () => {
    const sanming = rows.find((row) => cell(row, 'caseId') === 'dv-d29-01');
    const span = daeunSpanOf(Number(cell(sanming ?? new Map(), 'distanceMinutes')));
    expect([span.years, span.months]).toEqual([1, 9]);
  });

  it('pysaju 환산 5행의 대운수(반올림·최소 1)가 같다', () => {
    const pysaju = rows.filter((row) => cell(row, 'method') === 'round-half-up-min1');
    expect(pysaju).toHaveLength(5);
    for (const row of pysaju) {
      const age = daeunStartAgeOf(Number(cell(row, 'distanceMinutes')), 'round');
      expect(age, cell(row, 'caseId')).toBe(Number(cell(row, 'startAge')));
    }
  });
});
