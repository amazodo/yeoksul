/**
 * 상담 대화 한 줄기 (T8.8, 브라우저). 대화는 그 탭의 메모리에만 둔다 (ADR-0005 8절).
 * 앞 대화(history)에는 검사를 통과한 답만 넣고, 질문 수는 서버가 답한 질문(답·안내)만 센다.
 * 보내기 전 검사에 걸린 질문과 장애로 답을 못 받은 질문은 세지 않는다.
 */
import type { RefineFailure } from '../refine/contract';

import {
  CHAT_LIMITS,
  ENGINE_FACT_IDS,
  type ChatContext,
  type ChatNotice,
  type ChatRequest,
  type ChatResponse,
  type ChatSentence,
  type ChatTurn,
} from './contract';

/** 대화 한 줄: 질문과 그 결과 */
export type ChatEntry = { readonly id: number; readonly question: string } & (
  | { readonly state: 'pending' }
  | { readonly state: 'answer'; readonly sentences: readonly ChatSentence[] }
  | { readonly state: 'notice'; readonly notice: ChatNotice }
  | { readonly state: 'failure'; readonly reason: RefineFailure }
);

/** 장애·한도 안내 (모델 글이 아니다. 다듬기와 같은 까닭, ADR-0005 7절) */
export const CHAT_FAILURE_TEXT: Readonly<Record<RefineFailure, string>> = {
  disabled: '지금은 AI 상담을 쓸 수 없어요.',
  invalid: '이 질문은 보낼 수 없었어요. 화면을 새로 고친 뒤 다시 물어봐 주세요.',
  'too-large': '이 질문은 보낼 수 없었어요. 화면을 새로 고친 뒤 다시 물어봐 주세요.',
  'rate-limited': '질문이 많아 잠시 쉬고 있어요. 몇 분 뒤에 다시 물어봐 주세요.',
  'spend-limit': '이번 달 AI 사용 한도를 다 써서 상담을 쉬고 있어요.',
  timeout: '답이 늦어져 멈췄어요. 잠시 뒤에 다시 물어봐 주세요.',
  busy: 'AI 서비스가 붐벼요. 잠시 뒤에 다시 물어봐 주세요.',
  refused: '이 질문에는 답을 받지 못했어요. 다르게 물어봐 주세요.',
  upstream: '답을 받지 못했어요. 잠시 뒤에 다시 물어봐 주세요.',
};

/** 엔진 요약 줄 근거의 화면 이름 (근거 ID engine.* 는 '계산 결과'로 보인다, ADR-0005 3절) */
export const ENGINE_SOURCE_LABELS: Readonly<Record<string, string>> = {
  [ENGINE_FACT_IDS.pillars]: '계산 결과: 원국',
  [ENGINE_FACT_IDS.structure]: '계산 결과: 원국 구조',
  [ENGINE_FACT_IDS.yongsin]: '계산 결과: 강약과 용신',
  [ENGINE_FACT_IDS.luck]: '계산 결과: 그해 운',
};

/** 앞 대화: 검사를 통과한 답만 */
export function historyOf(entries: readonly ChatEntry[]): ChatTurn[] {
  return entries.flatMap((entry) =>
    entry.state === 'answer' ? [{ question: entry.question, answer: entry.sentences }] : [],
  );
}

/** 이 대화에서 쓴 질문 수 (서버가 답이나 안내를 돌려준 질문) */
export function usedQuestionsOf(entries: readonly ChatEntry[]): number {
  return entries.filter((entry) => entry.state === 'answer' || entry.state === 'notice').length;
}

/** 남은 질문 수 */
export function remainingQuestionsOf(entries: readonly ChatEntry[]): number {
  return Math.max(0, CHAT_LIMITS.questionsPerConversation - usedQuestionsOf(entries));
}

/** 요청 본문 (맥락·앞 대화·질문만, 입력값 없음) */
export function chatRequestOf(
  context: ChatContext,
  entries: readonly ChatEntry[],
  question: string,
): ChatRequest {
  return { context, history: historyOf(entries), question: question.trim() };
}

/** 응답으로 기다리던 줄을 채운다 */
export function settledEntry(entry: ChatEntry, response: ChatResponse): ChatEntry {
  const { id, question } = entry;
  if (!response.ok) return { id, question, state: 'failure', reason: response.reason };
  if (response.kind === 'notice') return { id, question, state: 'notice', notice: response.notice };
  return { id, question, state: 'answer', sentences: response.sentences };
}
