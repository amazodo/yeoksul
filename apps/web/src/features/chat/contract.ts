/**
 * AI 상담 요청·답 형식 (T8.7 설계, ADR-0005). 브라우저와 서버가 같이 쓴다.
 * 맥락에는 엔진 결과 요약과 규칙 카드 풀이 문장·근거 ID만 싣는다.
 * 생년월일시·출생지·성별·나이·대운 시작 나이와 교운 날짜는 싣지 않는다 (NFR-PRIV-03).
 */
import { MAX_SENTENCE_CHARS, type RefineTopicInput } from '../refine/contract';

/** 서버 경로 (T8.8) */
export const CHAT_PATH = '/api/chat';

/** 엔진 결과 요약 줄의 근거 ID (카드 ID와 겹치지 않게 engine. 으로 시작한다) */
export const ENGINE_FACT_IDS = {
  pillars: 'engine.pillars',
  structure: 'engine.structure',
  yongsin: 'engine.yongsin',
  luck: 'engine.luck',
} as const;

/** 맥락 한 줄: 엔진 결과 요약(engine.*) 또는 규칙 카드 문장(카드 ID) */
export interface ChatFact {
  readonly id: string;
  readonly text: string;
}

/** 상담 맥락: 엔진 결과 요약 줄과 쉬운 모드 주제 풀이 (다듬기 요청과 같은 문장·카드 ID) */
export interface ChatContext {
  readonly facts: readonly ChatFact[];
  readonly topics: readonly RefineTopicInput[];
}

/** 답 문장 하나와 그 근거 ID (맥락 줄의 ID만) */
export interface ChatSentence {
  readonly text: string;
  readonly sourceIds: readonly string[];
}

/** 앞 질문과 검사를 통과한 답 */
export interface ChatTurn {
  readonly question: string;
  readonly answer: readonly ChatSentence[];
}

/** 요청 본문 */
export interface ChatRequest {
  readonly context: ChatContext;
  readonly history: readonly ChatTurn[];
  readonly question: string;
}

/** 모델이 고르는 답의 갈래. answer가 아니면 모델 글 대신 고정 안내를 보인다 */
export const CHAT_KINDS = ['answer', 'not-in-context', 'out-of-scope', 'expert'] as const;
export type ChatKind = (typeof CHAT_KINDS)[number];

/** 한도 (T8.1 P3: 한 대화 5질문) */
export const CHAT_LIMITS = {
  /** 질문 글자 수 */
  questionChars: 200,
  /** 한 대화의 질문 수 */
  questionsPerConversation: 5,
  /** 답 문장 수 */
  answerSentences: 6,
  /** 답 문장 하나의 글자 수 (다듬기와 같다) */
  sentenceChars: MAX_SENTENCE_CHARS,
  /** 요청 본문 바이트: 맥락(표본 약 3.7KB) + 앞 질문 4개와 답 */
  requestBytes: 32_768,
} as const;

/** 고정 안내를 보이는 까닭 */
export type ChatNotice =
  | 'not-in-context'
  | 'out-of-scope'
  | 'expert-medical'
  | 'expert-legal'
  | 'expert-investment'
  | 'personal-data'
  | 'too-long'
  | 'limit'
  | 'check-failed';

/** 고정 안내 문장 (모델 글이 아니다. 금지 표현 검사를 통과해야 한다) */
export const CHAT_NOTICES: Readonly<Record<ChatNotice, string>> = {
  'not-in-context':
    '이 사주 결과에 나온 풀이만으로는 답하기 어려운 질문이에요. 위의 풀이와 근거에서 찾을 수 있는 것을 물어봐 주세요.',
  'out-of-scope': '이 상담은 화면에 있는 이 사주 결과에 대한 질문만 받아요.',
  'expert-medical':
    '몸의 증상이나 치료는 사주로 판단할 수 없어요. 몸이 불편하면 의료 전문가와 상담하세요.',
  'expert-legal': '법률 문제는 사주로 판단할 수 없어요. 변호사 같은 법률 전문가와 상담하세요.',
  'expert-investment':
    '투자처럼 돈이 걸린 결정은 사주로 판단할 수 없어요. 금융 전문가와 상담하세요.',
  'personal-data':
    '질문에 생년월일이나 태어난 시각을 넣지 말아 주세요. 질문 글은 AI에 보내지고, 계산은 이 화면의 입력으로만 해요.',
  'too-long': `질문은 ${String(CHAT_LIMITS.questionChars)}자까지 쓸 수 있어요.`,
  limit: `이 대화에서는 질문을 ${String(CHAT_LIMITS.questionsPerConversation)}개까지 할 수 있어요.`,
  'check-failed':
    '근거를 확인할 수 있는 답을 만들지 못했어요. 질문을 조금 바꿔 다시 물어봐 주세요.',
};
