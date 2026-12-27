/**
 * Claude로 상담 답 받기 (T8.8, ADR-0005, 서버 전용). 모델·effort·거절 대체는 다듬기와 같다 (T8.1 P3).
 * 서버와 Claude 사이는 스트리밍으로 받고(긴 응답의 연결 시간 초과를 피함), 끝난 답 전체를 검사한다.
 * 스트림 읽기에는 SDK 시간 초과가 걸리지 않아, 다시 시도까지 합친 기한을 AbortSignal로 건다.
 */
import Anthropic from '@anthropic-ai/sdk';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import type { ParsedBetaMessage } from '@anthropic-ai/sdk/lib/beta-parser';

import type { RefineFailure } from '../../refine/contract';
import { failureOfError, fallbackParamsOf, type RefineUsage } from '../../refine/server/claude';
import type { ChatRequest } from '../contract';

import { CHAT_SYSTEM_PROMPT, chatOutputSchema, chatUserMessage, type ChatOutput } from './prompt';

/** 출력 토큰 상한 (생각 + 답). T8.9 측정 최대 627(답 평균 약 400)의 세 배 남짓. 넘으면 답을 버린다(upstream) */
export const CHAT_MAX_OUTPUT_TOKENS = 2048;
/** 다시 시도까지 합친 기한. 넘으면 시간 초과 안내 (함수 최대 실행 시간 60초 안) */
export const CHAT_TIMEOUT_MS = 40_000;
/** SDK 다시 시도 횟수: 일시 장애 한 번만 (다듬기와 같다) */
const MAX_RETRIES = 1;

/** 한 번 부른 결과 */
export type ChatCall =
  | { readonly ok: true; readonly output: ChatOutput; readonly usage: RefineUsage }
  | { readonly ok: false; readonly reason: RefineFailure; readonly usage?: RefineUsage };

/** 실제로 쓰는 SDK 부분 (테스트는 가짜를 끼운다) */
export type ChatMessages = Pick<Anthropic['beta']['messages'], 'stream'>;

/** 응답을 결과로 바꾼다: 끝까지 답했고 형식에 맞을 때만 쓴다 */
function callOf(message: ParsedBetaMessage<ChatOutput>): ChatCall {
  const usage = {
    model: message.model,
    inputTokens: message.usage.input_tokens,
    outputTokens: message.usage.output_tokens,
  };
  if (message.stop_reason === 'refusal') return { ok: false, reason: 'refused', usage };
  // max_tokens·schema_enforcement_failed 등은 답을 버린다
  if (message.stop_reason !== 'end_turn' || message.parsed_output === null) {
    return { ok: false, reason: 'upstream', usage };
  }
  return { ok: true, output: message.parsed_output, usage };
}

/** 질문을 Claude에 묻는다. 오류는 던지지 않고 까닭으로 돌려준다 */
export async function chatWithClaude(
  messages: ChatMessages,
  model: string,
  request: ChatRequest,
): Promise<ChatCall> {
  try {
    const stream = messages.stream(
      {
        model,
        max_tokens: CHAT_MAX_OUTPUT_TOKENS,
        system: CHAT_SYSTEM_PROMPT,
        messages: [{ role: 'user', content: chatUserMessage(request) }],
        output_config: { effort: 'low', format: betaZodOutputFormat(chatOutputSchema) },
        ...fallbackParamsOf(model),
      },
      { signal: AbortSignal.timeout(CHAT_TIMEOUT_MS), maxRetries: MAX_RETRIES },
    );
    return callOf(await stream.finalMessage());
  } catch (error) {
    // 기한을 넘겨 끊은 스트림은 시간 초과, 잘린 JSON 등 parse 오류는 서버 오류로 본다
    if (error instanceof Anthropic.APIUserAbortError) return { ok: false, reason: 'timeout' };
    return { ok: false, reason: failureOfError(error) };
  }
}
