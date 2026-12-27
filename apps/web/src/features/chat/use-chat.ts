/**
 * AI 상담 대화 React 훅 (T8.8). 대화는 이 칸의 메모리에만 둔다 (새로 고치면 지워진다, ADR-0005 8절).
 * 맥락은 질문을 보낼 때 만든다(첫 화면 그리기에 계산을 더하지 않는다, LCP 보호).
 * 보낼 때 맥락이 앞 대화와 다르면(고른 해·계산 설정이 바뀜) 대화를 새로 시작한다: 앞 답은 옛 맥락의 근거라서다.
 */
import { useRef, useState, type Dispatch, type RefObject, type SetStateAction } from 'react';

import { hashText } from '../refine/client';

import { postChat } from './client';
import type { ChatContext, ChatNotice, ChatRequest, ChatResponse } from './contract';
import { chatRequestOf, remainingQuestionsOf, settledEntry, type ChatEntry } from './conversation';
import { questionIssueOf } from './question';

/** 대화 상태: 맥락 키(처음에는 null)와 줄들, 맥락이 바뀌어 새로 시작했는지 */
interface ConversationState {
  readonly contextKey: string | null;
  readonly entries: readonly ChatEntry[];
  readonly restarted: boolean;
}

/** 화면에 주는 대화 */
export interface ChatConversation {
  readonly entries: readonly ChatEntry[];
  readonly pending: boolean;
  readonly remaining: number;
  readonly restarted: boolean;
  /** 질문을 보낸다. 보내기 전 검사·질문 수에 걸리면 그 안내 이름을 돌려준다 (보내지 않는다) */
  ask(question: string): ChatNotice | null;
}

const INITIAL_STATE: ConversationState = { contextKey: null, entries: [], restarted: false };

/** 보낼 맥락에 맞는 대화 줄기 (맥락이 바뀌었으면 빈 줄기) */
function conversationFor(state: ConversationState, contextKey: string): ConversationState {
  if (state.contextKey === contextKey) return { ...state, restarted: false };
  const restarted = state.contextKey !== null && state.entries.length > 0;
  return { contextKey, entries: [], restarted };
}

/** 질문 하나를 보내는 데 쓰는 것 */
interface AskDeps {
  readonly state: ConversationState;
  readonly setState: Dispatch<SetStateAction<ConversationState>>;
  readonly nextId: RefObject<number>;
  readonly contextOf: () => ChatContext;
  readonly send: (request: ChatRequest) => Promise<ChatResponse>;
}

/** 질문을 검사하고 보낸다. 답이 오면 기다리던 줄을 채운다 */
function askQuestion(deps: AskDeps, question: string): ChatNotice | null {
  const issue = questionIssueOf(question);
  if (issue !== null) return issue;
  if (deps.state.entries.some((entry) => entry.state === 'pending')) return null;
  const context = deps.contextOf();
  const base = conversationFor(deps.state, hashText(JSON.stringify(context)));
  if (remainingQuestionsOf(base.entries) === 0) return 'limit';
  const entry: ChatEntry = {
    id: deps.nextId.current++,
    question: question.trim(),
    state: 'pending',
  };
  deps.setState({ ...base, entries: [...base.entries, entry] });
  void deps.send(chatRequestOf(context, base.entries, question)).then((response) => {
    deps.setState((current) => ({
      ...current,
      entries: current.entries.map((item) =>
        item.id === entry.id ? settledEntry(item, response) : item,
      ),
    }));
  });
  return null;
}

/** 상담 대화 */
export function useChatConversation(
  contextOf: () => ChatContext,
  send: (request: ChatRequest) => Promise<ChatResponse> = postChat,
): ChatConversation {
  const [state, setState] = useState<ConversationState>(INITIAL_STATE);
  const nextId = useRef(0);
  return {
    entries: state.entries,
    pending: state.entries.some((entry) => entry.state === 'pending'),
    remaining: remainingQuestionsOf(state.entries),
    restarted: state.restarted,
    ask: (question) => askQuestion({ state, setState, nextId, contextOf, send }, question),
  };
}
