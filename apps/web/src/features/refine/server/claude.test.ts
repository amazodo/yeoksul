/**
 * Claude 부르기 (T5.7): 요청 설정(effort low, 구조화 출력, Opus·Sonnet만 거절 대체),
 * 멈춘 까닭(거절·잘림)과 SDK 오류를 규칙 원문을 보이는 까닭으로 바꾸기. 실제 API는 부르지 않는다.
 */
import Anthropic from '@anthropic-ai/sdk';
import { describe, expect, it } from 'vitest';

import type { RefineRequest } from '../contract';

import {
  failureOfError,
  refineUserMessage,
  refineWithClaude,
  type RefineMessages,
  type RefineOutput,
} from './claude';

const REQUEST: RefineRequest = {
  topics: [{ topic: 'health', sentences: [{ text: '다섯 기운이 고루 있어요.', cardIds: ['h1'] }] }],
};
const OUTPUT: RefineOutput = {
  topics: [{ sentences: [{ text: '다섯 기운이 고르게 있어요.', cardIds: ['h1'] }] }],
};

/** parse가 돌려줄 응답과 받은 요청을 기록하는 가짜 */
function fakeMessages(reply: Record<'stop_reason' | 'parsed_output', unknown>) {
  const seen: { params: Record<string, unknown>; options: unknown }[] = [];
  const messages = {
    parse: (params: Record<string, unknown>, options: unknown) => {
      seen.push({ params, options });
      return Promise.resolve({
        model: params.model,
        usage: { input_tokens: 10, output_tokens: 20 },
        ...reply,
      });
    },
  } as unknown as RefineMessages;
  return { messages, seen };
}

describe('Claude 요청', () => {
  it('Opus는 effort low·구조화 출력·거절 대체를 쓰고, 출생 정보 없이 주제 이름과 문장만 보낸다', async () => {
    const { messages, seen } = fakeMessages({ stop_reason: 'end_turn', parsed_output: OUTPUT });
    const call = await refineWithClaude(messages, 'claude-opus-5-6', REQUEST);
    expect(call).toEqual({
      ok: true,
      output: OUTPUT,
      usage: { model: 'claude-opus-5-6', inputTokens: 10, outputTokens: 20 },
    });
    const params = seen[0]?.params;
    expect(params).toMatchObject({
      model: 'claude-opus-5-6',
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
    });
    expect(params?.messages).toEqual([{ role: 'user', content: refineUserMessage(REQUEST) }]);
    expect(JSON.parse(refineUserMessage(REQUEST))).toEqual({
      topics: [{ title: '건강 관리', sentences: REQUEST.topics[0]?.sentences }],
    });
  });

  it('Haiku 5.5에는 서버 쪽 거절 대체가 없어 넣지 않는다', async () => {
    const { messages, seen } = fakeMessages({ stop_reason: 'end_turn', parsed_output: OUTPUT });
    await refineWithClaude(messages, 'claude-haiku-5-5', REQUEST);
    expect(seen[0]?.params).not.toHaveProperty('fallbacks');
    expect(seen[0]?.params).not.toHaveProperty('betas');
  });

  it.each([
    ['refusal', 'refused'],
    ['max_tokens', 'upstream'],
    ['schema_enforcement_failed', 'upstream'],
  ])('멈춘 까닭 %s → %s (답을 쓰지 않는다)', async (stopReason, reason) => {
    const { messages } = fakeMessages({ stop_reason: stopReason, parsed_output: OUTPUT });
    expect(await refineWithClaude(messages, 'claude-opus-5-6', REQUEST)).toMatchObject({
      ok: false,
      reason,
    });
  });

  it('parse가 던지면 (잘린 JSON 등) 까닭으로 돌려준다', async () => {
    const messages = {
      parse: () => Promise.reject(new Anthropic.APIConnectionTimeoutError()),
    } as unknown as RefineMessages;
    expect(await refineWithClaude(messages, 'claude-opus-5-6', REQUEST)).toEqual({
      ok: false,
      reason: 'timeout',
    });
  });
});

/** API 오류 만들기 (SDK가 응답에서 만드는 것과 같게) */
function apiError(status: number, type: string, errorCode?: string) {
  const error = {
    type,
    message: 'x',
    ...(errorCode === undefined ? {} : { details: { error_code: errorCode } }),
  };
  return Anthropic.APIError.generate(status, { type: 'error', error }, 'x', new Headers());
}

describe('SDK 오류', () => {
  it('시간 초과·월 한도·결제·과부하·기타를 나눈다', () => {
    expect(failureOfError(new Anthropic.APIConnectionTimeoutError())).toBe('timeout');
    expect(failureOfError(apiError(429, 'rate_limit_error', 'enforced_spend_limit_reached'))).toBe(
      'spend-limit',
    );
    expect(failureOfError(apiError(402, 'billing_error'))).toBe('spend-limit');
    const noCredit = Anthropic.APIError.generate(
      400,
      {
        type: 'error',
        error: { type: 'invalid_request_error', message: 'Your credit balance is too low' },
      },
      undefined,
      new Headers(),
    );
    expect(failureOfError(noCredit)).toBe('spend-limit');
    expect(failureOfError(apiError(400, 'invalid_request_error'))).toBe('upstream');
    expect(failureOfError(apiError(429, 'rate_limit_error'))).toBe('busy');
    expect(failureOfError(apiError(529, 'overloaded_error'))).toBe('busy');
    expect(failureOfError(apiError(401, 'authentication_error'))).toBe('upstream');
    expect(failureOfError(new SyntaxError('JSON'))).toBe('upstream');
  });
});
