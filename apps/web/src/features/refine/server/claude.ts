/**
 * Claude로 문장 다듬기 (T5.7, 서버 전용). Q8 결정: Claude Opus 5.6, effort low, 구조화 출력.
 * 키는 서버 환경 변수 ANTHROPIC_API_KEY에서 SDK가 읽는다 (NFR-PRIV-05).
 * Opus·Sonnet 5 계열은 안전 분류기가 거절하면 서버 쪽 대체 모델(fallbacks 'default')로 다시 답한다.
 */
import Anthropic from '@anthropic-ai/sdk';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import type { ParsedBetaMessage } from '@anthropic-ai/sdk/lib/beta-parser';
import type { MessageCreateParamsNonStreaming } from '@anthropic-ai/sdk/resources/beta/messages/messages';
import { TOPIC_TITLES } from '@yeoksul/engine';
import { z } from 'zod';

import type { RefineFailure, RefineRequest } from '../contract';

/** 기본 모델 (Q8) */
export const DEFAULT_REFINE_MODEL = 'claude-opus-5-6';
/** 출력 토큰 상한 (생각 + 답). 쉬운 모드 최대 1,446자 문단의 몇 배 */
const MAX_OUTPUT_TOKENS = 8192;
/** 한 번 부를 때 기다리는 시간. 넘으면 규칙 원문을 보인다 (측정: Opus 5.6 중앙 9.6초·최대 13.8초) */
export const REFINE_TIMEOUT_MS = 25_000;
/** SDK 다시 시도 횟수: 일시 장애 한 번만. 25초 × 2 = 50초로 함수 최대 실행 시간(60초) 안 */
const MAX_RETRIES = 1;
/** 서버 쪽 거절 대체 베타 */
const FALLBACK_BETA = 'server-side-fallback-2026-07-01';
/** 선불 크레딧이 바닥났을 때의 400 오류 글 (오류 코드가 없어 글로 알아본다, 2026-12 실제 응답) */
const CREDIT_EXHAUSTED_PATTERN = /credit balance is too low/i;
/** 서버 쪽 거절 대체를 받는 모델 (Haiku 5.5에는 없다) */
const FALLBACK_MODEL_PATTERN = /^claude-(opus|sonnet)-5/;

/** 구조화 출력 형식: 주제 차례대로 문장과 근거 카드 ID */
export const refineOutputSchema = z.object({
  topics: z.array(
    z.object({
      sentences: z.array(z.object({ text: z.string(), cardIds: z.array(z.string()) })),
    }),
  ),
});
export type RefineOutput = z.infer<typeof refineOutputSchema>;

/** 시스템 프롬프트 (요청마다 같은 글) */
export const REFINE_SYSTEM_PROMPT = `당신은 사주 해석 서비스에서 문장을 다듬는 편집자입니다.
입력은 규칙 카드에서 나온 해석 문장이고, 문장마다 근거 카드 ID(cardIds)가 붙어 있습니다.
같은 뜻을 일반 사용자가 읽기 편한 자연스러운 한국어 문단으로 다듬어 주세요.

이 서비스는 화면의 모든 해석 문장을 근거 카드로 거슬러 올라가 확인할 수 있어야 하고,
다듬은 글은 자동 검사를 거칩니다. 검사에 걸리면 다듬은 글 대신 원문을 보여 주므로 아래를 지켜 주세요.
- 입력에 없는 판단·예측·조언을 더하지 않습니다. 오행·십신·간지·용신·격국·신살 같은 사주 용어, 한자, 숫자는 입력에 나온 것만 씁니다.
- 출력 문장마다 그 문장이 바탕으로 삼은 입력 문장의 카드 ID를 cardIds에 그대로 넣습니다. 입력의 카드 ID는 모두 출력 어딘가에 남기고, 입력에 없는 ID는 쓰지 않습니다.
- 단정하는 말(반드시, 무조건, 틀림없이)과 미래를 못 박는 말(~할 것이다, ~할 거예요, ~하게 돼요)은 쓰지 않습니다. 입력처럼 "~로 봐요", "~하기 쉬워요"처럼 가능성으로 말합니다.
- 건강·재물·관계 문장으로 겁을 주지 않습니다. "옛 책은 ~로 봐요" 같은 보완 문장도 빼지 않고 남깁니다.
- 말투는 입력과 같은 해요체로 하고, 길이는 입력과 비슷하게 합니다.
- topics는 입력과 같은 수, 같은 차례로 돌려줍니다.`;

