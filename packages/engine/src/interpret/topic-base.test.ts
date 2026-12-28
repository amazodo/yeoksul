/** 주제의 기본 풀이를 고르는 사실 (T17.5): 갈래의 경계와, 규칙 카드와 어긋나지 않는지 */
import type { RuleFacts } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import { analyzeChart } from '../chart/analyze';
import { ganjiOf, loadClassicalCharts } from '../chart/classical-charts.fixture';
import { chartFacts } from '../chart/facts';
import { matchRuleCards } from '../chart/rule-match';
import type { FourPillars } from '../types/pillars';

import { topicBaseFactsOf } from './topic-base';

const CHARTS = [...loadClassicalCharts().charts.values()].map((pillars) => ({
  pillars,
  facts: chartFacts(pillars, analyzeChart(pillars)),
}));

/** 庚午 辛巳 庚辰 癸未: 시각을 아는 원국 */
const PILLARS: FourPillars = {
  year: ganjiOf('庚午'),
  month: ganjiOf('辛巳'),
  day: ganjiOf('庚辰'),
  hour: ganjiOf('癸未'),
};
const FACTS = chartFacts(PILLARS, analyzeChart(PILLARS));

/** 오행의 수와 강약만 바꾼 사실 */
function factsWith(
  [wood, fire, earth, metal, water]: readonly [number, number, number, number, number],
  strength: RuleFacts['chart.dayMaster.strength'],
): RuleFacts {
  return {
    ...FACTS,
    'chart.elements.wood': wood,
    'chart.elements.fire': fire,
    'chart.elements.earth': earth,
    'chart.elements.metal': metal,
    'chart.elements.water': water,
    'chart.dayMaster.strength': strength,
  };
}

describe('기본 풀이를 고르는 사실', () => {
  it('재성은 없음 / 하나나 둘 / 셋 이상으로 나누고 강약을 함께 돌려준다', () => {
    const amountWith = (count: number) =>
      topicBaseFactsOf(PILLARS, { ...FACTS, 'chart.tenGodGroups.jaeseong': count }).wealth.amount;
    expect([0, 1, 2, 3, 4].map(amountWith)).toEqual(['none', 'some', 'some', 'many', 'many']);
    expect(topicBaseFactsOf(PILLARS, FACTS).wealth.strength).toBe(
      FACTS['chart.dayMaster.strength'],
    );
  });

  it('관계는 일지 본기의 십신이다 (庚 일간의 辰은 편인)', () => {
    expect(topicBaseFactsOf(PILLARS, FACTS).spouse).toBe('pyeonin');
  });

  it('건강은 가장 많은 오행을 보고, 수가 같으면 태어난 달의 오행을 앞세운다', () => {
    const patternOf = (facts: RuleFacts) => topicBaseFactsOf(PILLARS, facts).health.pattern;
    expect(patternOf(factsWith([4, 1, 1, 1, 1], 'weak'))).toBe('wood');
    expect(patternOf(factsWith([1, 3, 0, 3, 1], 'strong'))).toBe('fire');
    // 달(巳, 불)이 많지 않으면 달에서 흘러가는 차례로 가까운 쪽
    expect(patternOf(factsWith([3, 0, 1, 3, 1], 'strong'))).toBe('metal');
  });

  it('고르다고 보는 것은 강약이 고르고 크게 앞선 오행이 없을 때뿐이다', () => {
    const patternOf = (facts: RuleFacts) => topicBaseFactsOf(PILLARS, facts).health.pattern;
    expect(patternOf(factsWith([1, 3, 2, 1, 1], 'balanced'))).toBe('even');
    expect(patternOf(factsWith([1, 3, 2, 1, 1], 'weak'))).toBe('fire');
    expect(patternOf(factsWith([2, 3, 2, 1, 0], 'balanced'))).toBe('fire');
    expect(patternOf(factsWith([2, 2, 2, 2, 0], 'balanced'))).toBe('even');
  });

  it('빈 오행은 두드러진 기운이 흘러가는 차례로 둘까지, 시각을 모르면 말하지 않는다', () => {
    const facts = factsWith([0, 5, 0, 3, 0], 'weak');
    expect(topicBaseFactsOf(PILLARS, facts).health.missing).toEqual(['earth', 'water']);
    const noHour: FourPillars = { ...PILLARS, hour: null };
    expect(topicBaseFactsOf(noHour, facts).health.missing).toEqual([]);
  });
});

describe('고전 명조 전수', () => {
  it("건강의 '고르다'가 규칙 카드의 '치우쳤다'와 함께 나오지 않는다", () => {
    const cards = listRuleCards().filter((card) => card.id.startsWith('health-'));
    for (const { pillars, facts } of CHARTS) {
      const { pattern } = topicBaseFactsOf(pillars, facts).health;
      const ids = matchRuleCards(cards, facts).map((card) => card.id);
      if (pattern === 'even') expect(ids).not.toContain('health-strength-tilted');
      else expect(ids).not.toContain('health-elements-balanced');
    }
  });

  it('갈래가 한쪽으로 몰리지 않는다', () => {
    const bases = CHARTS.map(({ pillars, facts }) => topicBaseFactsOf(pillars, facts));
    const wealth = new Set(bases.map((base) => `${base.wealth.amount} ${base.wealth.strength}`));
    expect(wealth.size).toBeGreaterThanOrEqual(7);
    expect(new Set(bases.map((base) => base.spouse)).size).toBe(10);
    expect(new Set(bases.map((base) => base.health.pattern)).size).toBeGreaterThanOrEqual(5);
  });
});
