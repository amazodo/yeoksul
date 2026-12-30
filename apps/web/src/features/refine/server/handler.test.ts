/**
 * AI 다듬기 서버 처리 (T5.7): 꺼짐·요청 수 제한·요청 오류·Claude 장애(시간 초과·월 한도·거절)는
 * 까닭만 돌려주고(브라우저가 규칙 원문 표시), 출력 검사에 걸린 주제는 null이다. 로그에 본문이 없다 (NFR-PRIV-04).
 */
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import { FEATURES } from '../../../lib/feature-flags';
import { REFINE_PATH, type RefineFailure, type RefineRequest } from '../contract';

import type { RefineCall, RefineOutput } from './claude';
import { handleRefine, refineConfigOf, type RefineDeps } from './handler';
import { createRateLimiter } from './rate-limit';
import { sampleRequests } from './sample-requests';

const REQUEST = (() => {
  const found = sampleRequests([2026]).find((sample) => sample.request.topics.length > 2);
  if (found === undefined) throw new Error('표본 없음');
  return found.request;
})();

/** 원문을 그대로 돌려주는 출력 */
function echoOutput(request: RefineRequest): RefineOutput {
  return {
    topics: request.topics.map((topic) => ({
      sentences: topic.sentences.map((s) => ({ text: s.text, cardIds: [...s.cardIds] })),
    })),
  };
}

const USAGE = { model: 'claude-opus-5-6', inputTokens: 900, outputTokens: 700 };

/** 가짜 의존성 */
function depsOf(overrides: Partial<RefineDeps> = {}) {
  const logs: unknown[] = [];
  const deps: RefineDeps = {
    config: { enabled: true, model: 'claude-opus-5-6' },
    cards: listRuleCards(),
    limiter: createRateLimiter({ windowMs: 60_000, perClient: 100, total: 100 }),
    refine: (_model, request) =>
      Promise.resolve({ ok: true, output: echoOutput(request), usage: USAGE }),
    logger: { info: (fields) => logs.push(fields) },
    now: () => 1_000,
    ...overrides,
  };
  return { deps, logs };
}

/** 요청 만들기 */
function post(body: unknown): Request {
  return new Request(`http://localhost${REFINE_PATH}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.7' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

/** 처리 결과를 읽는다 */
async function run(body: unknown, overrides: Partial<RefineDeps> = {}) {
  const { deps, logs } = depsOf(overrides);
  const response = await handleRefine(post(body), deps);
  return { status: response.status, json: (await response.json()) as unknown, logs };
}

describe('설정', () => {
  const on = {
    YEOKSUL_AI_ENABLED: 'true',
    ANTHROPIC_API_KEY: 'test-key',
    YEOKSUL_AI_MODEL: 'claude-haiku-5-5',
  };

  it('켜기 값이 true이고 키가 있을 때만 켜지고, 모델은 기본 Opus 5.6', () => {
    expect(refineConfigOf({}, true)).toEqual({ enabled: false, model: 'claude-opus-5-6' });
    expect(refineConfigOf({ YEOKSUL_AI_ENABLED: 'true' }, true).enabled).toBe(false);
    expect(refineConfigOf(on, true)).toEqual({ enabled: true, model: 'claude-haiku-5-5' });
  });

  it('꺼 둔 동안에는 환경 변수와 키가 있어도 꺼진 것으로 답한다 (T20.3)', () => {
    expect(refineConfigOf(on, false).enabled).toBe(false);
    expect(refineConfigOf(on).enabled).toBe(FEATURES.refine);
  });
});

describe('POST /api/refine', () => {
  it('통과하면 주제 차례대로 다듬은 문장을 돌려준다', async () => {
    const { status, json } = await run(REQUEST);
    expect(status).toBe(200);
    expect(json).toEqual({ ok: true, topics: echoOutput(REQUEST).topics.map((t) => t.sentences) });
  });

  it('검사에 걸린 주제만 null이다 (그 주제만 규칙 원문)', async () => {
    const refine: RefineDeps['refine'] = (_model, request) => {
      const [, ...rest] = echoOutput(request).topics;
      const broken = { sentences: [{ text: '반드시 잘돼요.', cardIds: ['x'] }] };
      return Promise.resolve({ ok: true, output: { topics: [broken, ...rest] }, usage: USAGE });
    };
    const { json } = await run(REQUEST, { refine });
    const topics = (json as { topics: unknown[] }).topics;
    expect(topics[0]).toBeNull();
    expect(topics.slice(1).every((topic) => topic !== null)).toBe(true);
  });

  it('주제 수가 모자라면 빠진 주제는 null이다', async () => {
    const refine: RefineDeps['refine'] = () =>
      Promise.resolve({ ok: true, output: { topics: [] }, usage: USAGE });
    const { json } = await run(REQUEST, { refine });
    expect((json as { topics: unknown[] }).topics.every((topic) => topic === null)).toBe(true);
  });

  it.each<[RefineFailure, number]>([
    ['timeout', 504],
    ['spend-limit', 503],
    ['busy', 503],
    ['refused', 502],
    ['upstream', 502],
  ])('Claude 장애 %s → 까닭만 돌려준다 (%i)', async (reason, expected) => {
    const refine = (): Promise<RefineCall> => Promise.resolve({ ok: false, reason });
    const { status, json } = await run(REQUEST, { refine });
    expect(status).toBe(expected);
    expect(json).toEqual({ ok: false, reason });
  });

  it('꺼져 있으면 Claude를 부르지 않는다', async () => {
    let called = false;
    const refine = () => {
      called = true;
      return Promise.resolve<RefineCall>({ ok: false, reason: 'upstream' });
    };
    const { status, json } = await run(REQUEST, {
      config: { enabled: false, model: 'claude-opus-5-6' },
      refine,
    });
    expect([status, json, called]).toEqual([503, { ok: false, reason: 'disabled' }, false]);
  });

  it('요청 수 제한을 넘으면 429', async () => {
    const limiter = createRateLimiter({ windowMs: 60_000, perClient: 1, total: 10 });
    expect((await run(REQUEST, { limiter })).status).toBe(200);
    expect(await run(REQUEST, { limiter })).toMatchObject({
      status: 429,
      json: { ok: false, reason: 'rate-limited' },
    });
  });

  it('형식이 틀리면 400, 너무 크면 413', async () => {
    expect((await run({ topics: 'x' })).status).toBe(400);
    expect((await run('x'.repeat(20_000))).status).toBe(413);
  });

  it('로그에는 상태·까닭·시간·토큰 수만 있고 본문·주소가 없다 (NFR-PRIV-04)', async () => {
    const { logs } = await run(REQUEST);
    const logged = JSON.stringify(logs);
    const firstText = REQUEST.topics[0]?.sentences[0]?.text ?? '';
    expect(firstText.length).toBeGreaterThan(0);
    expect(logged).not.toContain(firstText);
    expect(logged).not.toContain('203.0.113.7');
    expect(logs[0]).toMatchObject({
      status: 200,
      inputTokens: 900,
      outputTokens: 700,
      passed: REQUEST.topics.length,
    });
  });
});
