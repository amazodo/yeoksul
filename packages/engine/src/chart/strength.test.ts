/**
 * 일간 강약 (T3.3): 손으로 계산한 대표 사례와, 고전 명조 테스트셋(T3.2) 강약 판단 대조의 회귀 검사.
 * 일치율 기준선은 T3.10에서 정식으로 기록한다 (docs/tasks/T3.3-strength.md).
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { analyzeStrength, elapsedDaysSinceJeol, type StrengthAnalysis } from './strength';

const DATASET_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/classical-charts',
);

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

/** CSV를 헤더 이름으로 읽는다 (data/reference/README.md 3절: 따옴표 없는 단순 CSV) */
function readCsv(name: string): Map<string, string>[] {
  const [header = '', ...rows] = readFileSync(join(DATASET_DIR, name), 'utf8')
    .trim()
    .split(/\r?\n/);
  const columns = header.split(',');
  return rows.map((row) => {
    const cells = row.split(',');
    return new Map(columns.map((column, index) => [column, cells[index] ?? '']));
  });
}

/** 원문 강약 → 엔진 수준 (극강·극약은 강·약 쪽) */
const EXPECTED_LEVEL: Readonly<Record<string, string>> = {
  strong: 'strong',
  'extreme-strong': 'strong',
  weak: 'weak',
  'extreme-weak': 'weak',
  balanced: 'balanced',
};

describe('고전 명조 강약 판단 대조 (T3.2 테스트셋, 기본 설정)', () => {
  const charts = new Map(
    readCsv('charts.csv').map((row) => [
      row.get('caseId') ?? '',
      chart(
        row.get('yearPillar') ?? '',
        row.get('monthPillar') ?? '',
        row.get('dayPillar') ?? '',
        row.get('hourPillar') ?? '',
      ),
    ]),
  );
  const outcomes = readCsv('judgments.csv')
    .filter((row) => row.get('item') === 'strength')
    .map((row) => {
      const pillars = charts.get(row.get('caseId') ?? '');
      if (pillars === undefined) throw new Error(`명조 없음: ${row.get('caseId') ?? ''}`);
      return {
        expected: EXPECTED_LEVEL[row.get('value') ?? ''],
        actual: analyzeStrength(pillars).level,
      };
    });

  it('87건 중 67건 이상 일치하고, 강·약이 정반대인 것은 3건 이하 (T3.3 기록 시점 수치)', () => {
    const matched = outcomes.filter((item) => item.expected === item.actual).length;
    const opposite = outcomes.filter(
      (item) =>
        (item.expected === 'strong' && item.actual === 'weak') ||
        (item.expected === 'weak' && item.actual === 'strong'),
    ).length;
    expect(outcomes).toHaveLength(87);
    expect(matched).toBeGreaterThanOrEqual(67);
    expect(opposite).toBeLessThanOrEqual(3);
  });
});
