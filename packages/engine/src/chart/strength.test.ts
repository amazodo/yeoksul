/**
 * 일간 강약 (T3.3): 손으로 계산한 대표 사례와 사령 기준 득령.
 * 고전 명조 강약 대조는 classical-baseline.test.ts의 기준선(T3.10)이 맡는다.
 */

import { getSchoolProfile } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import {
  analyzeStrength,
  BORDER_ROOT_MIN_RATIO,
  DEFAULT_STRENGTH_BORDER,
  DEFAULT_STRENGTH_COMBINATIONS,
  DEFAULT_STRENGTH_ROOTS,
  elapsedDaysSinceJeol,
  type StrengthAnalysis,
} from './strength';
import { strengthCombinationsOf } from './strength-combinations';

/** 간지 두 글자 → 간지 */
function g(text: string): Ganji {
  const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 네 기둥 (시주 빈 문자열이면 모름) */
function chart(year: string, month: string, day: string, hour: string): FourPillars {
  return { year: g(year), month: g(month), day: g(day), hour: hour === '' ? null : g(hour) };
}

/** 요소 하나 */
function factor(result: StrengthAnalysis, name: string): { met: boolean; score: number } {
  const found = result.factors.find((item) => item.factor === name);
  if (found === undefined) throw new Error(`요소 없음: ${name}`);
  return { met: found.met, score: found.score };
}

describe('대표 사례 (손 계산)', () => {
  it('『滴天髓阐微』 「衰旺」 例1 木太旺: 卯월 득령(녹왕 ×2)과 辰의 여기 뿌리로 신강', () => {
    const result = analyzeStrength(chart('甲辰', '丁卯', '甲子', '戊辰'));
    // 돕는 힘: 甲 1 + 卯 2.5×2 + 子(인성) 2 + 辰 여기 1.5 × 2 = 11, 빼는 힘: 丁 1 + 戊 1 + 辰 2 × 2 = 6
    expect(result.support).toBe(11);
    expect(result.opposition).toBe(6);
    expect(result.level).toBe('strong');
    expect(factor(result, 'deukryeong')).toEqual({ met: true, score: 5 });
    expect(factor(result, 'deukji')).toEqual({ met: true, score: 3 });
    expect(factor(result, 'deukse')).toEqual({ met: false, score: 3 });
  });

  it('『滴天髓阐微』 「衰旺」 例3 木太衰: 申월 실령, 未의 묘고 뿌리 하나뿐이라 신약', () => {
    const result = analyzeStrength(chart('乙丑', '甲申', '甲申', '辛未'));
    // 돕는 힘: 乙 1 + 甲 1 + 未 묘고 1.5 = 3.5, 빼는 힘: 辛 1 + 丑 2 + 申 2×2 + 申 2 + 未 2 = 11
    expect(result.support).toBe(3.5);
    expect(result.opposition).toBe(11);
    expect(result.level).toBe('weak');
    expect(factor(result, 'deukryeong').met).toBe(false);
    const root = result.contributions.find((item) => item.root !== null);
    expect(root).toMatchObject({ position: 'hour', stem: '乙', root: 'yeogi-myogo' });
  });

  it('돕는 몫이 절반 ±0.05 안이면 중화(경계)로 내고 기우는 쪽을 함께 준다', () => {
    const result = analyzeStrength(chart('甲戌', '丙寅', '戊寅', '丙辰'));
    // 戊 일간 寅월 실령. 돕는 힘: 丙 1 + 丙 1 + 戌 녹왕 2.5 + 辰 녹왕 2.5 = 7, 빼는 힘: 甲 1 + 寅 2×2 + 寅 2 = 7
    expect(result.supportRatio).toBe(0.5);
    expect(result.level).toBe('balanced');
    expect(result.leaning).toBe('weak');
  });

  it('金의 장생 巳: 본기 丙(관성)은 빼는 힘, 중기 庚은 무거운 뿌리', () => {
    const result = analyzeStrength(chart('甲子', '丙子', '庚子', '辛巳'));
    const hour = result.contributions.filter((item) => item.position === 'hour');
    expect(hour).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ part: 'branch', stem: '庚', root: 'jangsaeng', score: 2.5 }),
        expect.objectContaining({ part: 'branch', stem: '丙', factor: null, score: 2 }),
      ]),
    );
  });

  it('시각을 모르면 시주를 빼고 본다', () => {
    const result = analyzeStrength(chart('甲辰', '丁卯', '甲子', ''));
    expect(result.contributions.some((item) => item.position === 'hour')).toBe(false);
    expect(result.support).toBe(9.5);
    expect(result.opposition).toBe(3);
  });
});

