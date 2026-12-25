/**
 * 성격·적성 카드 분포 (T5.3): 고전 명조 250개와 자문 판정지 명조 24개를 학파 프로파일마다 판단해
 * 성격 카드와 적성·직업 카드가 몇 장씩 맞는지 센다. 빈 주제(맞는 카드 0장)가 없어야 한다.
 */
import { listSchoolProfiles, type RuleCard } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import type { FourPillars } from '../types/pillars';
import { analyzeChart } from './analyze';
import { loadClassicalCharts } from './classical-charts.fixture';
import { chartFacts } from './facts';
import { profileJudgmentOf } from './profile-comparison';
import { q3SheetCases } from './q3-sheet.fixture';
import { matchRuleCards } from './rule-match';

const TOPICS = ['personality', 'career'] as const;
type Topic = (typeof TOPICS)[number];

/** 주제 태그가 붙은 카드 */
function cardsTagged(topic: Topic): RuleCard[] {
  return listRuleCards().filter((card) => card.then.tags.includes(topic));
}

const TOPIC_CARDS: Record<Topic, RuleCard[]> = {
  personality: cardsTagged('personality'),
  career: cardsTagged('career'),
};

/** 명조 × 프로파일마다 주제별로 맞은 카드 id */
function matchedByTopic(): Record<Topic, string[]>[] {
  const charts: FourPillars[] = [
    ...loadClassicalCharts().charts.values(),
    ...q3SheetCases().map((item) => item.pillars),
  ];
  return listSchoolProfiles().flatMap((profile) =>
    charts.map((pillars) => {
      const judgment = profileJudgmentOf(pillars, profile);
      const facts = chartFacts(
        pillars,
        analyzeChart(pillars),
        judgment.strength,
        judgment.yongsin,
        judgment.gyeokguk,
      );
      const ids = (topic: Topic) =>
        matchRuleCards(TOPIC_CARDS[topic], facts).map((card) => card.id);
      return { personality: ids('personality'), career: ids('career') };
    }),
  );
}

/** 값마다 나온 횟수 (키 순서 고정) */
function tally(values: readonly (string | number)[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const value of [...values].sort()) counts[String(value)] = (counts[String(value)] ?? 0) + 1;
  return counts;
}

describe('성격·적성 카드 분포 (T5.3)', () => {
  const contexts = matchedByTopic();

  it('명조 274개 × 프로파일 2 = 548건 모두 성격 카드 1장 이상, 적성 카드 정확히 1장 (빈 주제 0건)', () => {
    expect(contexts).toHaveLength(548);
    expect(contexts.filter((context) => context.personality.length === 0)).toEqual([]);
    expect(contexts.filter((context) => context.career.length !== 1)).toEqual([]);
  });

  it('두 프로파일이 다른 적성 카드를 주는 명조 수 (격국 취격 순서 차이, FR-INT-07)', () => {
    const half = contexts.length / listSchoolProfiles().length;
    const differ = contexts
      .slice(0, half)
      .filter((context, index) => context.career[0] !== contexts[half + index]?.career[0]);
    expect(differ.length).toMatchInlineSnapshot(`2`);
  });

  it('한 사주에 맞는 성격 카드 수의 분포', () => {
    expect(tally(contexts.map((context) => context.personality.length))).toMatchInlineSnapshot(`
      {
        "1": 52,
        "2": 360,
        "3": 126,
        "4": 10,
      }
    `);
  });

  it('카드별로 맞은 횟수 (모든 카드가 한 번 이상 맞는다)', () => {
    const counts = tally(
      contexts.flatMap((context) => [...context.personality, ...context.career]),
    );
    for (const topic of TOPICS) {
      for (const card of TOPIC_CARDS[topic]) expect(counts[card.id], card.id).toBeGreaterThan(0);
    }
    expect(counts).toMatchInlineSnapshot(`
      {
        "career-gyeokguk-inseong": 74,
        "career-gyeokguk-jaeseong": 80,
        "career-gyeokguk-jeonggwan": 52,
        "career-gyeokguk-pyeongwan": 55,
        "career-gyeokguk-rok-in": 148,
        "career-gyeokguk-sanggwan": 106,
        "career-gyeokguk-siksin": 33,
        "personality-day-master-earth": 84,
        "personality-day-master-fire": 142,
        "personality-day-master-metal": 104,
        "personality-day-master-water": 88,
        "personality-day-master-wood": 130,
        "personality-elements-balanced": 120,
        "personality-fire-fierce": 10,
        "personality-metal-meets-water": 42,
        "personality-ten-god-bigeop": 136,
        "personality-ten-god-gwanseong": 82,
        "personality-ten-god-inseong": 78,
        "personality-ten-god-jaeseong": 60,
        "personality-ten-god-siksang": 96,
        "personality-water-gentle": 18,
      }
    `);
  });
});
