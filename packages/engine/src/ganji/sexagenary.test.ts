import { BRANCHES, STEMS } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { branchAttributes, stemAttributes } from './attributes';
import {
  formatGanji,
  ganjiAt,
  ganjiIndex,
  sexagenaryCycle,
  SEXAGENARY_CYCLE_LENGTH,
} from './sexagenary';

/** 최대공약수 */
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

// 출처 CM-D03 (위키백과 「간지」): 1~12번, 49~60번
const FIRST_TWELVE = '甲子 乙丑 丙寅 丁卯 戊辰 己巳 庚午 辛未 壬申 癸酉 甲戌 乙亥'.split(' ');
const LAST_TWELVE = '壬子 癸丑 甲寅 乙卯 丙辰 丁巳 戊午 己未 庚申 辛酉 壬戌 癸亥'.split(' ');

describe('육십갑자 생성', () => {
  const cycle = sexagenaryCycle();
  const names = cycle.map(formatGanji);

  it('60개이고 모두 다르며, 길이는 10과 12의 최소공배수다', () => {
    expect(cycle).toHaveLength(SEXAGENARY_CYCLE_LENGTH);
    expect(new Set(names).size).toBe(SEXAGENARY_CYCLE_LENGTH);
    expect((STEMS.length * BRANCHES.length) / gcd(STEMS.length, BRANCHES.length)).toBe(
      SEXAGENARY_CYCLE_LENGTH,
    );
  });

  it('甲子로 시작해 癸亥로 끝나고, 출처 목록(CM-D03)과 일치한다', () => {
    expect(names.slice(0, 12)).toEqual(FIRST_TWELVE);
    expect(names.slice(-12)).toEqual(LAST_TWELVE);
  });

  it('순번이 60을 넘거나 음수여도 순환한다', () => {
    expect(formatGanji(ganjiAt(60))).toBe('甲子');
    expect(formatGanji(ganjiAt(-1))).toBe('癸亥');
    expect(formatGanji(ganjiAt(121))).toBe('乙丑');
    expect(() => ganjiAt(1.5)).toThrow(RangeError);
  });

  it('양간은 양지와, 음간은 음지와만 짝을 이룬다 (CM-D03 결합 규칙)', () => {
    for (const ganji of cycle) {
      expect(stemAttributes(ganji.stem).yinYang).toBe(branchAttributes(ganji.branch).yinYang);
    }
  });

  it('천간·지지 쌍에서 순번을 되찾고, 음양이 다른 쌍은 undefined', () => {
    for (const ganji of cycle) {
      expect(ganjiIndex(ganji.stem, ganji.branch)).toBe(ganji.index);
    }
    expect(ganjiIndex('甲', '丑')).toBeUndefined();
    const validPairs = STEMS.flatMap((stem) =>
      BRANCHES.filter((branch) => ganjiIndex(stem, branch) !== undefined),
    );
    expect(validPairs).toHaveLength(SEXAGENARY_CYCLE_LENGTH);
  });
});

describe('천문연구원 일진과의 대조 (DV-D01 활용가이드·API)', () => {
  // 율리우스적일과 일진: 2015-01-01 丁丑(API 실측과 일치), 2015-02-19 丙寅, 응답 예시 辛丑
  const KASI_SAMPLES = [
    { julianDay: 2457024, ganji: '丁丑' },
    { julianDay: 2457073, ganji: '丙寅' },
    { julianDay: 2457288, ganji: '辛丑' },
  ];

  it('하루에 한 칸씩 나아가는 규칙이 세 지점의 날짜 차이와 맞는다', () => {
    const [base] = KASI_SAMPLES;
    if (base === undefined) throw new Error('기준 표본이 없습니다');
    const baseIndex = ganjiIndex('丁', '丑');
    if (baseIndex === undefined) throw new Error('丁丑 순번을 찾지 못했습니다');
    for (const sample of KASI_SAMPLES) {
      const elapsedDays = sample.julianDay - base.julianDay;
      expect(formatGanji(ganjiAt(baseIndex + elapsedDays))).toBe(sample.ganji);
    }
  });
});
