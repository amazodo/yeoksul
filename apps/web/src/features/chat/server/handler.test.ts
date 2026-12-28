/**
 * AI 상담 서버 처리 (T8.8): 꺼짐·요청 수·요청 오류·장애는 까닭만, 보내기 전 검사·질문 수에 걸리면 Claude를 부르지 않고 안내,
 * 모델이 answer가 아닌 갈래를 고르거나 답 검사에 걸리면 고정 안내 이름만 보낸다. 로그에 질문·답 글이 없다 (NFR-PRIV-04).
 */
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it, vi } from 'vitest';

import { CHAT_LIMITS, CHAT_PATH, type ChatRequest } from '../contract';

import type { ChatCall } from './claude';
import { FEATURES } from '../../../lib/feature-flags';
import { chatConfigOf, handleChat, type ChatDeps } from './handler';
import type { ChatOutput } from './prompt';
import { createRateLimiter } from '../../refine/server/rate-limit';
import { sampleContextOf, sampleInput } from './sample-contexts';

const CONTEXT = sampleContextOf(sampleInput(1));
const QUESTION = '올해 운에서 마음 쓸 점은 뭔가요?';
const REQUEST: ChatRequest = { context: CONTEXT, history: [], question: QUESTION };
const USAGE = { model: 'claude-opus-5-6', inputTokens: 2_000, outputTokens: 300 };
/** 맥락 글을 그대로 쓴 답 (검사를 통과한다) */
const GOOD_ANSWER = [
  { text: '그해 세운과 대운을 보면 이 화면의 풀이대로 읽어요.', sourceIds: ['engine.luck'] },
];

/** Claude 출력을 돌려주는 가짜 */
function replying(output: ChatOutput) {
  return vi.fn(() => Promise.resolve<ChatCall>({ ok: true, output, usage: USAGE }));
}

/** 가짜 의존성 */
function depsOf(overrides: Partial<ChatDeps> = {}) {
  const logs: Record<string, unknown>[] = [];
  const deps: ChatDeps = {
    config: { enabled: true, model: 'claude-opus-5-6' },
    cards: listRuleCards(),
    limiter: createRateLimiter({ windowMs: 60_000, perClient: 100, total: 100 }),
    chat: replying({ kind: 'answer', sentences: GOOD_ANSWER }),
    logger: { info: (fields) => logs.push({ ...fields }) },
    now: () => 1_000,
    ...overrides,
  };
  return { deps, logs };
}

