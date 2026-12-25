/**
 * 결과 화면의 주제별 풀이 재료 (T5.7·T5.8): 주제 차례와 올해 운, 근거 카드(제목·자료 ID),
 * 빈 주제 안내 문장이 표현 검사를 통과하는지.
 */
import { calculateSaju, NATAL_TOPICS, TOPIC_TITLES, type BirthInput } from '@yeoksul/engine';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { emptyTopicNote, evidenceCardsOf, interpretationOf } from './interpretation-view';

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

describe('주제별 풀이 재료', () => {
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
    expect(notes.flatMap((note) => checkSentence(note, 'user'))).toEqual([]);
    expect(notes[2]).toContain('재물');
  });
});