describe('사령 기준 득령 (사령파 프로파일)', () => {
  const pillars = chart('甲子', '丙寅', '甲子', '甲子');

  it('寅월 절입 3일째는 여기 戊가 사령: 실령이지만 본기 甲은 뿌리(득지)로 남는다', () => {
    const result = analyzeStrength(pillars, { monthBasis: 'saryeong', elapsedDaysInMonth: 3 });
    expect(result.monthBasis).toBe('saryeong');
    expect(result.monthStem).toBe('戊');
    expect(factor(result, 'deukryeong').met).toBe(false);
    const month = result.contributions.filter(
      (item) => item.position === 'month' && item.part === 'branch',
    );
    expect(month).toEqual([
      expect.objectContaining({ stem: '甲', factor: 'deukji', root: 'rokwang', score: 5 }),
      expect.objectContaining({ stem: '戊', factor: null, score: 4 }),
    ]);
  });

  it('경과 일수를 모르면 본기로 본다', () => {
    const result = analyzeStrength(pillars, { monthBasis: 'saryeong' });
    expect(result.monthBasis).toBe('main');
    expect(result.monthStem).toBe('甲');
    expect(factor(result, 'deukryeong')).toEqual({ met: true, score: 5 });
  });

  it('절입 후 경과 일수', () => {
    const jeolMs = Date.UTC(2024, 1, 4, 8, 27);
    const days = elapsedDaysSinceJeol({ epochMilliseconds: jeolMs + 2.5 * 86_400_000 }, {
      instant: { epochMilliseconds: jeolMs },
    } as Parameters<typeof elapsedDaysSinceJeol>[1]);
    expect(days).toBe(2.5);
  });
});

describe('경계 보정 day-root (T4.4, 규칙표 2-③)', () => {
  it('day-year-root: 일지가 아니어도 연지가 녹왕이면 경계로 올린다 (「伤官」 例6 日主坐长生·年支禄旺): 庚 일간 癸酉 연지', () => {
    const pillars = chart('癸酉', '戊午', '庚寅', '丁丑');
    expect(analyzeStrength(pillars, { border: 'day-root' }).level).toBe('weak');
    const lifted = analyzeStrength(pillars, { border: 'day-year-root' });
    expect(lifted).toMatchObject({ level: 'balanced', leaning: 'weak', borderLifted: true });
  });

  it('40~45% 신약에 일지가 녹왕·장생 뿌리면 중화(경계)로 올린다: 辛 일간 酉 녹왕', () => {
    const pillars = chart('庚申', '壬午', '辛酉', '甲午');
    const base = analyzeStrength(pillars, { border: 'none' });
    expect(base.level).toBe('weak');
    expect(base.supportRatio).toBeGreaterThanOrEqual(BORDER_ROOT_MIN_RATIO);
    expect(base.borderLifted).toBe(false);
    const lifted = analyzeStrength(pillars, { border: 'day-root' });
    expect(lifted).toMatchObject({ level: 'balanced', leaning: 'weak', borderLifted: true });
    expect(lifted.supportRatio).toBe(base.supportRatio);
  });

  it('일지가 무거운 뿌리가 아니면 그대로 신약: 甲 일간 子 일지', () => {
    const result = analyzeStrength(chart('戊辰', '庚申', '甲子', '甲子'), { border: 'day-root' });
    expect(result).toMatchObject({ level: 'weak', borderLifted: false });
  });

  it('40% 아래 신약은 일지 뿌리가 있어도 그대로: 甲 일간 寅 녹왕', () => {
    const result = analyzeStrength(chart('庚申', '庚申', '甲寅', '庚午'), { border: 'day-root' });
    expect(result.supportRatio).toBeLessThan(BORDER_ROOT_MIN_RATIO);
    expect(result).toMatchObject({ level: 'weak', borderLifted: false });
  });

  it('기본은 day-root이고 기본 프로파일과 같다 (T7.4 자문 전 기본값, RV-007)', () => {
    expect(DEFAULT_STRENGTH_BORDER).toBe(getSchoolProfile().settings.strength.border);
    const lifted = analyzeStrength(chart('庚申', '壬午', '辛酉', '甲午'));
    expect(lifted).toMatchObject({ level: 'balanced', borderLifted: true });
  });
});

