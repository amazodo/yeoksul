import { describe, expect, it } from 'vitest';

import { CHAT_LIMITS, type ChatContext, type ChatSentence } from '../contract';
import { chatAnswerProblems, contextSourceIds } from './check';

/** 검사용 맥락 (엔진 요약 셋 + 주제 문장 하나) */
const CONTEXT: ChatContext = {
  facts: [
    {
      id: 'engine.pillars',
      text: '원국(사주 여덟 글자): 연주 庚午, 월주 辛巳, 일주 庚辰, 시주 癸未.',
    },
    {
      id: 'engine.yongsin',
      text: '일간 庚 금(金)은 신강한 편입니다 (돕는 힘 61%). 억부로 보면 화(火)가 용신, 목(木)이 희신, 수(水)가 기신입니다.',
    },
    { id: 'engine.luck', text: '2026년 세운은 丙午입니다. 그해 대운은 丁丑입니다.' },
  ],
  topics: [
    {
      topic: 'personality',
      sentences: [{ text: '맺고 끊음이 분명한 편으로 봐요.', cardIds: ['card-a'] }],
    },
  ],
};

/** 근거 ID 하나를 단 문장 */
function said(text: string, sourceIds: readonly string[] = ['engine.yongsin']): ChatSentence {
  return { text, sourceIds };
}

/** 통과하는 답 */
const GOOD: readonly ChatSentence[] = [
  said('억부로 보면 화(火)가 용신이라, 화(火) 기운을 살려 쓰는 쪽으로 봐요.'),
  said('2026년은 丙午 해라 화(火) 기운이 들어오는 해로 읽어요.', ['engine.luck']),
  said('병오년이라는 말도 같은 해를 가리켜요.', ['engine.luck']),
  said('맺고 끊음이 분명한 편이라는 풀이도 있어요.', ['card-a']),
];

describe('AI 상담 답 검사 (T8.7, FR-CHAT-02·03)', () => {
  it('맥락의 말·한자·숫자·간지만 쓰고 문장마다 맥락 근거 ID가 있으면 통과한다', () => {
    expect(chatAnswerProblems(CONTEXT, GOOD)).toEqual([]);
    expect(contextSourceIds(CONTEXT)).toEqual(
      new Set(['engine.pillars', 'engine.yongsin', 'engine.luck', 'card-a']),
    );
  });

  it('근거: ID가 없는 문장, 맥락에 없는 ID', () => {
    expect(chatAnswerProblems(CONTEXT, [said('화(火)를 살려 써요.', [])])).toEqual(['no-source']);
    expect(chatAnswerProblems(CONTEXT, [said('화(火)를 살려 써요.', ['card-z'])])).toEqual([
      'unknown-source',
    ]);
  });

  it('다시 계산: 맥락에 없는 용어·한자·숫자·한글 간지', () => {
    const cases: [string, string][] = [
      ['삼합으로 보면 좋은 해로 봐요.', 'new-term'],
      ['지장간까지 보면 수(水)가 더 있어요.', 'new-term'],
      ['다음 대운은 戊寅으로 봐요.', 'new-hanja'],
      ['2035년에는 나아지기 쉬워요.', 'new-number'],
      ['갑진년에는 기운이 바뀌기 쉬워요.', 'new-ganji'],
      ['경인 대운에는 기운이 바뀌기 쉬워요.', 'new-ganji'],
    ];
    for (const [text, problem] of cases) {
      expect(chatAnswerProblems(CONTEXT, [said(text)]), text).toEqual([problem]);
    }
  });

  it('한글 간지 검사는 간지가 아닌 짝과 때 말이 없는 일상어를 잡지 않는다', () => {
    for (const text of ['임신 기간에도 무리하지 않는 쪽이 좋아요.', '정자 근처를 걸어 보세요.']) {
      expect(chatAnswerProblems(CONTEXT, [said(text)]), text).not.toContain('new-ganji');
    }
  });

  it('금지 표현·어조는 T5.2 사전으로 본다', () => {
    expect(chatAnswerProblems(CONTEXT, [said('화(火) 기운이 반드시 돈을 불러요.')])).toContain(
      'expression',
    );
  });

  it('모양: 빈 답, 문장 수, 문장 길이', () => {
    expect(chatAnswerProblems(CONTEXT, [])).toEqual(['empty']);
    expect(chatAnswerProblems(CONTEXT, [said('  ')])).toEqual(['empty']);
    const many = Array.from({ length: CHAT_LIMITS.answerSentences + 1 }, () => GOOD[0] ?? said(''));
    expect(chatAnswerProblems(CONTEXT, many)).toEqual(['too-many']);
    const long = said(`화(火) 기운을 살려 써요${'.'.repeat(CHAT_LIMITS.sentenceChars)}`);
    expect(chatAnswerProblems(CONTEXT, [long])).toEqual(['too-long']);
  });
});
