/**
 * 배우자 별 (T8.4, RV-030·044): 남명 재성은 원국에 보일 때, 여명 관성은 明順(투출·통근·지나치지 않음)일 때만 읽는다.
 * 『滴天髓阐微』 「夫妻」 以财为妻, 「女命章」 局中官星明顺 (DV-D33).
 */
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { analyzeChart } from './analyze';
import { chartFacts } from './facts';
import { SPOUSE_OFFICER_MAX_COUNT, spouseStarOf } from './spouse-star';

/** 간지 두 글자 → 간지 */
function g(text: string): Ganji {
  const index = ganjiIndex(text.charAt(0) as Ganji['stem'], text.charAt(1) as Ganji['branch']);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 네 기둥 (시주 빈 문자열이면 모름) */
function chart(year: string, month: string, day: string, hour: string): FourPillars {
  return { year: g(year), month: g(month), day: g(day), hour: hour === '' ? null : g(hour) };
}

/** 성별마다 읽은 배우자 별 */
function starsOf(...pillars: [string, string, string, string]) {
  const analysis = analyzeChart(chart(...pillars));
  return { male: spouseStarOf(analysis, 'male'), female: spouseStarOf(analysis, 'female') };
}

describe('배우자 별 고르기', () => {
  it('성별을 쓰지 않으면(계산 설정에서 끔) 읽지 않는다', () => {
    expect(spouseStarOf(analyzeChart(chart('丙寅', '甲午', '己酉', '癸酉')), null)).toBe('none');
  });

  it('남명 재성은 원국에 보일 때만 읽는다 (없다고 읽지 않음): 丙 일간에 金이 없으면 none', () => {
    expect(starsOf('丙寅', '甲午', '己酉', '癸酉').male).toBe('jaeseong');
    expect(starsOf('丙午', '甲午', '丙午', '甲午').male).toBe('none');
  });

  it('여명 관성은 투출·통근해야 읽는다: 甲 일간에 申의 庚만 있고 천간에 없으면 none', () => {
    expect(starsOf('丙寅', '甲午', '己酉', '癸酉').female).toBe('gwanseong');
    expect(starsOf('丙申', '丙申', '甲子', '').female).toBe('none');
  });

  it(`여명 관성이 ${String(SPOUSE_OFFICER_MAX_COUNT)}글자를 넘으면 너무 왕해(官星太旺) 읽지 않는다: 甲 일간 庚申 庚辰 甲申 庚午`, () => {
    expect(starsOf('庚申', '庚辰', '甲申', '庚午')).toEqual({ male: 'jaeseong', female: 'none' });
  });
});

describe('규칙 카드 사실 (chart.spouseStar.*)', () => {
  it('별 오행의 억부 역할: 己 일간 丙寅 甲午 己酉 癸酉 — 남명 재성 水는 기신, 여명 관성 木은 희신, 일지 酉 金은 구신', () => {
    const pillars = chart('丙寅', '甲午', '己酉', '癸酉');
    const factsOf = (sex: 'male' | 'female' | null) =>
      chartFacts(pillars, analyzeChart(pillars), undefined, undefined, undefined, sex);
    expect(factsOf('male')).toMatchObject({
      'chart.spouseStar.kind': 'jaeseong',
      'chart.spouseStar.role': 'gisin',
      'chart.dayBranch.role': 'gusin',
    });
    expect(factsOf('female')).toMatchObject({
      'chart.spouseStar.kind': 'gwanseong',
      'chart.spouseStar.role': 'huisin',
    });
    expect(factsOf(null)).toMatchObject({
      'chart.spouseStar.kind': 'none',
      'chart.spouseStar.role': 'none',
    });
  });
});
