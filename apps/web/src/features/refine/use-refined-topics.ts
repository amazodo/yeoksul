/**
 * 해석 문단을 AI로 다듬어 받는 React 훅 (T5.7). 처음에는 규칙 원문을 보이고,
 * 다듬은 글이 와서 검사를 통과한 주제만 바꾼다 (LCP 보호, FR-INT-05).
 */
import type { TopicInterpretation } from '@yeoksul/engine';
import { useEffect, useMemo, useState } from 'react';

import { browserTransport, fetchRefined } from './client';
import { refineRequestOf, type RefineResponse } from './contract';
import { displayTopicsOf, type DisplayTopic } from './display';

/** 받은 응답과 그 응답의 요청 본문 (요청이 바뀌면 옛 응답을 쓰지 않는다) */
interface Received {
  readonly body: string;
  readonly response: RefineResponse;
}

/** enabled면 다듬기를 부르고, 화면에 보일 문단을 돌려준다 (꺼져 있으면 규칙 원문) */
export function useRefinedTopics(
  topics: readonly TopicInterpretation[],
  enabled: boolean,
): DisplayTopic[] {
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
  return displayTopicsOf(topics, response);
}
