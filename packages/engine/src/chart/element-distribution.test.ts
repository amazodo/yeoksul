import { BRANCHES, HIDDEN_STEMS_VARIANTS } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { branchAttributes, stemAttributes } from '../ganji/attributes';
import { hiddenStemsOf, mainStemOf } from '../ganji/hidden-stems';
import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { elementDistribution, type ElementTally } from './element-distribution';

const DAYS_PER_MONTH = 30;

/** '庚午' → 간지 */
function g(text: string): Ganji {
  const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 연·월·일·시 (시 null이면 시각 모름) */
function pillarsOf(year: string, month: string, day: string, hour: string | null): FourPillars {
  return { year: g(year), month: g(month), day: g(day), hour: hour === null ? null : g(hour) };
}

/** 목·화·토·금·수 순서의 값 */
function column(tallies: readonly ElementTally[], key: 'surface' | 'hiddenExtra' | 'dayWeighted') {
  return tallies.map((tally) => tally[key]);
}

/** 일수 비율 값을 손 계산(30일 기준 분수)과 비교한다 */
function expectDays(tallies: readonly ElementTally[], expected: readonly number[]): void {
  column(tallies, 'dayWeighted').forEach((value, index) => {
    expect(value).toBeCloseTo(expected[index] ?? Number.NaN, 10);
  });
}

describe('오행 분포 (T2.4, 손 대조 — 현대 보편 지장간)', () => {
  it('庚午 辛巳 庚辰 癸未: 8글자 화2·토2·금3·수1, 여기·중기 목2·화2·토2·금1·수1', () => {
    const tallies = elementDistribution(pillarsOf('庚午', '辛巳', '庚辰', '癸未'));
    expect(column(tallies, 'surface')).toEqual([0, 2, 2, 3, 1]);
    // 午(丙·己) 巳(戊·庚) 辰(乙·癸) 未(丁·乙)
    expect(column(tallies, 'hiddenExtra')).toEqual([2, 2, 2, 1, 1]);
    // 午 丙10·己10·丁10, 巳 戊7·庚7·丙16, 辰 乙9·癸3·戊18, 未 丁9·乙3·己18
    expectDays(tallies, [12 / 30, 45 / 30, 53 / 30, 3 + 7 / 30, 1 + 3 / 30]);
  });

  it('乙未 丙寅 甲子 戊辰: 금이 8글자에도 지장간에도 없다', () => {
    const tallies = elementDistribution(pillarsOf('乙未', '丙寅', '甲子', '戊辰'));
    expect(column(tallies, 'surface')).toEqual([3, 1, 3, 0, 1]);
    // 未(丁·乙) 寅(戊·丙) 子(壬) 辰(乙·癸)
    expect(column(tallies, 'hiddenExtra')).toEqual([2, 2, 1, 0, 2]);
    expectDays(tallies, [2 + 28 / 30, 1 + 16 / 30, 1 + 43 / 30, 0, 33 / 30]);
  });

  it('시각 모름 辛巳 庚子 己丑: 6글자와 지지 3개의 지장간만 센다', () => {
    const tallies = elementDistribution(pillarsOf('辛巳', '庚子', '己丑', null));
    expect(column(tallies, 'surface')).toEqual([0, 1, 2, 2, 1]);
    // 巳(戊·庚) 子(壬) 丑(癸·辛)
    expect(column(tallies, 'hiddenExtra')).toEqual([0, 0, 1, 2, 2]);
    expectDays(tallies, [0, 16 / 30, 1 + 25 / 30, 2 + 10 / 30, 39 / 30]);
  });
});

describe('오행 분포의 성질', () => {
  it.each(HIDDEN_STEMS_VARIANTS)('%s: 지지마다 본기(정기)의 오행이 지지 오행과 같다', (variant) => {
    for (const branch of BRANCHES) {
      const main = stemAttributes(mainStemOf(branch, variant)).element;
      expect(main, branch).toBe(branchAttributes(branch).element);
    }
  });

  it.each(HIDDEN_STEMS_VARIANTS)(
    '%s: 일수 비율의 합은 글자 수, 두 수의 합은 지장간 글자 수와 같다',
    (variant) => {
      const pillars = pillarsOf('庚午', '辛巳', '庚辰', '癸未');
      const tallies = elementDistribution(pillars, variant);
      const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
      const branches = [pillars.year, pillars.month, pillars.day].map((ganji) => ganji.branch);
      const hiddenCount = sum(branches.map((branch) => hiddenStemsOf(branch, variant).length));
      const hourHidden =
        pillars.hour === null ? 0 : hiddenStemsOf(pillars.hour.branch, variant).length;
      expect(sum(column(tallies, 'dayWeighted'))).toBeCloseTo(8, 10);
      // 글자 단위(지장간 하나 = 한 글자) = 천간 4 + 지장간 전부
      expect(sum(column(tallies, 'surface')) + sum(column(tallies, 'hiddenExtra'))).toBe(
        4 + hiddenCount + hourHidden,
      );
    },
  );

  it('현대 보편표는 달마다 30일이라 일수 비율의 분모가 30이다', () => {
    for (const branch of BRANCHES) {
      const days = hiddenStemsOf(branch).reduce((total, item) => total + item.days, 0);
      expect(days, branch).toBe(DAYS_PER_MONTH);
    }
  });
});
