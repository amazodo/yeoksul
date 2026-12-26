import { NO_LUCK_FACTS, type Condition } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { analyzeChart } from './analyze';
import { chartFacts } from './facts';
import { conditionHolds, matchRuleCards } from './rule-match';

/** '庚午' → 간지 */
function g(text: string): Ganji {
  const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 연·월·일·시 간지 (시는 모르면 null) */
function pillarsOf(year: string, month: string, day: string, hour: string | null): FourPillars {
  return { year: g(year), month: g(month), day: g(day), hour: hour === null ? null : g(hour) };
}

/** 원국 구조 카드 (chart-structure 묶음, T2.8). 용신 비교 카드(T3.8)는 yongsin-comparison.test.ts */
const CHART_STRUCTURE_CARDS = listRuleCards().filter((card) =>
  card.then.tags.includes('chart-structure'),
);

/** 원국에서 걸리는 원국 구조 규칙 카드 ID */
function matchedIds(pillars: FourPillars): string[] {
  const facts = chartFacts(pillars, analyzeChart(pillars));
  return matchRuleCards(CHART_STRUCTURE_CARDS, facts).map((card) => card.id);
}

describe('chartFacts: 규칙 카드 사실 값 (T2.8)', () => {
  it('乙 일간 庚申 戊寅 乙亥 庚辰: 오행은 겉 8글자, 십신 묶음은 일간 뺀 7글자(지지 정기)', () => {
    const pillars = pillarsOf('庚申', '戊寅', '乙亥', '庚辰');
    expect(chartFacts(pillars, analyzeChart(pillars))).toEqual({
      'chart.hourKnown': true,
      'chart.dayMaster.element': 'wood',
      // 寅월 乙 일간: 寅 본기 甲이 겁재라 투간이 없으면 월겁이지만 (T5.3), 여기 戊가 투간해 정재격이다
      'chart.gyeokguk': 'jeongjae',
      // 일지 亥: 정기 壬이 乙의 정인, 원국 억부에서 수(水)는 한신, 巳가 없어 충 없음 (T5.4)
      'chart.dayBranch.tenGod': 'jeongin',
      'chart.dayBranch.role': 'hansin',
      'chart.dayBranch.clashed': false,
      'chart.spouseStar.kind': 'none',
      'chart.spouseStar.role': 'none',
      // 寅월 녹왕 5 + 亥 장생 2.5 + 辰 여기 1.5 = 9 대 庚·戊·庚 3 + 申 2 + 辰 2 = 7 → 0.5625
      'chart.dayMaster.strength': 'strong',
      // 억부는 비겁이 센 신강이라 금(관성), 조후(乙 寅월)는 丙: 화는 억부의 구신이라 부딪힘 (T3.8)
      'chart.yongsin.relation': 'conflict',
      'chart.elements.wood': 2,
      'chart.elements.fire': 0,
      'chart.elements.earth': 2,
      'chart.elements.metal': 3,
      'chart.elements.water': 1,
      // 庚·申·庚 정관, 戊·辰 정재, 寅(甲) 겁재, 亥(壬) 정인
      'chart.tenGodGroups.bigeop': 1,
      'chart.tenGodGroups.siksang': 0,
      'chart.tenGodGroups.jaeseong': 2,
      'chart.tenGodGroups.gwanseong': 3,
      'chart.tenGodGroups.inseong': 1,
      // 원국만 볼 때 운 사실은 비어 있다 (T4.7)
      ...NO_LUCK_FACTS,
    });
  });

  it('시각을 모르면 6글자·5글자로 센다', () => {
    const pillars = pillarsOf('庚申', '戊寅', '乙亥', null);
    const facts = chartFacts(pillars, analyzeChart(pillars));
    expect(facts['chart.hourKnown']).toBe(false);
    expect(facts['chart.elements.metal'] + facts['chart.elements.earth']).toBe(3);
    expect(facts['chart.tenGodGroups.gwanseong']).toBe(2);
  });
});

describe('원국 구조 규칙 카드가 걸리는 명조 (T2.8)', () => {
  it('관성 3글자(많음)와 화(火) 없음', () => {
    expect(matchedIds(pillarsOf('庚申', '戊寅', '乙亥', '庚辰'))).toEqual([
      'element-absent-fire',
      'ten-god-group-excess-gwanseong',
    ]);
  });

  it('수(水)가 몰린 명조: 수 많음, 목·화·토 없음, 비겁 많음, 재·관 없음', () => {
    expect(matchedIds(pillarsOf('壬子', '壬子', '壬子', '庚子'))).toEqual([
      'element-excess-water',
      'element-absent-wood',
      'element-absent-fire',
      'element-absent-earth',
      'ten-god-group-excess-bigeop',
      'ten-god-group-absent-jaeseong',
      'ten-god-group-absent-gwanseong',
    ]);
  });

  it('시각을 모르면 없음 카드는 걸리지 않는다', () => {
    expect(matchedIds(pillarsOf('庚申', '戊寅', '乙亥', null))).toEqual([]);
    expect(matchedIds(pillarsOf('壬子', '壬子', '壬子', null))).toEqual([
      'element-excess-water',
      'ten-god-group-excess-bigeop',
    ]);
  });
});

describe('conditionHolds: 조건 묶음과 비교', () => {
  const pillars = pillarsOf('庚申', '戊寅', '乙亥', '庚辰');
  const facts = chartFacts(pillars, analyzeChart(pillars));
  const check = (condition: Condition) => conditionHolds(condition, facts);

  it('all·any·not과 eq·neq·in·gte·lte', () => {
    expect(check({ fact: 'chart.dayMaster.element', op: 'in', value: ['wood', 'fire'] })).toBe(
      true,
    );
    expect(check({ fact: 'chart.dayMaster.element', op: 'neq', value: 'wood' })).toBe(false);
    expect(check({ fact: 'chart.elements.metal', op: 'lte', value: 2 })).toBe(false);
    expect(
      check({
        all: [
          { fact: 'chart.elements.metal', op: 'gte', value: 3 },
          { not: { fact: 'chart.hourKnown', op: 'eq', value: false } },
          {
            any: [
              { fact: 'chart.elements.fire', op: 'gte', value: 1 },
              { fact: 'chart.tenGodGroups.siksang', op: 'eq', value: 0 },
            ],
          },
        ],
      }),
    ).toBe(true);
  });

  it('등록되지 않은 사실은 오류', () => {
    expect(() => check({ fact: 'chart.strength', op: 'eq', value: 'weak' })).toThrow(
      '등록되지 않은 사실',
    );
  });
});
