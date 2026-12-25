/**
 * 해석 문단을 AI로 다듬어 받는 React 훅 (T5.7). 처음에는 규칙 원문을 보이고,
 * 다듬은 글이 와서 검사를 통과한 주제만 바꾼다 (LCP 보호, FR-INT-05).
 */
import type { TopicInterpretation } from '@yeoksul/engine';
import { useEffect, useMemo, useState } from 'react';

import { browserTransport, fetchRefined } from './client';
import { refineRequestOf, type RefineFailure, type RefineResponse } from './contract';
import { displayTopicsOf, type DisplayTopic } from './display';

/** 받은 응답과 그 응답의 요청 본문 (요청이 바뀌면 옛 응답을 쓰지 않는다) */
interface Received {
  readonly body: string;
  readonly response: RefineResponse;
}

/** 다듬기 상태: 부르지 않음, 기다리는 중, 받음, 또는 규칙 원문을 보이는 까닭 (화면 data-refine, T5.9) */
export type RefineState = 'off' | 'waiting' | 'refined' | RefineFailure;

/** 화면에 보일 문단과 다듬기 상태 */
export interface RefinedTopics {
  readonly topics: DisplayTopic[];
  readonly state: RefineState;
}

/** 응답으로 다듬기 상태를 정한다 */
function refineStateOf(enabled: boolean, response: RefineResponse | null): RefineState {
  if (!enabled) return 'off';
  if (response === null) return 'waiting';
  return response.ok ? 'refined' : response.reason;
}

/** enabled면 다듬기를 부르고, 화면에 보일 문단을 돌려준다 (꺼져 있으면 규칙 원문) */
export function useRefinedTopics(
  topics: readonly TopicInterpretation[],
  enabled: boolean,
): RefinedTopics {
  const request = useMemo(() => (enabled ? refineRequestOf(topics) : null), [topics, enabled]);
  const body = request === null ? null : JSON.stringify(request);
  const [received, setReceived] = useState<Received | null>(null);
  useEffect(() => {
    if (request === null || body === null) return;
    let alive = true;
    void fetchRefined(request, browserTransport()).then((response) => {
      if (alive) setReceived({ body, response });
    });
    return () => {
      alive = false;
    };
  }, [request, body]);
  const response = received !== null && received.body === body ? received.response : null;
  return {
    topics: displayTopicsOf(topics, response),
    state: refineStateOf(request !== null, response),
  };
}
