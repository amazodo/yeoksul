/**
 * AI 상담 요청 읽기 (T8.8, 서버 전용): 크기 상한 → JSON → 형식 → 맥락·앞 대화 확인.
 * 맥락은 결과 화면이 만든 글(chatContextOf)이어야 한다: 엔진 요약 줄은 정해진 꼴, 주제 문장은 실제 카드 문장,
 * 앞 답은 답 검사를 다시 통과해야 한다. 아무 글이나 맥락에 실어 이 경로를 AI 창구로 쓰지 못하게 한다 (남용 방지).
 */
import { readingText } from '@yeoksul/engine';
import type { RuleCard } from '@yeoksul/knowledge';
import { z } from 'zod';

import { MAX_TOPICS } from '../../refine/contract';
import { isAllowedRequest, refineRequestSchema } from '../../refine/server/request';
import { CHAT_LIMITS, ENGINE_FACT_IDS, type ChatFact, type ChatRequest } from '../contract';
import { questionIssueOf } from '../question';

import { chatAnswerProblems } from './check';

/** 근거 ID 글자 수 상한 (카드 ID와 같다) */
const MAX_SOURCE_ID_CHARS = 64;
/** 맥락 줄 수 상한: 원국·구조·강약·두 용신의 관계·운 */
const MAX_FACTS = 5;
/** 엔진 요약 줄 하나의 글자 수 상한 (표본 최대 약 200자의 두 배) */
const MAX_FACT_CHARS = 400;
/** 질문 글자 수 상한 (형식 검사용. 200자를 넘으면 'too-long' 안내로 답한다) */
const MAX_QUESTION_INPUT_CHARS = 2000;
/** 두 용신의 관계 카드 ID 머리 */
const RELATION_CARD_PREFIX = 'yongsin-relation-';

const sentenceSchema = z.strictObject({
  text: z.string().min(1).max(CHAT_LIMITS.sentenceChars),
  sourceIds: z.array(z.string().min(1).max(MAX_SOURCE_ID_CHARS)).min(1),
});

/** 요청 본문 형식 (모르는 필드는 받지 않는다: 출생 정보가 끼어들 자리를 두지 않는다) */
export const chatRequestSchema = z.strictObject({
  context: z.strictObject({
    facts: z
      .array(
        z.strictObject({
          id: z.string().min(1).max(MAX_SOURCE_ID_CHARS),
          text: z.string().min(1).max(MAX_FACT_CHARS),
        }),
      )
      .min(1)
      .max(MAX_FACTS),
    // 주제 형식은 다듬기 요청과 같다 (문장이 있는 주제가 없으면 빈 배열)
    topics: z.array(refineRequestSchema.shape.topics.element).max(MAX_TOPICS),
  }),
  history: z
    .array(
      z.strictObject({
        question: z.string().min(1).max(CHAT_LIMITS.questionChars),
        answer: z.array(sentenceSchema).min(1).max(CHAT_LIMITS.answerSentences),
      }),
    )
    .max(CHAT_LIMITS.questionsPerConversation),
  question: z.string().min(1).max(MAX_QUESTION_INPUT_CHARS),
});

/** 요청 읽기 결과 */
export type ParsedChatRequest =
  | { readonly ok: true; readonly request: ChatRequest }
  | { readonly ok: false; readonly reason: 'invalid' | 'too-large' };

