/**
 * 브라우저에서 AI 상담 부르기 (T8.8). 질문마다 한 번 부르고 저장하지 않는다 (탭 메모리만, ADR-0005 8절).
 * 어떤 실패든 던지지 않고 까닭으로 돌려준다 → 상담 칸에 안내만 보인다.
 */
import { REFINE_FAILURE_STATUS, type RefineFailure } from '../refine/contract';

import { CHAT_PATH, isChatResponse, type ChatRequest, type ChatResponse } from './contract';

/** 브라우저가 기다리는 시간 (서버 함수 최대 실행 시간 60초보다 조금 길게) */
const CLIENT_TIMEOUT_MS = 65_000;
/** 요청 수 제한 HTTP 상태 (앱 서버와 Vercel 방화벽이 같다) */
const RATE_LIMITED_STATUS = REFINE_FAILURE_STATUS['rate-limited'];

/** 실패 응답 */
function failure(reason: RefineFailure): ChatResponse {
  return { ok: false, reason };
}

/** 질문을 보내 답을 받는다 */
export async function postChat(
  request: ChatRequest,
  fetcher: typeof fetch = (...args) => fetch(...args),
): Promise<ChatResponse> {
  try {
    const response = await fetcher(CHAT_PATH, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(CLIENT_TIMEOUT_MS),
    });
    const json: unknown = await response.json().catch(() => null);
    if (isChatResponse(json)) return json;
    // 앱 앞단(Vercel 방화벽 요청 수 규칙)이 막으면 이 앱의 응답 모양이 아니다 (T8.6)
    return failure(response.status === RATE_LIMITED_STATUS ? 'rate-limited' : 'upstream');
  } catch (error) {
    return failure(
      error instanceof DOMException && error.name === 'TimeoutError' ? 'timeout' : 'upstream',
    );
  }
}
