/**
 * AI 다듬기 요청 읽기 (T5.7, 서버 전용): 크기 상한 → JSON → 형식 → 허용 문장.
 * 허용 문장 검사는 요청의 문장이 실제 규칙 카드에서 나온 문장인지 본다.
 * 카드에 없는 글은 받지 않으므로 이 경로를 아무 글이나 보내는 AI 창구로 쓸 수 없다 (남용 방지).
 */
import {
  EASY_SCHOOL_TEXT,
  NATAL_TOPICS,
  withClassicLeadAgain,
  natalTopicCards,
  splitSentences,
  yearTopicCards,
  type InterpretationTopic,
} from '@yeoksul/engine';
import type { RuleCard } from '@yeoksul/knowledge';
import { z } from 'zod';

import {
  MAX_CARD_IDS_PER_SENTENCE,
  MAX_REQUEST_BYTES,
  MAX_SENTENCE_CHARS,
  MAX_SENTENCES_PER_TOPIC,
  MAX_TOPICS,
  type RefineRequest,
  type RefineTopicInput,
} from '../contract';

/** 카드 ID 글자 수 상한 */
const MAX_CARD_ID_CHARS = 64;

const sentenceSchema = z.strictObject({
  text: z.string().min(1).max(MAX_SENTENCE_CHARS),
  cardIds: z.array(z.string().min(1).max(MAX_CARD_ID_CHARS)).min(1).max(MAX_CARD_IDS_PER_SENTENCE),
});

/** 요청 본문 형식 (모르는 필드는 받지 않는다: 출생 정보가 끼어들 자리를 두지 않는다) */
export const refineRequestSchema = z.strictObject({
  topics: z
    .array(
      z.strictObject({
        topic: z.enum([...NATAL_TOPICS, 'year']),
        sentences: z.array(sentenceSchema).min(1).max(MAX_SENTENCES_PER_TOPIC),
      }),
    )
    .min(1)
    .max(MAX_TOPICS),
});

/** 요청 읽기 결과 */
export type ParsedRefineRequest =
  | { readonly ok: true; readonly request: RefineRequest }
  | { readonly ok: false; readonly reason: 'invalid' | 'too-large' };

/** 주제의 카드 묶음 */
function topicPoolOf(cards: readonly RuleCard[], topic: InterpretationTopic): RuleCard[] {
  return topic === 'year' ? yearTopicCards(cards) : natalTopicCards(cards, topic);
}

/** 카드 한 장이 쉬운 모드에서 낼 수 있는 문장 (풀이·원문·보완, 문단 안에서 '옛 책은 '을 '옛 풀이로는 '으로 바꾼 꼴 포함, T8.5) */
function cardSentences(card: RuleCard): string[] {
  const texts = [card.then.statement, card.then.easy, card.then.remedy];
  const sentences = texts.flatMap((text) => (text === undefined ? [] : splitSentences(text)));
  return sentences.flatMap((sentence) => {
    const trimmed = withClassicLeadAgain(sentence);
    return trimmed === undefined ? [sentence] : [sentence, trimmed];
  });
}

/** 주제 하나의 문장이 모두 그 주제 카드에서 나온 문장인지 */
function isAllowedTopic(cards: readonly RuleCard[], input: RefineTopicInput): boolean {
  const pool = new Map(topicPoolOf(cards, input.topic).map((card) => [card.id, card]));
  return input.sentences.every((sentence) => {
    const cited = sentence.cardIds.map((id) => pool.get(id));
    if (cited.some((card) => card === undefined)) return false;
    if (sentence.text === EASY_SCHOOL_TEXT) return true;
    return cited.some((card) => card !== undefined && cardSentences(card).includes(sentence.text));
  });
}

/** 요청의 모든 문장이 실제 카드 문장이고 카드 ID가 그 주제의 카드인지 */
export function isAllowedRequest(request: RefineRequest, cards: readonly RuleCard[]): boolean {
  return request.topics.every((topic) => isAllowedTopic(cards, topic));
}

/** 요청 본문 글을 읽는다 */
export function parseRefineBody(body: string, cards: readonly RuleCard[]): ParsedRefineRequest {
  if (new TextEncoder().encode(body).length > MAX_REQUEST_BYTES) {
    return { ok: false, reason: 'too-large' };
  }
  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return { ok: false, reason: 'invalid' };
  }
  const parsed = refineRequestSchema.safeParse(json);
  if (!parsed.success || !isAllowedRequest(parsed.data, cards)) {
    return { ok: false, reason: 'invalid' };
  }
  return { ok: true, request: parsed.data };
}
