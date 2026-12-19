import { BRANCHES, HIDDEN_STEMS_VARIANTS, STEMS } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { branchAttributes, stemAttributes } from './attributes';
import { hiddenStemsOf, mainStemOf, saryeongStemOf, tenGodOfBranch } from './hidden-stems';

/**
 * 대조표 — CM-D07 위키백과 「사주명리학」 지지와 십성 조견표 (일간 10 × 지지 12).
 * 표의 설명: "지지 자체에는 십성이 없다. 지장간에만 십성이 있다." 열 순서는 子~亥.
 */
const WIKIPEDIA_BRANCH_TABLE = [
  '정인 정재 비견 겁재 편재 식신 상관 정재 편관 정관 편재 편인',
  '편인 편재 겁재 비견 정재 상관 식신 편재 정관 편관 정재 정인',
  '정관 상관 편인 정인 식신 비견 겁재 상관 편재 정재 식신 편관',
  '편관 식신 정인 편인 상관 겁재 비견 식신 정재 편재 상관 정관',
  '정재 겁재 편관 정관 비견 편인 정인 겁재 식신 상관 비견 편재',
  '편재 비견 정관 편관 겁재 정인 편인 비견 상관 식신 겁재 정재',
  '상관 정인 편재 정재 편인 편관 정관 정인 비견 겁재 편인 식신',
  '식신 편인 정재 편재 정인 정관 편관 편인 겁재 비견 정인 상관',
  '겁재 정관 식신 상관 편관 편재 정재 정관 편인 정인 편관 비견',
  '비견 편관 상관 식신 정관 정재 편재 편관 정인 편인 정관 겁재',
];

describe('지지 십신 — 정기 기준 계산 vs 위키백과 지지 조견표 (120칸)', () => {
  for (const variant of HIDDEN_STEMS_VARIANTS) {
    it(`${variant}: 120칸 모두 일치한다`, () => {
      const mismatches: string[] = [];
      STEMS.forEach((dayStem, row) => {
        const expectedRow = WIKIPEDIA_BRANCH_TABLE[row]?.split(' ') ?? [];
        BRANCHES.forEach((branch, column) => {
          const actual = tenGodOfBranch(dayStem, branch, variant).korean;
          const expected = expectedRow[column];
          if (actual !== expected)
            mismatches.push(`${dayStem}×${branch}: ${actual} ≠ ${String(expected)}`);
        });
      });
      expect(mismatches).toEqual([]);
    });
  }
});

describe('정기(본기)', () => {
  it('두 변형 모두 정기의 오행이 지지의 오행과 같다', () => {
    for (const variant of HIDDEN_STEMS_VARIANTS) {
      for (const branch of BRANCHES) {
        expect(stemAttributes(mainStemOf(branch, variant)).element).toBe(
          branchAttributes(branch).element,
        );
      }
    }
  });

  it('정기는 지지마다 하나이고 사령 순서의 마지막이다', () => {
    for (const variant of HIDDEN_STEMS_VARIANTS) {
      for (const branch of BRANCHES) {
        const stems = hiddenStemsOf(branch, variant);
        expect(stems.filter((item) => item.role === 'jeonggi')).toHaveLength(1);
        expect(stems.at(-1)?.role).toBe('jeonggi');
      }
    }
  });
});

describe('사령 천간 (절입 후 경과 일수)', () => {
  it('子월: 경과 10일 미만은 壬, 10일 이상은 癸 (『연해자평』 1~10일 壬, 11~30일 癸)', () => {
    expect(saryeongStemOf('子', 0).stem).toBe('壬');
    expect(saryeongStemOf('子', 9.99).stem).toBe('壬');
    expect(saryeongStemOf('子', 10).stem).toBe('癸');
    expect(saryeongStemOf('子', 29.5).stem).toBe('癸');
  });

  it('寅월: 0~7일 戊, 7~14일 丙, 이후 甲 (SJ-P17 p.263)', () => {
    expect(saryeongStemOf('寅', 6.9).stem).toBe('戊');
    expect(saryeongStemOf('寅', 7).stem).toBe('丙');
    expect(saryeongStemOf('寅', 13.9).stem).toBe('丙');
    expect(saryeongStemOf('寅', 14).stem).toBe('甲');
  });

  it('달이 30일을 넘으면 마지막 천간(정기)이 남은 기간을 맡는다', () => {
    expect(saryeongStemOf('寅', 30.8).stem).toBe('甲');
  });

  it('『연해자평』 申월은 己7·戊3·壬3·庚17 순서로 사령한다', () => {
    const at = (days: number) => saryeongStemOf('申', days, 'yeonhae-japyeong').stem;
    expect([at(0), at(7), at(10), at(13), at(29)]).toEqual(['己', '戊', '壬', '庚', '庚']);
  });

  it('음수나 숫자가 아닌 경과 일수는 거부한다', () => {
    expect(() => saryeongStemOf('子', -0.1)).toThrow(RangeError);
    expect(() => saryeongStemOf('子', Number.NaN)).toThrow(RangeError);
  });
});
