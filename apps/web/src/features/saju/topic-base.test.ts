/** 주제의 기본 풀이 (T17.5): 어느 사주에나 재물·관계·건강 관리·고른 해의 운이 나온다 */
import { analyzeChart, calculateSaju, type BirthInput } from '@yeoksul/engine';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { luckContextOf } from './luck-view';
import { topicBaseOf, type TopicBase } from './topic-base';

/** e2e 표본과 같은 입력 (1990-05-15 14:30 여, 서울 종로구) */
const INPUT: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};

/** 입력의 운 맥락 */
function contextOf(input: BirthInput) {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error('계산 실패');
  return luckContextOf(outcome.result, analyzeChart(outcome.result.pillars));
}

const CONTEXT = contextOf(INPUT);

/** 기본 풀이의 모든 글 */
function textsOf(base: TopicBase | null): string[] {
  if (base === null) throw new Error('기본 풀이 없음');
  const { headline, paragraphs, areas, tip } = base;
  return [headline, ...paragraphs, ...areas.map((item) => item.text), tip];
}

describe('주제의 기본 풀이', () => {
  it('성격과 적성·직업에는 두지 않고, 해를 모르면 운도 비운다', () => {
    expect(topicBaseOf(CONTEXT, 'personality')).toBeNull();
    expect(topicBaseOf(CONTEXT, 'career')).toBeNull();
    expect(topicBaseOf(CONTEXT, 'year', null)).toBeNull();
  });

  it('고른 해의 운은 일·돈·사람을 나눠 읽고, 해마다 다르다', () => {
    const bases = [2026, 2027, 2028].map((year) => topicBaseOf(CONTEXT, 'year', year));
    for (const base of bases) {
      expect(base?.areas.map((item) => item.label)).toEqual(['일', '돈', '사람']);
      // 다른 해를 고를 수 있으므로 '올해'라고 쓰지 않는다
      expect(textsOf(base).join(' ')).not.toMatch(/올해|오늘|이번 달|이달/u);
    }
    expect(new Set(bases.map((base) => base?.headline)).size).toBe(3);
  });

  it('시각을 모르는 사주까지 예순 날의 사주에서 모두 나오고 표현 검사를 통과한다', () => {
    const inputs = Array.from({ length: 60 }, (_, index): BirthInput => ({
      ...INPUT,
      date: { calendar: 'solar', year: 1960 + index, month: (index % 12) + 1, day: 15 },
      time: index % 5 === 0 ? { known: false } : { known: true, hour: index % 24, minute: 30 },
    }));
    for (const context of inputs.map(contextOf)) {
      for (const topic of ['wealth', 'relationship', 'health', 'year'] as const) {
        for (const text of textsOf(topicBaseOf(context, topic, 2026))) {
          expect(checkSentence(text, 'user'), text).toEqual([]);
        }
      }
    }
  });
});
