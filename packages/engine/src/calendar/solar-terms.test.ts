import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { getTableRows } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { SOLAR_TERM_TABLE } from '../generated/solar-term-table';
import {
  jeolOnOrBefore,
  nextJeolAfter,
  sajuYearOf,
  SOLAR_TERM_BOUNDARY_MARGIN_MINUTES,
  solarTermOf,
  solarTermsOfYear,
} from './solar-terms';

const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;
const KST_OFFSET_MS = 9 * 3_600_000;
const KASI_CSV = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/kasi-solar-terms/solar-terms.csv',
);
const YEARS = SOLAR_TERM_TABLE.lastYear - SOLAR_TERM_TABLE.firstYear + 1;

/** 'YYYY-MM-DDTHH:MM'(24:00 포함, UTC+9)을 UTC 밀리초로 */
function kasiMs(local: string): number {
  const [date = '', time = ''] = local.split('T');
  const [year = 0, month = 1, day = 1] = date.split('-').map(Number);
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  return Date.UTC(year, month - 1, day, hour, minute) - KST_OFFSET_MS;
}

const allTerms = Array.from({ length: YEARS }, (_, index) =>
  solarTermsOfYear(SOLAR_TERM_TABLE.firstYear + index),
).flat();

describe('절입 시각 표 — 구조', () => {
  it('1900~2150년 6,024개가 시간 순서이고, 절기 사이 간격이 14~17일이다', () => {
    expect(allTerms).toHaveLength(YEARS * 24);
    const gaps = allTerms
      .slice(1)
      .map(
        (term, index) =>
          (term.instant.epochMilliseconds - (allTerms[index]?.instant.epochMilliseconds ?? 0)) /
          DAY_MS,
      );
    expect(gaps.filter((days) => days < 14 || days > 17)).toEqual([]);
  });

  it('해마다 소한(1월)부터 동지(12월)까지 24절기 순서다', () => {
    const names = solarTermsOfYear(2024).map((moment) => moment.term.korean);
    expect(names[0]).toBe('소한');
    expect(names[2]).toBe('입춘');
    expect(names.at(-1)).toBe('동지');
    expect(new Set(names).size).toBe(24);
  });

  it('출처: 1920~2028년은 KASI, 그 밖은 계산값', () => {
    expect([1919, 1920, 2028, 2029].map((year) => solarTermOf(year, 315).source)).toEqual([
      'computed',
      'kasi',
      'kasi',
      'computed',
    ]);
  });
});

describe('골든 테스트 — KASI 24절기 (data/reference/kasi-solar-terms)', () => {
  it('KASI 2,616개가 표와 분 단위까지 같다', () => {
    const longitudes = new Map(
      getTableRows('solar-terms').map((row) => [row.korean, row.longitude]),
    );
    const [, ...lines] = readFileSync(KASI_CSV, 'utf8').trim().split('\n');
    const mismatched = lines.filter((line) => {
      const [name = '', , local = ''] = line.split(',');
      const year = Number(local.slice(0, 4));
      const moment = solarTermOf(year, longitudes.get(name) ?? -1);
      return moment.instant.epochMilliseconds !== kasiMs(local) || moment.source !== 'kasi';
    });
    expect(lines).toHaveLength(2616);
    expect(mismatched).toEqual([]);
  });
});

describe('절·사주 연도 조회 (D8: UTC 순간 비교)', () => {
  // 2019년 입춘: KASI 2019-02-04 12:14 (UTC+9) = 03:14Z
  const ipchun2019 = Date.UTC(2019, 1, 4, 3, 14);

  it('입춘 순간부터 새 해·새 절(寅월)이고, 1밀리초 전은 전년 소한(丑월)이다', () => {
    const at = jeolOnOrBefore({ epochMilliseconds: ipchun2019 });
    const before = jeolOnOrBefore({ epochMilliseconds: ipchun2019 - 1 });
    expect([at.term.korean, at.term.monthBranch, at.year]).toEqual(['입춘', '寅', 2019]);
    expect([before.term.korean, before.term.monthBranch, before.year]).toEqual([
      '소한',
      '丑',
      2019,
    ]);
    expect(sajuYearOf({ epochMilliseconds: ipchun2019 })).toBe(2019);
    expect(sajuYearOf({ epochMilliseconds: ipchun2019 - 1 })).toBe(2018);
  });

  it('12절이 차례로 寅~丑월을 연다 (2024년)', () => {
    const jeol = solarTermsOfYear(2024).filter((moment) => moment.term.kind === 'jeol');
    expect(jeol.map((moment) => jeolOnOrBefore(moment.instant).term.monthBranch).join('')).toBe(
      '丑寅卯辰巳午未申酉戌亥子',
    );
  });

  it('다음 절: 입춘 다음은 경칩, 대설 다음은 이듬해 소한', () => {
    expect(nextJeolAfter({ epochMilliseconds: ipchun2019 }).term.korean).toBe('경칩');
    const daeseol = solarTermOf(2019, 255);
    const next = nextJeolAfter(daeseol.instant);
    expect([next.term.korean, next.year]).toEqual(['소한', 2020]);
  });

  it('표 끝(2150년 동지) 뒤의 순간은 틀린 값 대신 범위 밖 오류를 낸다', () => {
    const lastDongji = solarTermOf(2150, 270).instant.epochMilliseconds;
    expect(jeolOnOrBefore({ epochMilliseconds: lastDongji }).term.korean).toBe('대설');
    expect(sajuYearOf({ epochMilliseconds: lastDongji })).toBe(2150);
    const after = { epochMilliseconds: lastDongji + MINUTE_MS };
    expect(() => jeolOnOrBefore(after)).toThrow(RangeError);
    expect(() => sajuYearOf(after)).toThrow(RangeError);
    expect(() => nextJeolAfter({ epochMilliseconds: lastDongji - MINUTE_MS })).toThrow(RangeError);
  });

  it('황경은 0~345 사이 15의 배수만 받는다', () => {
    expect(solarTermOf(2024, 0).term.korean).toBe('춘분');
    for (const longitude of [360, -15, 7.5, Number.NaN]) {
      expect(() => solarTermOf(2024, longitude)).toThrow(RangeError);
    }
  });

  it('1900년 입춘 전은 사주 연도 1899년, 표 처음보다 앞은 오류', () => {
    const sohan1900 = solarTermOf(1900, 285).instant.epochMilliseconds;
    expect(sajuYearOf({ epochMilliseconds: sohan1900 + MINUTE_MS })).toBe(1899);
    expect(() => jeolOnOrBefore({ epochMilliseconds: sohan1900 - MINUTE_MS })).toThrow(RangeError);
    expect(() => solarTermOf(2151, 285)).toThrow(RangeError);
  });
});

describe('경계 판정 폭 (NFR-ACC-04)', () => {
  it('KASI 값은 반올림 0.5분보다, 계산값은 최대 오차 약 2.2분보다 넓다', () => {
    expect(SOLAR_TERM_BOUNDARY_MARGIN_MINUTES.kasi).toBeGreaterThan(0.5);
    expect(SOLAR_TERM_BOUNDARY_MARGIN_MINUTES.computed).toBeGreaterThan(2.2);
  });
});
