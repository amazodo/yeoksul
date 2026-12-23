import { BRANCHES, getTableRows, STEMS, type Branch, type Stem } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { itemAt, positiveModulo } from '../util/math';
import { gongmangOf } from './gongmang';
import { formatGanji, sexagenaryCycle } from './sexagenary';
import {
  cheondeokOf,
  geumyeoOf,
  gojinGwasukOf,
  gwimungwanOf,
  isEumchakYangcha,
  isSibakDaepae,
  munchangOf,
  twelveSpiritsOf,
  woldeokOf,
  type TwelveSpirits,
} from './sinsal-extended';
import { twelveStageOf } from './twelve-stages';

/** 지지를 n칸 옮긴다 */
function shift(branch: Branch, steps: number): Branch {
  return itemAt(BRANCHES, positiveModulo(BRANCHES.indexOf(branch) + steps, BRANCHES.length));
}

/** 천간이 12운성 단계에 이르는 지지 */
function branchAtStage(stem: Stem, stageId: string): Branch {
  const found = BRANCHES.find((branch) => twelveStageOf(stem, branch).id === stageId);
  if (found === undefined) throw new Error(`단계를 찾을 수 없습니다: ${stem} ${stageId}`);
  return found;
}

/** 오행의 양간 */
function yangStemOf(element: string): Stem {
  const row = getTableRows('heavenly-stems').find(
    (stem) => stem.element === element && stem.yinYang === 'yang',
  );
  if (row === undefined) throw new Error(`양간을 찾을 수 없습니다: ${element}`);
  return row.stem;
}

/** 12신살 자리 → 삼합 오행 양간의 12운성 단계 */
const SPIRIT_STAGES: Readonly<Record<keyof TwelveSpirits, string>> = {
  geopsal: 'jeol',
  jaesal: 'tae',
  cheonsal: 'yang',
  jisal: 'jangsaeng',
  nyeonsal: 'mogyok',
  wolsal: 'gwandae',
  mangsin: 'geollok',
  jangseong: 'jewang',
  banan: 'soe',
  yeokma: 'byeong',
  yukhae: 'sa',
  hwagae: 'myo',
};

describe('손 대조 — 자료에 적힌 대표 사례', () => {
  it('12신살 申子辰: 巳 겁살 · 午 재살 · 未 천살 · 申 지살 · 戌 월살 · 亥 망신 · 子 장성 · 丑 반안 · 卯 육해 (SJ-B35 1권, DV-D17)', () => {
    for (const base of ['申', '子', '辰'] as const) {
      const s = twelveSpiritsOf(base);
      const line = [s.geopsal, s.jaesal, s.cheonsal, s.jisal, s.wolsal, s.mangsin];
      expect([...line, s.jangseong, s.banan, s.yukhae].join('')).toBe('巳午未申戌亥子丑卯');
    }
  });

  it('『삼명통회』: "申子辰以巳為劫煞", "申子辰以亥為亡神", 장성은 삼합 가운데', () => {
    expect(twelveSpiritsOf('子').geopsal).toBe('巳');
    expect(twelveSpiritsOf('子').mangsin).toBe('亥');
    expect(['寅', '巳', '申', '亥'].map((b) => twelveSpiritsOf(b as Branch).jangseong)).toEqual([
      '午',
      '酉',
      '子',
      '卯',
    ]);
  });

  it('고진·과숙 亥子丑: "进前一辰见寅为孤, 退后一辰见戌为寡"', () => {
    expect(gojinGwasukOf('子')).toEqual({ gojin: '寅', gwasuk: '戌' });
    expect(gojinGwasukOf('卯')).toEqual({ gojin: '巳', gwasuk: '丑' });
  });

  it('천덕: 寅월 丁, 卯월 申(지지), 子월 巳(지지), 丑월 庚 — 天德合 정월~4월(丁·坤·壬·辛)과 맞는다', () => {
    expect(cheondeokOf('寅')).toEqual({ slot: 'stem', stem: '丁' });
    expect(cheondeokOf('卯')).toEqual({ slot: 'branch', branch: '申' });
    expect(cheondeokOf('辰')).toEqual({ slot: 'stem', stem: '壬' });
    expect(cheondeokOf('巳')).toEqual({ slot: 'stem', stem: '辛' });
    expect(cheondeokOf('子')).toEqual({ slot: 'branch', branch: '巳' });
    expect(cheondeokOf('丑')).toEqual({ slot: 'stem', stem: '庚' });
  });

  it('월덕: 申子辰 壬 · 亥卯未 甲 · 寅午戌 丙 · 巳酉丑 庚 (입원 구절)', () => {
    expect(['子', '卯', '午', '酉'].map((b) => woldeokOf(b as Branch)).join('')).toBe('壬甲丙庚');
  });

  it('문창 辛은 子, 귀문관 子酉·寅未, 음착양차 丙子·癸亥, 십악대패 己丑 (乙丑 아님)', () => {
    expect(munchangOf('辛')).toBe('子');
    expect([gwimungwanOf('子'), gwimungwanOf('未')]).toEqual(['酉', '寅']);
    expect(isEumchakYangcha({ stem: '丙', branch: '子' })).toBe(true);
    expect(isEumchakYangcha({ stem: '癸', branch: '亥' })).toBe(true);
    expect(isEumchakYangcha({ stem: '甲', branch: '子' })).toBe(false);
    expect(isSibakDaepae({ stem: '己', branch: '丑' })).toBe(true);
    expect(isSibakDaepae({ stem: '乙', branch: '丑' })).toBe(false);
  });
});

describe('원문에서 나온 도출 규칙', () => {
  it('12신살 열두 자리는 삼합 오행 양간의 12운성(겁살 절 … 화개 묘)과 맞물린다', () => {
    for (const group of getTableRows('branch-three-combinations')) {
      const stem = yangStemOf(group.element);
      const spirits = twelveSpiritsOf(group.branches[0]);
      for (const [key, stage] of Object.entries(SPIRIT_STAGES)) {
        expect(spirits[key as keyof TwelveSpirits], `${group.element} ${key}`).toBe(
          branchAtStage(stem, stage),
        );
      }
    }
  });

  it('문창은 건록에서 세 자리, 금여는 "金輿常居禄前二辰" 두 자리 뒤', () => {
    for (const stem of STEMS) {
      const rok = branchAtStage(stem, 'geollok');
      expect(munchangOf(stem), stem).toBe(shift(rok, 3));
      expect(geumyeoOf(stem), stem).toBe(shift(rok, 2));
    }
  });

  it('십악대패는 "녹이 그 순의 공망에 든 날"이고, 육십갑자에서 그런 날은 표의 열 날뿐이다', () => {
    const derived = sexagenaryCycle()
      .filter((ganji) => gongmangOf(ganji).includes(branchAtStage(ganji.stem, 'geollok')))
      .map(formatGanji);
    const listed = sexagenaryCycle().filter(isSibakDaepae).map(formatGanji);
    expect(listed).toEqual(derived);
    expect(listed).toHaveLength(STEMS.length);
  });

  it('고진은 방합 다음, 과숙은 방합 앞 지지 (모든 지지)', () => {
    for (const group of getTableRows('branch-directional-combinations')) {
      for (const branch of group.branches) {
        expect(gojinGwasukOf(branch)).toEqual({
          gojin: shift(group.branches[2], 1),
          gwasuk: shift(group.branches[0], -1),
        });
      }
    }
  });
});
