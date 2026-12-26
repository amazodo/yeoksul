/**
 * 주제별 카드 분포 (T5.3·T5.4): 고전 명조 250개와 자문 판정지 명조 24개를 학파 프로파일마다 판단해
 * 성격·적성(T5.3)과 재물·관계·건강 관리(T5.4) 카드가 몇 장씩 맞는지 센다.
 * 성격·적성은 빈 주제(맞는 카드 0장)가 없어야 하고, 재물·관계·건강은 빈 주제 수를 기록한다.
 * 수치는 T7.4 기본값으로 다시 쟀다 (T7.4 이전: 빈 재물 126·관계 162, 올해 운 빈 294·보류 412. docs/tasks/T7.4-defaults.md).
 */
import { listSchoolProfiles, type RuleCard } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import { luckFacts, luckInteractionOf } from '../luck/interaction';
import { seunOf } from '../luck/seun';
import type { FourPillars } from '../types/pillars';
import { analyzeChart } from './analyze';
import { loadClassicalCharts } from './classical-charts.fixture';
import { chartFacts } from './facts';
import { profileJudgmentOf } from './profile-comparison';
import { q3SheetCases } from './q3-sheet.fixture';
import { matchRuleCards } from './rule-match';

const TOPICS = ['personality', 'career', 'wealth', 'relationship', 'health'] as const;
type Topic = (typeof TOPICS)[number];

/** 주제 태그가 붙은 원국 카드 (올해 운 카드는 year 태그가 있어 빼고, 아래 T5.5 분포에서 본다) */
function cardsTagged(topic: Topic): RuleCard[] {
  return listRuleCards().filter(
    (card) => card.then.tags.includes(topic) && !card.then.tags.includes('year'),
  );
}

const TOPIC_CARDS = Object.fromEntries(
  TOPICS.map((topic): [Topic, RuleCard[]] => [topic, cardsTagged(topic)]),
) as Record<Topic, RuleCard[]>;

/** 명조 × 프로파일마다 원국과 판단, 원국 사실 (프로파일 순서대로, 프로파일마다 274개) */
function chartContexts() {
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
      return { pillars, profile, judgment, facts };
    }),
  );
}

/** 명조 × 프로파일마다 주제별로 맞은 카드 id */
function matchedByTopic(): Record<Topic, string[]>[] {
  return chartContexts().map(({ facts }) => {
    const ids = (topic: Topic) => matchRuleCards(TOPIC_CARDS[topic], facts).map((card) => card.id);
    return Object.fromEntries(TOPICS.map((topic) => [topic, ids(topic)])) as Record<
      Topic,
      string[]
    >;
  });
}

/** 올해 운 카드 (T5.5) */
const YEAR_CARDS = listRuleCards().filter((card) => card.id.startsWith('year-'));

/** 분포를 보는 해: 이 TASK를 한 해(2026)와 다음 해 */
const SAMPLE_YEARS = [2026, 2027] as const;

/** 명조 × 프로파일 × 해마다 올해 운 카드 (대운 없이 세운만, 교운 없음) */
function yearReadings() {
  return chartContexts().flatMap(({ pillars, profile, judgment, facts }) =>
    SAMPLE_YEARS.map((year) => {
      const eokbu = judgment.yongsin.eokbu;
      const variant = profile.tableVariants['branch-destructions'];
      const interaction = luckInteractionOf(pillars, seunOf(year).ganji, eokbu, variant);
      const ids = (withYear: boolean) =>
        matchRuleCards(
          YEAR_CARDS,
          luckFacts(facts, interaction, null, withYear ? { handover: false } : null),
        ).map((card) => card.id);
      return { held: eokbu.status !== 'decided', ids: ids(true), withoutYear: ids(false) };
    }),
  );
}

/** 값마다 나온 횟수 (키 순서 고정) */
function tally(values: readonly (string | number)[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const value of [...values].sort()) counts[String(value)] = (counts[String(value)] ?? 0) + 1;
  return counts;
}

