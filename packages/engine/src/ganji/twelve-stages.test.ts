import { BRANCHES, STEMS, TWELVE_STAGES, type Branch, type Stem } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { twelveStageOf } from './twelve-stages';

/**
 * 대조표 1 — CM-D08 위키백과 「십이운성」 천간별 조견표 (음생양사 + 화토동법).
 * 행 = 천간 甲~癸, 열 = 지지 子~亥.
 */
const WIKIPEDIA_TABLE = [
  '목욕 관대 건록 제왕 쇠 병 사 묘 절 태 양 장생',
  '병 쇠 제왕 건록 관대 목욕 장생 양 태 절 묘 사',
  '태 양 장생 목욕 관대 건록 제왕 쇠 병 사 묘 절',
  '절 묘 사 병 쇠 제왕 건록 관대 목욕 장생 양 태',
  '태 양 장생 목욕 관대 건록 제왕 쇠 병 사 묘 절',
  '절 묘 사 병 쇠 제왕 건록 관대 목욕 장생 양 태',
  '사 묘 절 태 양 장생 목욕 관대 건록 제왕 쇠 병',
  '장생 양 태 절 묘 사 병 쇠 제왕 건록 관대 목욕',
  '제왕 쇠 병 사 묘 절 태 양 장생 목욕 관대 건록',
  '건록 관대 목욕 장생 양 태 절 묘 사 병 쇠 제왕',
];

/**
 * 대조표 2 — DV-D15 lunar-javascript v1.7.9 (MIT, Copyright (c) 2018 6tail).
 * LunarUtil.CHANG_SHENG_OFFSET과 _getDiShi 계산식을 그대로 옮겼다:
 *   index = offset[천간] + (천간 순번이 짝수(양간) ? 지지 순번 : -지지 순번), 0~11로 맞춤
 *   CHANG_SHENG[index] = 장생·목욕·관대·임관·제왕·쇠·병·사·묘·절·태·양
 * 천간·지지 순번은 0부터 (甲 = 0, 子 = 0).
 */
const LUNAR_CHANG_SHENG_OFFSET: Record<Stem, number> = {
  甲: 1,
  丙: 10,
  戊: 10,
  庚: 7,
  壬: 4,
  乙: 6,
  丁: 9,
  己: 9,
  辛: 0,
  癸: 3,
};

/** lunar-javascript 방식으로 12운성 순번(0 = 장생)을 따로 계산한다 */
function lunarStageIndex(stem: Stem, branch: Branch): number {
  const zhiIndex = BRANCHES.indexOf(branch);
  const isYang = STEMS.indexOf(stem) % 2 === 0;
  const index = LUNAR_CHANG_SHENG_OFFSET[stem] + (isYang ? zhiIndex : -zhiIndex);
  return ((index % BRANCHES.length) + BRANCHES.length) % BRANCHES.length;
}

/** 천간이 특정 단계가 되는 지지 */
function branchAt(stem: Stem, stageKorean: string, variant?: Parameters<typeof twelveStageOf>[2]) {
  return BRANCHES.find((branch) => twelveStageOf(stem, branch, variant).korean === stageKorean);
}

const YANG_YIN_PAIRS: [Stem, Stem][] = [
  ['甲', '乙'],
  ['丙', '丁'],
  ['戊', '己'],
  ['庚', '辛'],
  ['壬', '癸'],
];

describe('12운성 기본 변형(음생양사·화토동궁) — 독립 대조표 120칸', () => {
  it('위키백과 조견표(CM-D08)와 120칸 모두 일치한다', () => {
    const mismatches: string[] = [];
    STEMS.forEach((stem, row) => {
      const expectedRow = WIKIPEDIA_TABLE[row]?.split(' ') ?? [];
      BRANCHES.forEach((branch, column) => {
        const actual = twelveStageOf(stem, branch).korean;
        if (actual !== expectedRow[column]) mismatches.push(`${stem}${branch}: ${actual}`);
      });
    });
    expect(mismatches).toEqual([]);
  });

  it('lunar-javascript 계산식(DV-D15)과 120칸 모두 일치한다', () => {
    const mismatches: string[] = [];
    for (const stem of STEMS) {
      for (const branch of BRANCHES) {
        const expected = TWELVE_STAGES[lunarStageIndex(stem, branch)];
        const actual = twelveStageOf(stem, branch).id;
        if (actual !== expected)
          mismatches.push(`${stem}${branch}: ${actual} ≠ ${String(expected)}`);
      }
    }
    expect(mismatches).toEqual([]);
  });
});

