import { STEMS, TEN_GODS, type Stem, type TenGod } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { elementRelation, tenGodOf } from './ten-gods';

/**
 * 대조표 1 — CM-D07 위키백과 「사주명리학」 일간별 십성 조견표 (천간 10×10).
 * 행 = 일간 (甲~癸), 열 = 상대 천간 (甲~癸).
 */
const WIKIPEDIA_TABLE = [
  '비견 겁재 식신 상관 편재 정재 편관 정관 편인 정인',
  '겁재 비견 상관 식신 정재 편재 정관 편관 정인 편인',
  '편인 정인 비견 겁재 식신 상관 편재 정재 편관 정관',
  '정인 편인 겁재 비견 상관 식신 정재 편재 정관 편관',
  '편관 정관 편인 정인 비견 겁재 식신 상관 편재 정재',
  '정관 편관 정인 편인 겁재 비견 상관 식신 정재 편재',
  '편재 정재 편관 정관 편인 정인 비견 겁재 식신 상관',
  '정재 편재 정관 편관 정인 편인 겁재 비견 상관 식신',
  '식신 상관 편재 정재 편관 정관 편인 정인 비견 겁재',
  '상관 식신 정재 편재 정관 편관 정인 편인 겁재 비견',
];

/**
 * 대조표 2 — DV-D15 lunar-javascript v1.7.9 (MIT, Copyright (c) 2018 6tail) LunarUtil.SHI_SHEN.
 * 원문 키는 '{tg.jia}{tg.geng}':'{ss.qiSha}' 형식이며, 여기서는 일간별로 '상대:십신'을 원문 순서대로 옮겼다.
 */
const LUNAR_JAVASCRIPT_SHI_SHEN: Record<string, string> = {
  jia: 'jia:biJian yi:jieCai bing:shiShen ding:shangGuan wu:pianCai ji:zhengCai geng:qiSha xin:zhengGuan ren:pianYin gui:zhengYin',
  yi: 'yi:biJian jia:jieCai ding:shiShen bing:shangGuan ji:pianCai wu:zhengCai xin:qiSha geng:zhengGuan gui:pianYin ren:zhengYin',
  bing: 'bing:biJian ding:jieCai wu:shiShen ji:shangGuan geng:pianCai xin:zhengCai ren:qiSha gui:zhengGuan jia:pianYin yi:zhengYin',
  ding: 'ding:biJian bing:jieCai ji:shiShen wu:shangGuan xin:pianCai geng:zhengCai gui:qiSha ren:zhengGuan yi:pianYin jia:zhengYin',
  wu: 'wu:biJian ji:jieCai geng:shiShen xin:shangGuan ren:pianCai gui:zhengCai jia:qiSha yi:zhengGuan bing:pianYin ding:zhengYin',
  ji: 'ji:biJian wu:jieCai xin:shiShen geng:shangGuan gui:pianCai ren:zhengCai yi:qiSha jia:zhengGuan ding:pianYin bing:zhengYin',
  geng: 'geng:biJian xin:jieCai ren:shiShen gui:shangGuan jia:pianCai yi:zhengCai bing:qiSha ding:zhengGuan wu:pianYin ji:zhengYin',
  xin: 'xin:biJian geng:jieCai gui:shiShen ren:shangGuan yi:pianCai jia:zhengCai ding:qiSha bing:zhengGuan ji:pianYin wu:zhengYin',
  ren: 'ren:biJian gui:jieCai jia:shiShen yi:shangGuan bing:pianCai ding:zhengCai wu:qiSha ji:zhengGuan geng:pianYin xin:zhengYin',
  gui: 'gui:biJian ren:jieCai yi:shiShen jia:shangGuan ding:pianCai bing:zhengCai ji:qiSha wu:zhengGuan xin:pianYin geng:zhengYin',
};

/** 천간 병음 → 한자 (甲 jiǎ, 乙 yǐ, 丙 bǐng, 丁 dīng, 戊 wù, 己 jǐ, 庚 gēng, 辛 xīn, 壬 rén, 癸 guǐ) */
const STEM_BY_PINYIN: Record<string, Stem> = {
  jia: '甲',
  yi: '乙',
  bing: '丙',
  ding: '丁',
  wu: '戊',
  ji: '己',
  geng: '庚',
  xin: '辛',
  ren: '壬',
  gui: '癸',
};

/** 십신 병음 키 → 이 프로젝트의 십신 ID (qiSha 七殺 = 편관) */
const TEN_GOD_BY_PINYIN: Record<string, TenGod> = {
  biJian: 'bigyeon',
  jieCai: 'geopjae',
  shiShen: 'siksin',
  shangGuan: 'sanggwan',
  pianCai: 'pyeonjae',
  zhengCai: 'jeongjae',
  qiSha: 'pyeongwan',
  zhengGuan: 'jeonggwan',
  pianYin: 'pyeonin',
  zhengYin: 'jeongin',
};

describe('일간 기준 오행 관계', () => {
  it('다섯 가지 관계를 판정한다', () => {
    expect(elementRelation('wood', 'wood')).toBe('same');
    expect(elementRelation('wood', 'fire')).toBe('iGenerate');
    expect(elementRelation('wood', 'earth')).toBe('iControl');
    expect(elementRelation('wood', 'metal')).toBe('controlsMe');
    expect(elementRelation('wood', 'water')).toBe('generatesMe');
  });
});

describe('천간 십신 — 규칙 계산 vs 독립 대조표 (100칸)', () => {
  it('위키백과 조견표(CM-D07)와 100칸 모두 일치한다', () => {
    const mismatches: string[] = [];
    STEMS.forEach((dayStem, row) => {
      const expectedRow = WIKIPEDIA_TABLE[row]?.split(' ') ?? [];
      STEMS.forEach((otherStem, column) => {
        const actual = tenGodOf(dayStem, otherStem).korean;
        if (actual !== expectedRow[column])
          mismatches.push(`${dayStem}${otherStem}: ${actual} ≠ ${String(expectedRow[column])}`);
      });
    });
    expect(mismatches).toEqual([]);
  });

  it('lunar-javascript SHI_SHEN(DV-D15)과 100칸 모두 일치한다', () => {
    const mismatches: string[] = [];
    let checked = 0;
    for (const [dayPinyin, entries] of Object.entries(LUNAR_JAVASCRIPT_SHI_SHEN)) {
      for (const entry of entries.split(' ')) {
        const [otherPinyin, godPinyin] = entry.split(':');
        const dayStem = STEM_BY_PINYIN[dayPinyin];
        const otherStem = STEM_BY_PINYIN[otherPinyin ?? ''];
        const expected = TEN_GOD_BY_PINYIN[godPinyin ?? ''];
        if (dayStem === undefined || otherStem === undefined || expected === undefined) {
          throw new Error(`대조표 항목을 해석할 수 없습니다: ${dayPinyin} ${entry}`);
        }
        checked += 1;
        const actual = tenGodOf(dayStem, otherStem).id;
        if (actual !== expected) mismatches.push(`${dayStem}${otherStem}: ${actual} ≠ ${expected}`);
      }
    }
    expect(checked).toBe(100);
    expect(mismatches).toEqual([]);
  });

  it('일간마다 열 개의 천간이 열 가지 십신에 하나씩 대응한다', () => {
    for (const dayStem of STEMS) {
      const gods = STEMS.map((otherStem) => tenGodOf(dayStem, otherStem).id);
      expect(new Set(gods)).toEqual(new Set(TEN_GODS));
    }
  });
});
