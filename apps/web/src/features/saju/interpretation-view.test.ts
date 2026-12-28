/**
 * 결과 화면의 주제별 풀이 재료 (T5.7·T5.8): 주제 차례와 올해 운, 근거 카드(제목·자료 ID),
 * 빈 주제 안내 문장이 표현 검사를 통과하는지.
 */
import { calculateSaju, NATAL_TOPICS, TOPIC_TITLES, type BirthInput } from '@yeoksul/engine';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import {
  emptyTopicNote,
  evidenceCardsOf,
  interpretationOf,
  relationshipTopicOf,
  topicHeadingOf,
  topicLabelOf,
  YEAR_TOPIC_HINT,
} from './interpretation-view';

/** e2e 기본 입력과 같은 1990-05-15 14:30 여자 종로 */
const SAMPLE: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};

/** 2026-12-25 정오(한국) */
const NOW = { epochMilliseconds: Date.UTC(2026, 11, 25, 3) };

/** 결과 화면과 같은 계산 결과 */
function resultOf(input: BirthInput) {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

describe('궁합의 관계 문단 (T10.5)', () => {
  it('결과 화면의 관계 문단과 같고, 성별이 null이면 배우자 별을 읽지 않는다', () => {
    const result = resultOf(SAMPLE);
    for (const spouseStar of [true, false]) {
      const shown = interpretationOf(SAMPLE, result, NOW, 'expert', undefined, spouseStar);
      expect(relationshipTopicOf(result, 'expert', spouseStar ? SAMPLE.sex : null)).toEqual(
        shown.find((topic) => topic.topic === 'relationship'),
      );
    }
  });

  it('쉬운 모드에서 학파 차이 문장만 남으면 비운다 (전문가 모드는 그대로)', () => {
    const result = resultOf(SAMPLE);
    const expert = relationshipTopicOf(result, 'expert', null);
    expect(expert?.sentences.map((sentence) => sentence.role)).toEqual(['school']);
    expect(relationshipTopicOf(result, 'easy', null)?.sentences).toEqual([]);
  });
});

describe('주제별 풀이 재료', () => {
  it('관계 배우자 별: 켜면 성별로 남명 재성·여명 관성 카드를 더하고, 끄면 일지 카드만 본다 (T8.4)', () => {
    const idsOf = (input: BirthInput, spouseStar: boolean) => [
      ...new Set(
        interpretationOf(input, resultOf(input), NOW, 'expert', undefined, spouseStar)
          .find((topic) => topic.topic === 'relationship')
          ?.sentences.flatMap((sentence) => sentence.cardIds),
      ),
    ];
    // 1986-07-04 18:00 종로: 丙寅 甲午 己酉 癸酉 (T8.2 B2-20). 甲이 투출하고 寅에 뿌리를 둔 관성
    const female: BirthInput = {
      ...SAMPLE,
      date: { calendar: 'solar', year: 1986, month: 7, day: 4 },
      time: { known: true, hour: 18, minute: 0 },
    };
    const male: BirthInput = { ...female, sex: 'male' };
    const off = idsOf(female, false);
    expect(off.some((id) => id.startsWith('relationship-spouse-star'))).toBe(false);
    expect(idsOf(male, false)).toEqual(off);
    expect({ female: idsOf(female, true), male: idsOf(male, true), off }).toMatchInlineSnapshot(`
      {
        "female": [
          "relationship-spouse-palace-unfavorable",
          "relationship-spouse-star-mixed",
          "relationship-spouse-star-officer-favorable",
        ],
        "male": [
          "relationship-spouse-palace-unfavorable",
          "relationship-spouse-star-wealth-unfavorable",
        ],
        "off": [
          "relationship-spouse-palace-unfavorable",
        ],
      }
    `);
  });

  it('화면에서 근거를 숨겨도 모든 문장은 자료가 있는 카드에서 나온다 (M5 근거 100%, T17.1)', () => {
    const sourced = new Set(
      listRuleCards()
        .filter((card) => card.sources.length > 0)
        .map((card) => card.id),
    );
    const inputs = Array.from({ length: 120 }, (_, index): BirthInput => {
      const date = {
        calendar: 'solar' as const,
        year: 1950 + (index % 60),
        month: 1 + (index % 12),
      };
      return { ...SAMPLE, date: { ...date, day: 1 + (index % 28) } };
    });
    const sentences = inputs.flatMap((input) =>
      interpretationOf(input, resultOf(input), NOW, 'expert').flatMap((topic) => topic.sentences),
    );
    expect(sentences.length).toBeGreaterThan(1_000);
    const unbacked = sentences.filter(
      ({ cardIds }) => cardIds.length === 0 || !cardIds.every((id) => sourced.has(id)),
    );
    expect(unbacked).toEqual([]);
  });

  it('쉬운 모드는 보는 법에 따라 다르다는 안내만 남은 주제를 비운다 (T17.1)', () => {
    const topics = interpretationOf(SAMPLE, resultOf(SAMPLE), NOW, 'easy');
    expect(topics.find((topic) => topic.topic === 'relationship')?.sentences).toEqual([]);
    const expert = interpretationOf(SAMPLE, resultOf(SAMPLE), NOW, 'expert');
    expect(expert.find((topic) => topic.topic === 'relationship')?.sentences).toHaveLength(1);
  });

  it('원국 다섯 주제 다음에 올해 운(지금 사주 연도)이 온다', () => {
    const topics = interpretationOf(SAMPLE, resultOf(SAMPLE), NOW, 'easy');
    expect(topics.map((topic) => topic.topic)).toEqual([...NATAL_TOPICS, 'year']);
    expect(topics.at(-1)?.year).toBe(2026);
    expect(topics.find((topic) => topic.topic === 'personality')?.sentences.length).toBeGreaterThan(
      0,
    );
  });

  it('전문가 모드는 문장 수를 줄이지 않는다', () => {
    const easy = interpretationOf(SAMPLE, resultOf(SAMPLE), NOW, 'easy');
    const expert = interpretationOf(SAMPLE, resultOf(SAMPLE), NOW, 'expert');
    expect(expert.every((topic) => topic.omittedCardIds.length === 0)).toBe(true);
    expect(expert.flatMap((t) => t.sentences).length).toBeGreaterThanOrEqual(
      easy.flatMap((t) => t.sentences).length,
    );
  });

  it('근거 카드는 처음 나온 차례로 한 번씩, 제목과 자료 ID를 가진다', () => {
    const topics = interpretationOf(SAMPLE, resultOf(SAMPLE), NOW, 'expert');
    const ids = topics.flatMap((topic) => topic.sentences.flatMap((sentence) => sentence.cardIds));
    const cards = evidenceCardsOf([...ids, ...ids, 'no-such-card']);
    expect(cards.map((card) => card.id)).toEqual([...new Set(ids)]);
    expect(cards.every((card) => card.title.length > 0 && card.citations.includes('DV-'))).toBe(
      true,
    );
  });

  it('빈 주제 안내는 표현 검사를 통과한다 (경고 포함)', () => {
    const notes = [...NATAL_TOPICS, 'year' as const].map((topic) =>
      emptyTopicNote(topic, TOPIC_TITLES[topic]),
    );
    notes.push(emptyTopicNote('year', '2027년 운', 2027), YEAR_TOPIC_HINT);
    expect(notes.flatMap((note) => checkSentence(note, 'user'))).toEqual([]);
    expect(notes[2]).toContain('재물');
    // 비어 있는 것이 좋고 나쁨이 아님을 밝히고 (T7.5 RV-025), 운은 그해 들어오는 기운을 먼저 적는다 (RV-026).
    // 세운·천간·지지·원국·규칙 카드 같은 낱말 없이 읽히게 (T8.5 RV-051)
    expect(notes[2]).toContain('좋거나 나쁘다는 뜻은 아니에요');
    expect(notes.at(-2)).toBe(
      "2027년(丁未)은 화(火)·토(土) 기운이 들어오는 해예요. 2027년 운에는 이 사주에 맞춰 따로 짚어 드릴 풀이가 없어요. 좋거나 나쁜 해라는 뜻은 아니에요. '운의 흐름' 칸에서 그해 기운이 내 사주와 어떻게 만나는지 볼 수 있어요.",
    );
    expect(notes.at(-2)).not.toMatch(/세운|천간|지지|원국|규칙 카드/u);
  });
});

describe('고른 세운 연도의 운 문단 (T6.2)', () => {
  it('고른 해로 운 문단을 다시 조립하고, 원국 다섯 주제는 그대로다', () => {
    const result = resultOf(SAMPLE);
    const current = interpretationOf(SAMPLE, result, NOW, 'easy');
    const next = interpretationOf(SAMPLE, result, NOW, 'easy', 2028);
    expect(next.at(-1)?.year).toBe(2028);
    expect(next.slice(0, -1)).toEqual(current.slice(0, -1));
    // e2e(연도를 바꾸면 운 문단이 바뀜)의 전제: 기본 입력은 2026·2028년 문장이 다르다
    // (2027년은 문장 글이 2026년과 같고 카드 ID만 다르다)
    const texts = (topics: typeof current) => topics.at(-1)?.sentences.map((s) => s.text);
    expect(texts(next)).not.toEqual(texts(current));
    expect(texts(next)?.length).toBeGreaterThan(0);
  });

  it('제목: 지금 연도는 올해 운(연도), 다른 해는 그해 운', () => {
    const year = { topic: 'year' as const, title: '올해 운', year: 2026 };
    const natal = { topic: 'personality' as const, title: '성격', year: null };
    expect(topicHeadingOf(year, 2026)).toBe('올해 운 (2026년)');
    expect(topicHeadingOf({ ...year, year: 2027 }, 2026)).toBe('2027년 운');
    expect(topicLabelOf({ ...year, year: 2027 }, 2026)).toBe('2027년 운');
    expect(topicHeadingOf(natal, 2026)).toBe('성격');
    expect(topicHeadingOf(year, null)).toBe('2026년 운');
  });
});