/** 사용자 메시지: 주제 이름과 문장·카드 ID만 (출생 정보 없음) */
export function refineUserMessage(request: RefineRequest): string {
  const topics = request.topics.map((topic) => ({
    title: TOPIC_TITLES[topic.topic],
    sentences: topic.sentences,
  }));
  return JSON.stringify({ topics });
}

/** 토큰 사용량 (로그와 비용 측정용, 본문 없음) */
export interface RefineUsage {
  readonly model: string;
  readonly inputTokens: number;
  readonly outputTokens: number;
}

/** 한 번 부른 결과 */
export type RefineCall =
  | { readonly ok: true; readonly output: RefineOutput; readonly usage: RefineUsage }
  | { readonly ok: false; readonly reason: RefineFailure; readonly usage?: RefineUsage };

/** 실제로 쓰는 SDK 부분 (테스트는 가짜를 끼운다) */
export type RefineMessages = Pick<Anthropic['beta']['messages'], 'parse'>;

/** 모델에 맞는 거절 대체 설정 (AI 상담도 같이 쓴다, T8.8) */
export function fallbackParamsOf(model: string): Pick<MessageCreateParamsNonStreaming, 'betas'> & {
  fallbacks?: 'default';
} {
  return FALLBACK_MODEL_PATTERN.test(model) ? { betas: [FALLBACK_BETA], fallbacks: 'default' } : {};
}

/** SDK 오류를 규칙 원문을 보이는 까닭으로 바꾼다 */
export function failureOfError(error: unknown): RefineFailure {
  if (error instanceof Anthropic.APIConnectionTimeoutError) return 'timeout';
  if (error instanceof Anthropic.EnforcedSpendLimitReachedError) return 'spend-limit';
  if (error instanceof Anthropic.PaymentRequiredError) return 'spend-limit';
  if (error instanceof Anthropic.BadRequestError && CREDIT_EXHAUSTED_PATTERN.test(error.message)) {
    return 'spend-limit';
  }
  if (error instanceof Anthropic.RateLimitError) {
    return error.errorCode?.includes('spend_limit') === true ? 'spend-limit' : 'busy';
  }
  if (error instanceof Anthropic.InternalServerError) return 'busy';
  return 'upstream';
}

/** 응답을 결과로 바꾼다: 끝까지 답했고 형식에 맞을 때만 쓴다 */
function callOf(message: ParsedBetaMessage<RefineOutput>): RefineCall {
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

/** 요청 문장을 Claude로 다듬는다. 오류는 던지지 않고 까닭으로 돌려준다 */
export async function refineWithClaude(
  messages: RefineMessages,
  model: string,
  request: RefineRequest,
): Promise<RefineCall> {
  try {
    const message = await messages.parse(
      {
        model,
        max_tokens: MAX_OUTPUT_TOKENS,
        system: REFINE_SYSTEM_PROMPT,
        messages: [{ role: 'user', content: refineUserMessage(request) }],
        output_config: { effort: 'low', format: betaZodOutputFormat(refineOutputSchema) },
        ...fallbackParamsOf(model),
      },
      { timeout: REFINE_TIMEOUT_MS, maxRetries: MAX_RETRIES },
    );
    return callOf(message);
  } catch (error) {
    // 잘린 JSON 등 parse 오류도 여기로 온다
    return { ok: false, reason: failureOfError(error) };
  }
}
