/**
 * AI 문장 다듬기 요청·응답 형식 (T5.7). 브라우저와 서버가 같이 쓴다 (zod 없음: 결과 화면 묶음을 가볍게).
 * 요청에는 쉬운 모드 조립 결과의 주제·문장·카드 ID만 싣는다.
 * 생년월일시·출생지·나이·교운 날짜·출생 연도와 세운 연도는 싣지 않는다 (NFR-PRIV-03, Q8 ⑤).
 */
import type { InterpretationTopic, TopicInterpretation } from '@yeoksul/engine';

/** 서버 경로 */
export const REFINE_PATH = '/api/refine';

/** 요청 본문 상한 (바이트). 쉬운 모드 6주제 × 8문장(최대 1,446자)의 몇 배 */
export const MAX_REQUEST_BYTES = 16_384;
/** 한 요청의 주제 수 상한 (원국 5 + 올해 운 1) */
export const MAX_TOPICS = 6;
/** 한 주제의 문장 수 상한 (쉬운 모드 8문장 + 학파 차이 1문장) */
export const MAX_SENTENCES_PER_TOPIC = 9;
/** 문장 하나의 글자 수 상한 */
export const MAX_SENTENCE_CHARS = 300;
/** 문장 하나의 카드 ID 수 상한 */
export const MAX_CARD_IDS_PER_SENTENCE = 6;

/** 다듬을 문장 하나: 규칙 원문 문장과 근거 카드 ID */
export interface RefineSentence {
  readonly text: string;
  readonly cardIds: readonly string[];
}

/** 다듬을 주제 하나 */
export interface RefineTopicInput {
  readonly topic: InterpretationTopic;
  readonly sentences: readonly RefineSentence[];
}

/** 요청 본문 */
export interface RefineRequest {
  readonly topics: readonly RefineTopicInput[];
}

/** 규칙 원문을 보여야 하는 까닭 (FR-INT-05) */
export const REFINE_FAILURES = [
  'disabled',
  'invalid',
  'too-large',
  'rate-limited',
  'spend-limit',
  'timeout',
  'busy',
  'refused',
  'upstream',
] as const;
export type RefineFailure = (typeof REFINE_FAILURES)[number];

/** 까닭별 HTTP 상태 */
export const REFINE_FAILURE_STATUS: Readonly<Record<RefineFailure, number>> = {
  disabled: 503,
  invalid: 400,
  'too-large': 413,
  'rate-limited': 429,
  'spend-limit': 503,
  timeout: 504,
  busy: 503,
  refused: 502,
  upstream: 502,
};

/**
 * 응답. ok면 요청 주제 차례대로 다듬은 문장을 돌려주고,
 * 출력 검사에 걸린 주제는 null이다 (그 주제만 규칙 원문을 보인다)
 */
export type RefineResponse =
  | { readonly ok: true; readonly topics: readonly (readonly RefineSentence[] | null)[] }
  | { readonly ok: false; readonly reason: RefineFailure };

/** 조립 결과에서 요청 본문을 만든다. 문장이 있는 주제만 싣는다 (없으면 null: 부르지 않는다) */
export function refineRequestOf(topics: readonly TopicInterpretation[]): RefineRequest | null {
  const filled = topics.filter((topic) => topic.sentences.length > 0);
  if (filled.length === 0) return null;
  return {
    topics: filled.map((topic) => ({
      topic: topic.topic,
      sentences: topic.sentences.map((sentence) => ({
        text: sentence.text,
        cardIds: [...sentence.cardIds],
      })),
    })),
  };
}

/** 값이 문장 배열인지 본다 */
function isSentenceList(value: unknown): value is RefineSentence[] {
  return (
    Array.isArray(value) &&
    value.every((item: unknown) => {
      if (typeof item !== 'object' || item === null) return false;
      const { text, cardIds } = item as { text?: unknown; cardIds?: unknown };
      return (
        typeof text === 'string' &&
        Array.isArray(cardIds) &&
        cardIds.every((id: unknown) => typeof id === 'string')
      );
    })
  );
}

/** 서버 응답 모양을 확인한다 (모양이 다르면 규칙 원문으로) */
export function isRefineResponse(value: unknown): value is RefineResponse {
  if (typeof value !== 'object' || value === null) return false;
  const { ok, topics, reason } = value as { ok?: unknown; topics?: unknown; reason?: unknown };
  if (ok === false) return REFINE_FAILURES.some((failure) => failure === reason);
  return (
    ok === true &&
    Array.isArray(topics) &&
    topics.every((topic: unknown) => topic === null || isSentenceList(topic))
  );
}