describe('주제별 카드 분포 (T5.3·T5.4)', () => {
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

  it('두 프로파일이 다른 재물·관계 카드를 주는 명조 수 (강약·억부 역할 차이, FR-INT-07)', () => {
    const half = contexts.length / listSchoolProfiles().length;
    const differIn = (topic: Topic) =>
      contexts
        .slice(0, half)
        .filter(
          (context, index) => context[topic].join() !== contexts[half + index]?.[topic].join(),
        ).length;
    expect({ wealth: differIn('wealth'), relationship: differIn('relationship') })
      .toMatchInlineSnapshot(`
        {
          "relationship": 0,
          "wealth": 0,
        }
      `);
  });

  it('재물·관계·건강 관리: 맞는 카드가 없는 명조 × 프로파일 수 (T5.4는 빈 주제를 막지 않고 기록한다)', () => {
    const empty = (topic: Topic) =>
      contexts.filter((context) => context[topic].length === 0).length;
    expect({
      wealth: empty('wealth'),
      relationship: empty('relationship'),
      health: empty('health'),
    }).toMatchInlineSnapshot(`
      {
        "health": 42,
        "relationship": 170,
        "wealth": 58,
      }
    `);
  });

  it('한 사주에 맞는 성격 카드 수의 분포', () => {
    expect(tally(contexts.map((context) => context.personality.length))).toMatchInlineSnapshot(`
      {
        "1": 110,
        "2": 334,
        "3": 94,
        "4": 10,
      }
    `);
  });

  it('카드별로 맞은 횟수 (모든 카드가 한 번 이상 맞는다)', () => {
    const counts = tally(contexts.flatMap((context) => TOPICS.flatMap((topic) => context[topic])));
    for (const topic of TOPICS) {
      for (const card of TOPIC_CARDS[topic]) expect(counts[card.id], card.id).toBeGreaterThan(0);
    }
    expect(counts).toMatchInlineSnapshot(`
      {
        "career-gyeokguk-geollok": 84,
        "career-gyeokguk-inseong": 76,
        "career-gyeokguk-jaeseong": 78,
        "career-gyeokguk-jeonggwan": 52,
        "career-gyeokguk-pyeongwan": 57,
        "career-gyeokguk-sanggwan": 106,
        "career-gyeokguk-siksin": 33,
        "career-gyeokguk-yangin": 62,
        "health-element-crowded": 232,
        "health-elements-balanced": 30,
        "health-strength-tilted": 244,
        "personality-day-master-earth": 84,
        "personality-day-master-fire": 142,
        "personality-day-master-metal": 104,
        "personality-day-master-water": 88,
        "personality-day-master-wood": 130,
        "personality-elements-balanced": 30,
        "personality-fire-fierce": 10,
        "personality-metal-meets-water": 42,
        "personality-ten-god-bigeop": 112,
        "personality-ten-god-bigeop-steady": 24,
        "personality-ten-god-gwanseong": 82,
        "personality-ten-god-inseong": 78,
        "personality-ten-god-jaeseong": 60,
        "personality-ten-god-siksang": 96,
        "personality-water-gentle": 18,
        "relationship-spouse-palace-clashed": 34,
        "relationship-spouse-palace-clashed-neutral": 40,
        "relationship-spouse-palace-clashed-unneeded": 26,
        "relationship-spouse-palace-favorable": 112,
        "relationship-spouse-palace-hurting": 14,
        "relationship-spouse-palace-officer": 30,
        "relationship-spouse-palace-rob": 36,
        "relationship-spouse-palace-unfavorable": 122,
        "relationship-spouse-palace-wealth": 30,
        "wealth-heavy-weak-self": 50,
        "wealth-hidden-strong": 16,
        "wealth-light-output": 132,
        "wealth-light-output-weak": 172,
        "wealth-output-flow": 112,
        "wealth-output-heavy-weak": 38,
        "wealth-pair-weak-alone": 2,
        "wealth-pair-weak-helped": 14,
        "wealth-rivals": 84,
        "wealth-strong-self": 34,
      }
    `);
  });
});

describe('올해 운 카드 분포 (T5.5): 548건 × 2026·2027년 세운', () => {
  const readings = yearReadings();
  // 운 역할(용신·기신 쪽)에 기대는 카드: 억부 보류면 역할이 none이라 맞지 않는다
  const roleCards = new Set(
    YEAR_CARDS.filter((card) => /favorable|caution|rivals/u.test(card.id)).map((card) => card.id),
  );

  it('세운을 올해 운으로 볼 때만 맞고, 억부 보류 판단에는 역할 카드가 맞지 않는다 (T4.9)', () => {
    expect(readings).toHaveLength(1096);
    expect(readings.filter((reading) => reading.withoutYear.length > 0)).toEqual([]);
    const heldRole = readings.filter(
      (reading) => reading.held && reading.ids.some((id) => roleCards.has(id)),
    );
    expect(heldRole).toEqual([]);
  });

  it('카드별로 맞은 횟수와 한 장도 맞지 않는 건수 (교운 카드는 대운이 있어야 해서 여기서는 0)', () => {
    expect({
      empty: readings.filter((reading) => reading.ids.length === 0).length,
      emptyHeld: readings.filter((reading) => reading.held && reading.ids.length === 0).length,
      held: readings.filter((reading) => reading.held).length,
      ...tally(readings.flatMap((reading) => reading.ids)),
    }).toMatchInlineSnapshot(`
      {
        "empty": 232,
        "emptyHeld": 166,
        "held": 324,
        "year-career-officer-caution": 42,
        "year-career-officer-favorable": 76,
        "year-career-output-caution": 130,
        "year-career-output-favorable": 126,
        "year-career-seal-caution": 74,
        "year-career-seal-favorable": 98,
        "year-health-crowded": 150,
        "year-health-fills": 284,
        "year-relationship-combination": 76,
        "year-relationship-day-clash": 30,
        "year-relationship-day-clash-neutral": 18,
        "year-relationship-day-clash-unneeded": 24,
        "year-relationship-peer-favorable": 114,
        "year-wealth-caution": 104,
        "year-wealth-favorable": 66,
        "year-wealth-rivals": 60,
      }
    `);
  });
});
