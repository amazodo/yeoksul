/**
 * 요청 만들기와 화면 문단 고르기 (T5.7, FR-INT-05): AI 응답이 없거나 실패·검사 실패·모양 이상이면
 * 그 주제는 규칙 원문을 그대로 보이고, 통과한 주제만 다듬은 글을 쓴다 (근거 카드·자료 ID 유지).
 */
import type { InterpretationSentence, TopicInterpretation } from '@yeoksul/engine';
import { describe, expect, it } from 'vitest';

import {
  isRefineResponse,
  REFINE_FAILURES,
  refineRequestOf,
  type RefineResponse,
} from './contract';
import { displayTopicsOf, withNextYear, withoutThisYear, withPickedYear } from './display';

/** 규칙 원문 문장 */
function sentence(
  text: string,
  cardIds: string[],
  sourceIds: string[],
  schoolDependent = false,
): InterpretationSentence {
  return { text, cardIds, sourceIds, role: 'reading', schoolDependent };
}

/** 맞는 카드가 없는 주제 */
const EMPTY: TopicInterpretation = {
  topic: 'wealth',
  title: '재물',
  year: null,
  sentences: [],
  omittedCardIds: [],
};

const TOPICS: TopicInterpretation[] = [
  {
    topic: 'personality',
    title: '성격',
    year: null,
    sentences: [sentence('일간이 목이에요.', ['p1'], ['DV-D29'])],
    omittedCardIds: [],
  },
  EMPTY,
  {
    topic: 'year',
    title: '올해 운',
    year: 2026,
    sentences: [
      sentence('올해는 일이 많아요.', ['y1'], ['DV-D31']),
      sentence('옛 책은 쉬어 가라고 봐요.', ['y1', 'y2'], ['DV-D31', 'DV-D34'], true),
    ],
    omittedCardIds: [],
  },
];

const REFINED = [
  [{ text: '나무 같은 성격이에요.', cardIds: ['p1'] }],
  [{ text: '올해는 일이 많아 쉬어 가는 것도 좋아요.', cardIds: ['y1', 'y2'] }],
];

describe('요청 만들기', () => {
  it('문장이 있는 주제만, 주제·문장·카드 ID만 싣는다 (세운 연도·자료 ID 없음)', () => {
    const request = refineRequestOf(TOPICS);
    expect(request).toEqual({
      topics: [
        { topic: 'personality', sentences: [{ text: '일간이 목이에요.', cardIds: ['p1'] }] },
        {
          topic: 'year',
          sentences: [
            { text: '올해는 일이 많아요.', cardIds: ['y1'] },
            { text: '옛 책은 쉬어 가라고 봐요.', cardIds: ['y1', 'y2'] },
          ],
        },
      ],
    });
    expect(JSON.stringify(request)).not.toContain('2026');
    expect(refineRequestOf([EMPTY])).toBeNull();
  });

  it('응답 모양을 확인한다', () => {
    expect(isRefineResponse({ ok: true, topics: [null, REFINED[0]] })).toBe(true);
    expect(isRefineResponse({ ok: false, reason: 'timeout' })).toBe(true);
    expect(isRefineResponse({ ok: false, reason: 'nope' })).toBe(false);
    expect(isRefineResponse({ ok: true, topics: [[{ text: 1, cardIds: [] }]] })).toBe(false);
    expect(isRefineResponse('ok')).toBe(false);
  });
});

/** 화면 문단의 출처만 */
function sources(response: RefineResponse | null) {
  return displayTopicsOf(TOPICS, response).map((topic) => topic.source);
}