describe('원문 진술과의 대조', () => {
  it('火(丙)는 寅 장생, 卯 목욕, 辰 관대, 巳 건록, 午 제왕, 未 쇠, 申 병, 酉 사, 戌 묘, 亥 절, 子 태, 丑 양 (SJ-P22 p.141)', () => {
    const sequence = '寅卯辰巳午未申酉戌亥子丑'.split('') as Branch[];
    expect(sequence.map((branch) => twelveStageOf('丙', branch).korean).join(' ')).toBe(
      '장생 목욕 관대 건록 제왕 쇠 병 사 묘 절 태 양',
    );
  });

  it('甲은 亥에서 장생, 寅에서 건록, 午에서 사, 申에서 절 (SJ-P07 p.69)', () => {
    expect([
      branchAt('甲', '장생'),
      branchAt('甲', '건록'),
      branchAt('甲', '사'),
      branchAt('甲', '절'),
    ]).toEqual(['亥', '寅', '午', '申']);
  });

  it('陽死陰生: 양간이 사(死)인 지지에서 같은 오행 음간이 장생한다 (SJ-P22 각주 102)', () => {
    for (const [yang, yin] of YANG_YIN_PAIRS) {
      expect(branchAt(yin, '장생')).toBe(branchAt(yang, '사'));
    }
  });

  it('陽臨官則陰帝旺: 양간이 건록인 지지에서 음간은 제왕, 그 반대도 같다 (SJ-P22 각주 102)', () => {
    for (const [yang, yin] of YANG_YIN_PAIRS) {
      expect(branchAt(yin, '제왕')).toBe(branchAt(yang, '건록'));
      expect(branchAt(yang, '제왕')).toBe(branchAt(yin, '건록'));
    }
  });

  it('『천기대요』 장생법: 甲亥 乙午 丙寅 丁酉 戊壬申 己癸卯 庚巳 辛子 (SJ-P22 p.141, 수토동궁 변형)', () => {
    const variant = 'yin-reverse-water-earth';
    const births = STEMS.map((stem) => `${stem}${String(branchAt(stem, '장생', variant))}`);
    expect(births).toEqual([
      '甲亥',
      '乙午',
      '丙寅',
      '丁酉',
      '戊申',
      '己卯',
      '庚巳',
      '辛子',
      '壬申',
      '癸卯',
    ]);
  });
});

describe('대안 변형', () => {
  it('음양동생동사: 음간이 같은 오행 양간과 120칸 모두 같다', () => {
    for (const [yang, yin] of YANG_YIN_PAIRS) {
      for (const branch of BRANCHES) {
        expect(twelveStageOf(yin, branch, 'same-birth-death').id).toBe(
          twelveStageOf(yang, branch, 'same-birth-death').id,
        );
      }
    }
  });

  it('수토동궁: 戊는 壬, 己는 癸와 같고 나머지 천간은 기본 변형과 같다', () => {
    const variant = 'yin-reverse-water-earth';
    for (const branch of BRANCHES) {
      expect(twelveStageOf('戊', branch, variant).id).toBe(twelveStageOf('壬', branch, variant).id);
      expect(twelveStageOf('己', branch, variant).id).toBe(twelveStageOf('癸', branch, variant).id);
      for (const stem of STEMS.filter((item) => item !== '戊' && item !== '己')) {
        expect(twelveStageOf(stem, branch, variant).id).toBe(twelveStageOf(stem, branch).id);
      }
    }
  });
});