/** 간지 두 글자 (한자) */
const GANJI = '[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]';
/** 원국 줄 꼴 (context.ts pillarsFact) */
const PILLARS_PATTERN = new RegExp(
  `^원국\\(사주 여덟 글자\\): 연주 ${GANJI}, 월주 ${GANJI}, 일주 ${GANJI}, (시주 ${GANJI}|시주는 태어난 시각을 몰라 비워 둡니다)\\.$`,
);
/** 운 줄 꼴 (context.ts luckFact) */
const LUCK_PATTERN = new RegExp(
  `^\\d{4}년 세운은 ${GANJI}입니다\\.( 그해 대운은 ${GANJI}입니다\\.)?( 그해 안에 대운이 바뀝니다\\.)?$`,
);
/**
 * 구조·강약 줄에 쓰는 글자: 한글, 천간·지지·오행 한자, 특수 구조 이름의 한자(전왕 曲直·炎上·稼穑·从革·润下,
 * 화기 '甲己化土' 꼴, data/tables/special-structures.yaml), 숫자, 문장 부호 (영문·다른 한자 없음)
 */
const SUMMARY_PATTERN =
  /^[가-힣\s0-9甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥金木水火土曲直炎上稼穑从革润下化()·,.%—:']+$/u;
/** 구조·강약 줄의 머리 (structureLines·easySummary 첫 문장) */
const SUMMARY_LEADS: Readonly<Record<string, string>> = {
  [ENGINE_FACT_IDS.structure]: '일간은 ',
  [ENGINE_FACT_IDS.yongsin]: '일간 ',
};

/** 엔진 요약 줄이 정해진 꼴인지 */
function isEngineFact(fact: ChatFact): boolean {
  if (fact.id === ENGINE_FACT_IDS.pillars) return PILLARS_PATTERN.test(fact.text);
  if (fact.id === ENGINE_FACT_IDS.luck) return LUCK_PATTERN.test(fact.text);
  const lead = SUMMARY_LEADS[fact.id];
  return lead !== undefined && fact.text.startsWith(lead) && SUMMARY_PATTERN.test(fact.text);
}

/** 두 용신의 관계 줄이 그 카드의 자세한 문장인지 (맥락은 역학 낱말로 적는다) */
function isRelationFact(fact: ChatFact, cards: readonly RuleCard[]): boolean {
  if (!fact.id.startsWith(RELATION_CARD_PREFIX)) return false;
  const card = cards.find((item) => item.id === fact.id);
  return card !== undefined && readingText(card, 'detail') === fact.text;
}

/** 맥락 줄: 원국·구조·강약은 꼭 있고, ID는 한 번씩, 줄마다 정해진 꼴 */
function isAllowedFacts(facts: readonly ChatFact[], cards: readonly RuleCard[]): boolean {
  const ids = facts.map((fact) => fact.id);
  if (new Set(ids).size !== ids.length) return false;
  const required = [ENGINE_FACT_IDS.pillars, ENGINE_FACT_IDS.structure, ENGINE_FACT_IDS.yongsin];
  if (!required.every((id) => ids.includes(id))) return false;
  return facts.every((fact) => isEngineFact(fact) || isRelationFact(fact, cards));
}

/** 맥락과 앞 대화가 결과 화면이 만든 글인지 (앞 질문은 질문 검사, 앞 답은 답 검사를 다시 통과해야 한다) */
export function isAllowedChatRequest(request: ChatRequest, cards: readonly RuleCard[]): boolean {
  const { context, history } = request;
  if (!isAllowedFacts(context.facts, cards)) return false;
  if (!isAllowedRequest({ topics: context.topics }, cards)) return false;
  return history.every(
    (turn) =>
      questionIssueOf(turn.question) === null &&
      chatAnswerProblems(context, turn.answer).length === 0,
  );
}

/** 요청 본문 글을 읽는다 */
export function parseChatBody(body: string, cards: readonly RuleCard[]): ParsedChatRequest {
  if (new TextEncoder().encode(body).length > CHAT_LIMITS.requestBytes) {
    return { ok: false, reason: 'too-large' };
  }
  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return { ok: false, reason: 'invalid' };
  }
  const parsed = chatRequestSchema.safeParse(json);
  if (!parsed.success || !isAllowedChatRequest(parsed.data, cards)) {
    return { ok: false, reason: 'invalid' };
  }
  return { ok: true, request: parsed.data };
}
