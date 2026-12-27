/**
 * 상담 대화 한 줄기 (T8.8): 앞 대화에는 검사를 통과한 답만, 질문 수는 서버가 답한 질문만 센다.
 * 장애·한도 안내 문장도 금지 표현 검사를 통과한다.
 */
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { CHAT_LIMITS, type ChatContext } from './contract';
import {
  CHAT_FAILURE_TEXT,
  chatRequestOf,
  historyOf,
  remainingQuestionsOf,
  settledEntry,
  usedQuestionsOf,
  type ChatEntry,
} from './conversation';

const SENTENCES = [{ text: '丙午 해로 읽어요.', sourceIds: ['engine.luck'] }];
const ENTRIES: readonly ChatEntry[] = [
  { id: 0, question: '올해 운은요?', state: 'answer', sentences: SENTENCES },
  { id: 1, question: '다른 사람 사주는요?', state: 'notice', notice: 'out-of-scope' },
  { id: 2, question: '재물운은요?', state: 'failure', reason: 'timeout' },
  { id: 3, question: '성격은요?', state: 'pending' },
];
const CONTEXT: ChatContext = {
  facts: [{ id: 'engine.luck', text: '2026년 세운은 丙午입니다.' }],
  topics: [],
};

describe('상담 대화 (T8.8)', () => {
  it('앞 대화는 답만, 질문 수는 답·안내만 센다 (장애·기다림은 세지 않는다)', () => {
    expect(historyOf(ENTRIES)).toEqual([{ question: '올해 운은요?', answer: SENTENCES }]);
    expect(usedQuestionsOf(ENTRIES)).toBe(2);
    expect(remainingQuestionsOf(ENTRIES)).toBe(CHAT_LIMITS.questionsPerConversation - 2);
    const full = Array.from(
      { length: 7 },
      (_, id): ChatEntry => ({ ...ENTRIES[1], id }) as ChatEntry,
    );
    expect(remainingQuestionsOf(full)).toBe(0);
  });

  it('요청 본문은 맥락·앞 대화·다듬은 질문뿐', () => {
    expect(chatRequestOf(CONTEXT, ENTRIES, '  올해 건강은요?  ')).toEqual({
      context: CONTEXT,
      history: historyOf(ENTRIES),
      question: '올해 건강은요?',
    });
  });

  it('응답으로 기다리던 줄을 채운다', () => {
    const pending: ChatEntry = { id: 9, question: '질문', state: 'pending' };
    expect(settledEntry(pending, { ok: true, kind: 'answer', sentences: SENTENCES })).toEqual({
      id: 9,
      question: '질문',
      state: 'answer',
      sentences: SENTENCES,
    });
    expect(settledEntry(pending, { ok: true, kind: 'notice', notice: 'expert' })).toMatchObject({
      state: 'notice',
      notice: 'expert',
    });
    expect(settledEntry(pending, { ok: false, reason: 'busy' })).toMatchObject({
      state: 'failure',
      reason: 'busy',
    });
  });

  it.each(Object.entries(CHAT_FAILURE_TEXT))(
    '%s 안내: 금지 표현·어조 검사를 통과한다',
    (_, text) => {
      expect(checkSentence(text, 'user')).toEqual([]);
    },
  );
});