describe('화면 문단 고르기', () => {
  it('통과한 주제는 다듬은 글, 자료 ID는 카드에서 다시 찾는다', () => {
    const shown = displayTopicsOf(TOPICS, { ok: true, topics: REFINED });
    expect(shown.map((topic) => topic.source)).toEqual(['ai', 'rule', 'ai']);
    expect(shown[2]?.sentences).toEqual([
      {
        text: '올해는 일이 많아 쉬어 가는 것도 좋아요.',
        cardIds: ['y1', 'y2'],
        sourceIds: ['DV-D31', 'DV-D34'],
        schoolDependent: true,
      },
    ]);
    expect(shown[2]?.year).toBe(2026);
  });

  it('응답 전에는 규칙 원문이다', () => {
    expect(sources(null)).toEqual(['rule', 'rule', 'rule']);
    expect(displayTopicsOf(TOPICS, null)[2]?.sentences.map((s) => s.text)).toEqual([
      '올해는 일이 많아요.',
      '옛 책은 쉬어 가라고 봐요.',
    ]);
  });

  it.each(REFINE_FAILURES)('실패(%s)면 모든 주제가 규칙 원문이다', (reason) => {
    expect(sources({ ok: false, reason })).toEqual(['rule', 'rule', 'rule']);
  });

  it('검사에 걸린 주제(null)만 규칙 원문이다', () => {
    expect(sources({ ok: true, topics: [null, REFINED[1] ?? null] })).toEqual([
      'rule',
      'rule',
      'ai',
    ]);
  });

  it('주제 수가 다르거나 규칙 원문에 없는 카드 ID면 규칙 원문이다', () => {
    expect(sources({ ok: true, topics: [REFINED[0] ?? null] })).toEqual(['rule', 'rule', 'rule']);
    const foreign = [[{ text: '새 카드 글이에요.', cardIds: ['zz'] }], REFINED[1] ?? null];
    expect(sources({ ok: true, topics: foreign })).toEqual(['rule', 'rule', 'ai']);
  });
});

describe('고른 해의 운 문단 (T6.2)', () => {
  /** 2027년으로 다시 조립한 운 문단 */
  const PICKED: TopicInterpretation[] = [
    ...TOPICS.slice(0, 2),
    {
      topic: 'year',
      title: '올해 운',
      year: 2027,
      sentences: [sentence('그해는 배움이 늘어요.', ['y3'], ['DV-D35'])],
      omittedCardIds: [],
    },
  ];

  it('운 문단만 고른 해의 규칙 원문으로 바꾸고 다른 주제의 다듬은 글은 둔다', () => {
    const shown = displayTopicsOf(TOPICS, { ok: true, topics: REFINED });
    const picked = withPickedYear(shown, PICKED);
    expect(picked.map((topic) => topic.source)).toEqual(['ai', 'rule', 'rule']);
    expect(picked[0]).toBe(shown[0]);
    expect(picked[2]?.year).toBe(2027);
    expect(picked[2]?.sentences.map((s) => [s.text, s.sourceIds])).toEqual([
      ['그해는 배움이 늘어요.', ['DV-D35']],
    ]);
  });

  it("다른 해의 문단은 '올해'를 '그해'로 바꾼다 (T18.3)", () => {
    const [year] = PICKED.slice(-1);
    if (year === undefined) throw new Error('운 문단 없음');
    const texts = ['올해는 배움이 늘어요.', '올해 안에 10년 운이 바뀌어요.'];
    const next = { ...year, sentences: texts.map((text) => sentence(text, ['y3'], ['DV-D35'])) };
    const picked = withPickedYear(displayTopicsOf(TOPICS, null), [next]);
    expect(picked[2]?.sentences.map((s) => s.text)).toEqual([
      '그해에는 배움이 늘어요.',
      '그해 안에 10년 운이 바뀌어요.',
    ]);
  });

  it('다음 해의 운은 맨 뒤에 규칙 원문으로 붙고, 다듬은 글은 그대로다 (T18.5)', () => {
    const shown = displayTopicsOf(TOPICS, { ok: true, topics: REFINED });
    const next = withNextYear(shown, PICKED);
    expect(next.slice(0, -1)).toEqual(shown);
    expect(next.at(-1)).toMatchObject({ topic: 'year', year: 2027, source: 'rule' });
    expect(next.at(-1)?.sentences.map((s) => s.text)).toEqual(['그해는 배움이 늘어요.']);
  });

  it("새해 첫날부터 입춘까지는 다듬은 글의 '올해'도 '그해'로 바꾼다 (T18.5)", () => {
    const shown = displayTopicsOf(TOPICS, { ok: true, topics: REFINED });
    const renamed = withoutThisYear(shown);
    expect(renamed.slice(0, 2)).toEqual(shown.slice(0, 2));
    expect(renamed[2]?.sentences.map((s) => s.text)).toEqual([
      '그해에는 일이 많아 쉬어 가는 것도 좋아요.',
    ]);
  });

  it('고른 해의 조립에 운 문단이 없으면 그대로 둔다', () => {
    const shown = displayTopicsOf(TOPICS, null);
    expect(withPickedYear(shown, TOPICS.slice(0, 2))).toEqual(shown);
  });
});
