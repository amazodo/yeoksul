/**
 * 주제별 카드 분포 (T5.3·T5.4): 고전 명조 250개와 자문 판정지 명조 24개를 학파 프로파일마다 판단해
 * 성격·적성(T5.3)과 재물·관계·건강 관리(T5.4) 카드가 몇 장씩 맞는지 센다.
 * 성격·적성은 빈 주제(맞는 카드 0장)가 없어야 하고, 재물·관계·건강은 빈 주제 수를 기록한다.
 * 수치는 T7.4 기본값으로 다시 쟀다 (T7.4 이전: 빈 재물 126·관계 162, 올해 운 빈 294·보류 412. docs/tasks/T7.4-defaults.md).
 * 아래 분포는 성별 없이(배우자 별 끔) 센다. 배우자 별(T8.4)은 맨 끝에서 남명·여명으로 따로 센다.
 */
import { listSchoolProfiles, type RuleCard } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import { luckFacts, luckInteractionOf } from '../luck/interaction';
import { seunOf } from '../luck/seun';
import type { Sex } from '../types/input';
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

/** 명조 × 프로파일마다 원국과 판단, 원국 사실 (프로파일 순서대로, 프로파일마다 274개). sex를 넘기면 배우자 별을 읽는다 */
function chartContexts(sex: Sex | null = null) {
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
        sex,
      );
      return { pillars, profile, judgment, facts };
    }),
  );
}

/** 명조 × 프로파일마다 주제별로 맞은 카드 id */
function matchedByTopic(sex: Sex | null = null): Record<Topic, string[]>[] {
  return chartContexts(sex).map(({ facts }) => {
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
        "relationship": 164,
        "wealth": 112,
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
    // 배우자 별 카드는 성별이 있어야 맞으므로 맨 끝에서 본다
    for (const topic of TOPICS) {
      for (const card of TOPIC_CARDS[topic].filter(
        (item) => !item.then.tags.includes('spouse-star'),
      ))
        expect(counts[card.id], card.id).toBeGreaterThan(0);
    }
    expect(counts).toMatchInlineSnapshot(`
      {
        "career-gyeokguk-geollok": 82,
        "career-gyeokguk-inseong": 76,
        "career-gyeokguk-jaeseong": 80,
        "career-gyeokguk-jeonggwan": 52,
        "career-gyeokguk-pyeongwan": 57,
        "career-gyeokguk-sanggwan": 106,
        "career-gyeokguk-siksin": 33,
        "career-gyeokguk-yangin": 38,
        "career-gyeokguk-yangin-no-officer": 24,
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
        "relationship-spouse-palace-clashed": 36,
        "relationship-spouse-palace-clashed-neutral": 38,
        "relationship-spouse-palace-clashed-unneeded": 26,
        "relationship-spouse-palace-favorable": 116,
        "relationship-spouse-palace-hurting": 14,
        "relationship-spouse-palace-officer": 30,
        "relationship-spouse-palace-rob": 34,
        "relationship-spouse-palace-unfavorable": 128,
        "relationship-spouse-palace-wealth": 30,
        "wealth-heavy-weak-self": 50,
        "wealth-hidden-strong": 16,
        "wealth-light-output": 132,
        "wealth-light-output-weak": 108,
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
        "empty": 282,
        "emptyHeld": 210,
        "held": 300,
        "year-career-officer-caution": 42,
        "year-career-officer-favorable": 76,
        "year-career-output-caution": 132,
        "year-career-output-favorable": 142,
        "year-career-seal-caution": 82,
        "year-career-seal-favorable": 94,
        "year-health-crowded": 150,
        "year-health-fills": 70,
        "year-relationship-combination": 76,
        "year-relationship-day-clash": 30,
        "year-relationship-day-clash-neutral": 18,
        "year-relationship-day-clash-unneeded": 24,
        "year-relationship-peer-favorable": 120,
        "year-wealth-caution": 104,
        "year-wealth-favorable": 66,
        "year-wealth-rivals": 64,
      }
    `);
  });
});

describe('관계 주제 배우자 별 (T8.4): 같은 548건을 남명·여명으로 본다', () => {
  const bySex = { male: matchedByTopic('male'), female: matchedByTopic('female') };
  const relationship = (sex: Sex) => bySex[sex].map((context) => context.relationship);

  it('관계 빈 주제: 배우자 별 끔 166 (위) → 남명·여명', () => {
    const empty = (sex: Sex) => relationship(sex).filter((ids) => ids.length === 0).length;
    expect({ male: empty('male'), female: empty('female') }).toMatchInlineSnapshot(`
      {
        "female": 156,
        "male": 130,
      }
    `);
  });

  it('배우자 별 카드별로 맞은 횟수 (모든 카드가 한 번 이상 맞는다)', () => {
    const starIds = (sex: Sex) =>
      relationship(sex).flatMap((ids) =>
        ids.filter((id) => id.startsWith('relationship-spouse-star')),
      );
    const counts = { male: tally(starIds('male')), female: tally(starIds('female')) };
    const stars = TOPIC_CARDS.relationship.filter((card) => card.then.tags.includes('spouse-star'));
    for (const card of stars) {
      const total = (counts.male[card.id] ?? 0) + (counts.female[card.id] ?? 0);
      expect(total, card.id).toBeGreaterThan(0);
    }
    expect(counts).toMatchInlineSnapshot(`
      {
        "female": {
          "relationship-spouse-star-mixed": 42,
          "relationship-spouse-star-officer-favorable": 76,
          "relationship-spouse-star-officer-unfavorable": 34,
        },
        "male": {
          "relationship-spouse-star-mixed": 118,
          "relationship-spouse-star-wealth-favorable": 114,
          "relationship-spouse-star-wealth-unfavorable": 138,
        },
      }
    `);
  });

  it('남명은 재성 카드만, 여명은 관성 카드만 맞는다', () => {
    const all = (sex: Sex) => relationship(sex).flat();
    expect(all('male').some((id) => id.includes('officer-'))).toBe(false);
    expect(all('female').some((id) => id.includes('wealth-'))).toBe(false);
  });
});