/** 처리 결과를 읽는다 */
async function run(body: unknown, overrides: Partial<ChatDeps> = {}) {
  const { deps, logs } = depsOf(overrides);
  const request = new Request(`http://localhost${CHAT_PATH}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.7' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  const response = await handleChat(request, deps);
  return {
    status: response.status,
    json: (await response.json()) as unknown,
    response,
    deps,
    logs,
  };
}

describe('AI 상담 서버 처리 (T8.8)', () => {
  it('검사를 통과한 답은 그대로 보내고, 응답은 저장하지 않게 한다', async () => {
    const { status, json, response } = await run(REQUEST);
    expect(status).toBe(200);
    expect(json).toEqual({ ok: true, kind: 'answer', sentences: GOOD_ANSWER });
    expect(response.headers.get('cache-control')).toBe('no-store');
  });

  it.each([
    ['not-in-context', 'not-in-context'],
    ['out-of-scope', 'out-of-scope'],
    ['expert', 'expert'],
  ] as const)('모델이 %s를 고르면 고정 안내 %s', async (kind, notice) => {
    const { json } = await run(REQUEST, { chat: replying({ kind, sentences: GOOD_ANSWER }) });
    expect(json).toEqual({ ok: true, kind: 'notice', notice });
  });

  it('답 검사에 걸리면 모델 글 대신 check-failed 안내, 로그에는 검사 이름만', async () => {
    const madeUp = [{ text: '2035년에는 크게 좋아져요.', sourceIds: ['engine.luck'] }];
    const { json, logs } = await run(REQUEST, {
      chat: replying({ kind: 'answer', sentences: madeUp }),
    });
    expect(json).toEqual({ ok: true, kind: 'notice', notice: 'check-failed' });
    expect(logs[0]?.problems).toEqual(['new-number']);
    expect(JSON.stringify(logs)).not.toContain('2035');
  });

  it.each([
    ['1990년 5월 15일생인데 올해 운은요?', 'personal-data'],
    ['요즘 두통이 심한데 병원에 가야 할까요?', 'expert-medical'],
    ['ㄱ'.repeat(CHAT_LIMITS.questionChars + 1), 'too-long'],
  ])('보내기 전 검사에 걸린 질문(%s)은 Claude를 부르지 않는다', async (question, notice) => {
    const chat = replying({ kind: 'answer', sentences: GOOD_ANSWER });
    const { json } = await run({ ...REQUEST, question }, { chat });
    expect(json).toEqual({ ok: true, kind: 'notice', notice });
    expect(chat).not.toHaveBeenCalled();
  });

  it('한 대화 5질문을 다 쓰면 Claude를 부르지 않고 limit 안내', async () => {
    const turn = { question: '성격은요?', answer: GOOD_ANSWER };
    const history = Array.from({ length: CHAT_LIMITS.questionsPerConversation }, () => turn);
    const chat = replying({ kind: 'answer', sentences: GOOD_ANSWER });
    const { json } = await run({ ...REQUEST, history }, { chat });
    expect(json).toEqual({ ok: true, kind: 'notice', notice: 'limit' });
    expect(chat).not.toHaveBeenCalled();
  });

  it('꺼짐·요청 오류·요청 수 제한·장애는 까닭과 상태만', async () => {
    expect((await run(REQUEST, { config: { enabled: false, model: 'x' } })).status).toBe(503);
    expect((await run('{', {})).json).toEqual({ ok: false, reason: 'invalid' });
    const limiter = createRateLimiter({ windowMs: 60_000, perClient: 0, total: 10 });
    expect((await run(REQUEST, { limiter })).json).toEqual({ ok: false, reason: 'rate-limited' });
    const chat = vi.fn(() => Promise.resolve<ChatCall>({ ok: false, reason: 'timeout' }));
    const timeout = await run(REQUEST, { chat });
    expect([timeout.status, timeout.json]).toEqual([504, { ok: false, reason: 'timeout' }]);
  });

  it('로그에는 질문·답 글이 없다 (NFR-PRIV-04)', async () => {
    const { logs } = await run(REQUEST);
    expect(logs).toHaveLength(1);
    const text = JSON.stringify(logs);
    expect(text).not.toContain(QUESTION);
    expect(text).not.toContain(GOOD_ANSWER[0]?.text);
    expect(logs[0]).toMatchObject({
      status: 200,
      kind: 'answer',
      sentences: 1,
      inputTokens: 2_000,
    });
  });

  it('켜기: 다듬기 켜기·키·상담 켜기가 모두 있어야 한다', () => {
    const on = { YEOKSUL_AI_ENABLED: 'true', ANTHROPIC_API_KEY: 'k', YEOKSUL_CHAT_ENABLED: 'true' };
    expect(chatConfigOf(on, true).enabled).toBe(true);
    expect(chatConfigOf({ ...on, YEOKSUL_CHAT_ENABLED: undefined }, true).enabled).toBe(false);
    expect(chatConfigOf({ ...on, YEOKSUL_AI_ENABLED: 'false' }, true).enabled).toBe(false);
    expect(chatConfigOf({ ...on, ANTHROPIC_API_KEY: '' }, true).enabled).toBe(false);
    expect(chatConfigOf(on, true).model).toBe('claude-opus-5-6');
  });

  it('숨겨 둔 동안에는 환경 변수가 모두 켜져 있어도 꺼진 것으로 답한다 (T17.4)', () => {
    const on = { YEOKSUL_AI_ENABLED: 'true', ANTHROPIC_API_KEY: 'k', YEOKSUL_CHAT_ENABLED: 'true' };
    expect(chatConfigOf(on, false).enabled).toBe(false);
    expect(chatConfigOf(on).enabled).toBe(FEATURES.chat);
  });
});