describe('뿌리·합 옵션 (T8.3 측정용, 기본 끔)', () => {
  /** 기둥 자리 하나의 지지 기여 */
  function branchOf(result: StrengthAnalysis, position: string) {
    return result.contributions.find(
      (item) => item.position === position && item.part === 'branch',
    );
  }

  it('roots noon-earth: 戊己 일간에 午 안의 己를 녹왕 뿌리로 센다 (RV-032): 戊 일간 甲子 丙寅 戊午 庚申', () => {
    const pillars = chart('甲子', '丙寅', '戊午', '庚申');
    const basic = analyzeStrength(pillars);
    const noon = analyzeStrength(pillars, { roots: 'noon-earth' });
    expect(branchOf(basic, 'day')).toMatchObject({ root: null, score: 2 });
    expect(branchOf(noon, 'day')).toMatchObject({ root: 'rokwang', score: 2.5 });
    expect(noon.supportRatio).toBeGreaterThan(basic.supportRatio);
  });

  it('combinations full: 월지를 넣은 삼합이 갖춰지면 세 지지를 화신 오행으로 센다 (RV-033): 甲 일간 甲申 丙子 甲辰', () => {
    const pillars = chart('甲申', '丙子', '甲辰', '');
    expect(strengthCombinationsOf(pillars, 'none').size).toBe(0);
    const found = strengthCombinationsOf(pillars, 'full');
    expect([...found.keys()]).toEqual(['year', 'month', 'day']);
    expect(found.get('month')).toEqual({ kind: 'three-combination', element: 'water', stem: '壬' });
    const result = analyzeStrength(pillars, { combinations: 'full' });
    expect(branchOf(result, 'year')).toMatchObject({
      tenGodGroup: 'inseong',
      combined: 'three-combination',
    });
  });

  it('combinations full-half: 월지와 왕지의 반합도 세되, 충을 받으면 세지 않는다', () => {
    expect([...strengthCombinationsOf(chart('甲辰', '丙子', '甲寅', ''), 'full').keys()]).toEqual(
      [],
    );
    const half = strengthCombinationsOf(chart('甲辰', '丙子', '甲寅', ''), 'full-half');
    expect(half.get('year')).toMatchObject({ kind: 'half-combination', element: 'water' });
    // 일지 午가 월지 子를 충한다
    expect(strengthCombinationsOf(chart('甲辰', '丙子', '甲午', ''), 'full-half').size).toBe(0);
  });

  it('기본은 basic·none이고 기본 프로파일과 같다', () => {
    const { roots, combinations } = getSchoolProfile().settings.strength;
    expect([DEFAULT_STRENGTH_ROOTS, DEFAULT_STRENGTH_COMBINATIONS]).toEqual([roots, combinations]);
  });
});
