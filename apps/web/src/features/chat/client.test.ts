/**
 * 브라우저에서 AI 상담 부르기 (T8.8): 요청 본문은 맥락·앞 대화·질문뿐이고, 어떤 실패도 던지지 않고 까닭으로 돌려준다.
 */
import { describe, expect, it } from 'vitest';

import { postChat } from './client';
import { CHAT_PATH, isChatResponse, type ChatRequest } from './contract';

const REQUEST: ChatRequest = {
  context: { facts: [{ id: 'engine.luck', text: '2026년 세운은 丙午입니다.' }], topics: [] },
  history: [],
  question: '올해 운은요?',
};
const ANSWER = {
  ok: true,
  kind: 'answer',
  sentences: [{ text: '丙午 해로 읽어요.', sourceIds: ['engine.luck'] }],
} as const;

/** 정해진 응답을 돌려주고 부른 주소·본문을 기록하는 가짜 fetch */
function fetcherOf(reply: () => Promise<Response>) {
  const calls: { url: string; body: string }[] = [];
  const fetcher = ((url: string, init?: RequestInit) => {
    calls.push({ url, body: typeof init?.body === 'string' ? init.body : '' });
    return reply();
  }) as typeof fetch;
  return { fetcher, calls };
}

describe('AI 상담 브라우저 요청 (T8.8)', () => {
  it('맥락·앞 대화·질문만 JSON으로 보내고 답을 그대로 돌려준다', async () => {
    const { fetcher, calls } = fetcherOf(() => Promise.resolve(Response.json(ANSWER)));
    expect(await postChat(REQUEST, fetcher)).toEqual(ANSWER);
    expect(calls).toEqual([{ url: CHAT_PATH, body: JSON.stringify(REQUEST) }]);
    expect(Object.keys(JSON.parse(calls[0]?.body ?? '{}') as object)).toEqual([
      'context',
      'history',
      'question',
    ]);
  });

  it.each([
    [
      '방화벽 429(앱과 다른 모양)',
      () => Promise.resolve(new Response('Too Many', { status: 429 })),
      'rate-limited',
    ],
    ['HTML 502', () => Promise.resolve(new Response('<html>', { status: 502 })), 'upstream'],
    ['연결 끊김', () => Promise.reject(new TypeError('fetch failed')), 'upstream'],
    ['기다림 초과', () => Promise.reject(new DOMException('t', 'TimeoutError')), 'timeout'],
  ])('%s → %s', async (_, reply, reason) => {
    const { fetcher } = fetcherOf(reply);
    expect(await postChat(REQUEST, fetcher)).toEqual({ ok: false, reason });
  });

  it('응답 모양 확인: 모르는 안내 이름·빈 답·모르는 까닭은 받지 않는다', () => {
    expect(isChatResponse(ANSWER)).toBe(true);
    expect(isChatResponse({ ok: true, kind: 'notice', notice: 'limit' })).toBe(true);
    expect(isChatResponse({ ok: true, kind: 'notice', notice: 'nope' })).toBe(false);
    expect(isChatResponse({ ok: true, kind: 'answer', sentences: [] })).toBe(false);
    expect(isChatResponse({ ok: true, kind: 'answer', sentences: [{ text: 1 }] })).toBe(false);
    expect(isChatResponse({ ok: false, reason: 'timeout' })).toBe(true);
    expect(isChatResponse({ ok: false, reason: 'nope' })).toBe(false);
  });
});
