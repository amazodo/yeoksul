/**
 * Claude로 상담 답 받기 (T8.8): 스트리밍 요청 설정(effort low, 구조화 출력, 거절 대체, 기한 신호),
 * 멈춘 까닭(거절·잘림)과 오류(기한 넘김·SDK 오류)를 안내 까닭으로 바꾸기. 실제 API는 부르지 않는다.
 */
import Anthropic from '@anthropic-ai/sdk';
import { describe, expect, it } from 'vitest';

import type { ChatRequest } from '../contract';

import { CHAT_MAX_OUTPUT_TOKENS, chatWithClaude, type ChatMessages } from './claude';
import { CHAT_SYSTEM_PROMPT, chatUserMessage, type ChatOutput } from './prompt';

const REQUEST: ChatRequest = {
  context: {
    facts: [{ id: 'engine.luck', text: '2026년 세운은 丙午입니다.' }],
    topics: [],
  },
  history: [],
  question: '올해 운은요?',
};
const OUTPUT: ChatOutput = {
  kind: 'answer',
  sentences: [{ text: '2026년은 丙午 해로 읽어요.', sourceIds: ['engine.luck'] }],
};

/** stream이 돌려줄 최종 응답과 받은 요청을 기록하는 가짜 */
function fakeMessages(reply: Record<'stop_reason' | 'parsed_output', unknown>) {
  const seen: { params: Record<string, unknown>; options: Record<string, unknown> }[] = [];
  const messages = {
    stream: (params: Record<string, unknown>, options: Record<string, unknown>) => {
      seen.push({ params, options });
      const message = {
        model: params.model,
        usage: { input_tokens: 10, output_tokens: 20 },
        ...reply,
      };
      return { finalMessage: () => Promise.resolve(message) };
    },
  } as unknown as ChatMessages;
  return { messages, seen };
}

/** finalMessage가 던지는 가짜 */
function failingMessages(error: Error) {
  return {
    stream: () => ({ finalMessage: () => Promise.reject(error) }),
  } as unknown as ChatMessages;
}

describe('AI 상담 Claude 요청 (T8.8)', () => {
  it('Opus는 스트리밍·effort low·구조화 출력·거절 대체, 기한 신호와 다시 시도 한 번', async () => {
    const { messages, seen } = fakeMessages({ stop_reason: 'end_turn', parsed_output: OUTPUT });
    const call = await chatWithClaude(messages, 'claude-opus-5-6', REQUEST);
    expect(call).toEqual({
      ok: true,
      output: OUTPUT,
      usage: { model: 'claude-opus-5-6', inputTokens: 10, outputTokens: 20 },
    });
    const { params, options } = seen[0] ?? { params: {}, options: {} };
    expect(params).toMatchObject({
      model: 'claude-opus-5-6',
      max_tokens: CHAT_MAX_OUTPUT_TOKENS,
      system: CHAT_SYSTEM_PROMPT,
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
    });
    expect(params.messages).toEqual([{ role: 'user', content: chatUserMessage(REQUEST) }]);
    expect(options.signal).toBeInstanceOf(AbortSignal);
    expect(options.maxRetries).toBe(1);
  });

  it.each([
    ['refusal', 'refused'],
    ['max_tokens', 'upstream'],
    ['schema_enforcement_failed', 'upstream'],
  ])('멈춘 까닭 %s → %s (답을 쓰지 않는다)', async (stopReason, reason) => {
    const { messages } = fakeMessages({ stop_reason: stopReason, parsed_output: OUTPUT });
    expect(await chatWithClaude(messages, 'claude-opus-5-6', REQUEST)).toMatchObject({
      ok: false,
      reason,
    });
  });

  it.each([
    ['기한을 넘겨 끊은 스트림', new Anthropic.APIUserAbortError(), 'timeout'],
    ['연결 시간 초과', new Anthropic.APIConnectionTimeoutError(), 'timeout'],
    ['잘린 JSON 등', new SyntaxError('x'), 'upstream'],
  ])('%s → %s', async (_, error, reason) => {
    expect(await chatWithClaude(failingMessages(error), 'claude-opus-5-6', REQUEST)).toEqual({
      ok: false,
      reason,
    });
  });
});
