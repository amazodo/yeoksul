import { HOUSE_ITEMS } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { HOUSE_QUESTIONS, houseEvidenceOf, houseNotesOf, houseReadingOf } from './house-view';

describe('집 살펴보기 화면의 재료', () => {
  it('물음의 답이 점 여덟을 한 번씩 모두 쓴다', () => {
    const values = HOUSE_QUESTIONS.flatMap(({ choices }) => choices.map((choice) => choice.value));
    expect(values.filter((value) => value !== 'none')).toEqual(HOUSE_ITEMS);
  });

  it('고른 답을 빈 점과 찬 점으로 나누고, 고르지 않은 물음은 뺀다', () => {
    const answers = {
      yard: 'yard-empty',
      size: 'size-empty',
      gate: 'gate-full',
      wall: 'none',
    } as const;
    const { empty, full } = houseReadingOf(answers, 'easy');
    expect(empty.map((point) => point.cardId)).toEqual(['house-size-empty', 'house-yard-empty']);
    expect(full.map((point) => point.cardId)).toEqual(['house-gate-full']);
    expect(houseReadingOf({}, 'easy')).toEqual({ empty: [], full: [] });
  });

  it('근거는 모두 『宅經』을 댄다', () => {
    const cards = houseEvidenceOf(houseNotesOf('expert'));
    expect(cards).toHaveLength(2);
    for (const card of cards) expect(card.citations).toContain('DV-D63');
  });
});
