import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { getTableRows } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { fourPillarsOf, type PillarSettings } from '../pillars/four-pillars';
import type { Ganji } from '../ganji/sexagenary';
import type { UtcInstant } from '../types/calendar';
import { defaultSeun, SEUN_YEAR_RANGE, seunAt, seunOf, wolunAt, wolunOf } from './seun';

const KST_OFFSET_MS = 9 * 3_600_000;
const SEOUL_LONGITUDE = 126.978;
const SETTINGS: PillarSettings = { jasiRule: 'jeongJasi', trueSolarTime: 'off' };
const KASI_CSV = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/kasi-solar-terms/solar-terms.csv',
);

/** 'YYYY-MM-DDTHH:MM'(UTC+9)을 UTC 순간으로 */
function kst(local: string): UtcInstant {
  const [date = '', time = ''] = local.split('T');
  const [year = 0, month = 1, day = 1] = date.split('-').map(Number);
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  return { epochMilliseconds: Date.UTC(year, month - 1, day, hour, minute) - KST_OFFSET_MS };
}

/** 간지 두 글자 */
function text(ganji: Ganji): string {
  return `${ganji.stem}${ganji.branch}`;
}

/** 만세력 연주·월주 (4주 산출) */
function yearMonthAt(epochMilliseconds: number): string {
  const { pillars } = fourPillarsOf({ epochMilliseconds }, SEOUL_LONGITUDE, SETTINGS);
  return `${text(pillars.year)}/${text(pillars.month)}`;
}

describe('세운 (FR-LUCK-04)', () => {
  it('사주 연도의 간지: 1984 甲子, 2024 甲辰, 2026 丙午, 2027 丁未, 60년마다 같다', () => {
    expect([1984, 2024, 2026, 2027].map((year) => text(seunOf(year).ganji))).toEqual([
      '甲子',
      '甲辰',
      '丙午',
      '丁未',
    ]);
    expect(seunOf(1966).ganji).toEqual(seunOf(2026).ganji);
  });

  it('기간은 입춘부터 다음 입춘 전까지: 2026 丙午는 KASI 2026-02-04 05:02 ~ 2027-02-04 10:46', () => {
    const seun = seunOf(2026);
    expect(seun.start.term.korean).toBe('입춘');
    expect(seun.start.instant).toEqual(kst('2026-02-04T05:02'));
    expect(seun.end.instant).toEqual(kst('2027-02-04T10:46'));
  });

  it('입춘 순간부터 새 세운이고, 1밀리초 전은 전년 세운이다', () => {
    const ipchun = kst('2027-02-04T10:46').epochMilliseconds;
    expect(seunAt({ epochMilliseconds: ipchun }).year).toBe(2027);
    expect(seunAt({ epochMilliseconds: ipchun - 1 }).year).toBe(2026);
  });

  it('기본은 올해·내년이고, 올해는 입춘 기준: 2027-01-15면 丙午·丁未, 2027-02-10이면 丁未·戊申', () => {
    const names = (now: string) => defaultSeun(kst(now)).map((seun) => text(seun.ganji));
    expect(names('2027-01-15T12:00')).toEqual(['丙午', '丁未']);
    expect(names('2027-02-10T12:00')).toEqual(['丁未', '戊申']);
  });

  it('절입 시각 표 범위 밖이면 오류: 1899, 2150', () => {
    expect(SEUN_YEAR_RANGE).toEqual({ first: 1900, last: 2149 });
    expect(() => seunOf(1899)).toThrow(RangeError);
    expect(() => seunOf(2150)).toThrow(RangeError);
    expect(() => seunOf(2026.5)).toThrow(RangeError);
  });
});

describe('월운 (FR-LUCK-05)', () => {
  it('2026 丙午년: 寅월 庚寅(입춘)부터 丑월 辛丑(2027 소한)까지 12달', () => {
    const months = wolunOf(2026);
    expect(months.map((month) => text(month.ganji))).toEqual([
      '庚寅',
      '辛卯',
      '壬辰',
      '癸巳',
      '甲午',
      '乙未',
      '丙申',
      '丁酉',
      '戊戌',
      '己亥',
      '庚子',
      '辛丑',
    ]);
    expect(months.map((month) => month.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    const last = months.at(-1);
    expect([last?.branch, last?.start.term.korean, last?.start.year]).toEqual(['丑', '소한', 2027]);
    expect(last?.start.instant).toEqual(kst('2027-01-05T23:10'));
    expect(last?.end.instant).toEqual(seunOf(2027).start.instant);
  });

  it('달은 빈틈없이 이어진다: 앞 달의 끝이 다음 달의 시작이다', () => {
    const months = wolunOf(2026);
    months.slice(1).forEach((month, index) => {
      expect(month.start).toEqual(months[index]?.end);
    });
    expect(months[0]?.start).toEqual(seunOf(2026).start);
  });

  it('순간이 든 월운: 2027 입춘 순간은 丁未년 寅월 壬寅, 1밀리초 전은 丙午년 丑월 辛丑', () => {
    const ipchun = kst('2027-02-04T10:46').epochMilliseconds;
    const at = wolunAt({ epochMilliseconds: ipchun });
    const before = wolunAt({ epochMilliseconds: ipchun - 1 });
    expect([at.sajuYear, at.order, text(at.ganji)]).toEqual([2027, 1, '壬寅']);
    expect([before.sajuYear, before.order, text(before.ganji)]).toEqual([2026, 12, '辛丑']);
  });

  it('범위 밖 사주 연도면 오류', () => {
    expect(() => wolunOf(2150)).toThrow(RangeError);
    expect(() => wolunAt(kst('1900-01-10T00:00'))).toThrow(RangeError);
  });
});

describe('골든 테스트 — 만세력 연주·월주와 같다', () => {
  it('1900~2149년 3,000달: 시작 순간과 끝 1밀리초 전의 연주·월주가 세운·월운과 같다', () => {
    const mismatched: string[] = [];
    for (let year = SEUN_YEAR_RANGE.first; year <= SEUN_YEAR_RANGE.last; year += 1) {
      const seun = seunOf(year);
      for (const month of wolunOf(year)) {
        const expected = `${text(seun.ganji)}/${text(month.ganji)}`;
        const first = yearMonthAt(month.start.instant.epochMilliseconds);
        const last = yearMonthAt(month.end.instant.epochMilliseconds - 1);
        if (first !== expected || last !== expected)
          mismatched.push(`${String(year)}-${String(month.order)}`);
      }
    }
    expect(mismatched).toEqual([]);
  });

  it('KASI 12절 1,308개(1920~2028년)가 월운의 시작 순간·월지와 같다', () => {
    const jeolBranch = new Map(
      getTableRows('solar-terms')
        .filter((row) => row.kind === 'jeol')
        .map((row) => [row.korean, row.monthBranch]),
    );
    const starts = new Map(
      Array.from({ length: 2028 - 1919 + 1 }, (_, index) => wolunOf(1919 + index))
        .flat()
        .map((month) => [month.start.instant.epochMilliseconds, month.branch]),
    );
    const [, ...lines] = readFileSync(KASI_CSV, 'utf8').trim().split('\n');
    const jeolLines = lines.filter((line) => jeolBranch.has(line.split(',')[0] ?? ''));
    const mismatched = jeolLines.filter((line) => {
      const [name = '', , local = ''] = line.split(',');
      return starts.get(kst(local).epochMilliseconds) !== jeolBranch.get(name);
    });
    expect(jeolLines).toHaveLength(1308);
    expect(mismatched).toEqual([]);
  });
});
