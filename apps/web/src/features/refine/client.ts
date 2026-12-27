/**
 * 브라우저에서 AI 다듬기 부르기 (T5.7). 같은 원문이면 브라우저 세션 저장소의 결과를 다시 쓴다
 * (서버에는 저장하지 않는다). 어떤 실패든 던지지 않고 까닭으로 돌려준다 → 규칙 원문 표시.
 * 다시 불러도 같을 실패(꺼짐·월 한도·거절·요청 오류)는 페이지 메모리에 두어 다시 보내지 않고,
 * 잠깐의 실패(시간 초과·과부하·요청 수 제한·기타)는 다음 표시 때 다시 부른다.
 */
import {
  isRefineResponse,
  REFINE_FAILURE_STATUS,
  REFINE_PATH,
  type RefineFailure,
  type RefineRequest,
  type RefineResponse,
} from './contract';

/** 세션 저장소 키 앞부분 */
const CACHE_PREFIX = 'yeoksul:refine:';
/** 브라우저가 기다리는 시간 (서버 함수 최대 실행 시간보다 조금 길게) */
const CLIENT_TIMEOUT_MS = 65_000;

/** 다시 불러도 같을 실패 */
const LASTING_FAILURES: ReadonlySet<RefineFailure> = new Set([
  'disabled',
  'spend-limit',
  'refused',
  'invalid',
  'too-large',
]);

/** 부를 때 쓰는 것 (테스트는 가짜를 끼운다) */
export interface RefineTransport {
  readonly fetcher: typeof fetch;
  readonly storage: Pick<Storage, 'getItem' | 'setItem'> | null;
  /** 페이지 메모리의 실패 기록 (요청 키 → 응답) */
  readonly failures: Map<string, RefineResponse>;
}

/** cyrb53 해시 상수 (공개 알고리즘의 씨앗·곱수·자리 이동) */
const HASH = {
  seedA: 0xdeadbeef,
  seedB: 0x41c6ce57,
  mulA: 2654435761,
  mulB: 1597334677,
  mixA: 2246822507,
  mixB: 3266489909,
  shiftA: 16,
  shiftB: 13,
  highMask: 0x1fffff,
  lowSpan: 0x100000000,
  radix: 36,
} as const;

/** 글의 53비트 해시 (cyrb53). 저장소 키를 짧게 한다 */
export function hashText(text: string): string {
  let h1: number = HASH.seedA;
  let h2: number = HASH.seedB;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ code, HASH.mulA);
    h2 = Math.imul(h2 ^ code, HASH.mulB);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> HASH.shiftA), HASH.mixA) ^
    Math.imul(h2 ^ (h2 >>> HASH.shiftB), HASH.mixB);
  h2 =
    Math.imul(h2 ^ (h2 >>> HASH.shiftA), HASH.mixA) ^
    Math.imul(h1 ^ (h1 >>> HASH.shiftB), HASH.mixB);
  return ((HASH.highMask & h2) * HASH.lowSpan + (h1 >>> 0)).toString(HASH.radix);
}

/** 저장소에서 읽는다 (없거나 깨졌으면 null) */
function readCache(transport: RefineTransport, key: string): RefineResponse | null {
  try {
    const value: unknown = JSON.parse(transport.storage?.getItem(key) ?? 'null');
    return isRefineResponse(value) && value.ok ? value : null;
  } catch {
    return null;
  }
}

/** 저장소에 쓴다 (가득 찼거나 막혔으면 버린다) */
function writeCache(transport: RefineTransport, key: string, response: RefineResponse): void {
  try {
    transport.storage?.setItem(key, JSON.stringify(response));
  } catch {
    // 저장 실패는 다음에 다시 부르면 된다
  }
}

/** 요청 수 제한 HTTP 상태 (앱 서버와 Vercel 방화벽이 같다) */
const RATE_LIMITED_STATUS = REFINE_FAILURE_STATUS['rate-limited'];

/** 서버를 부른다 */
async function post(transport: RefineTransport, body: string): Promise<RefineResponse> {
  try {
    const response = await transport.fetcher(REFINE_PATH, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body,
      signal: AbortSignal.timeout(CLIENT_TIMEOUT_MS),
    });
    const json: unknown = await response.json().catch(() => null);
    if (isRefineResponse(json)) return json;
    // 앱 앞단(Vercel 방화벽 요청 수 규칙)이 막으면 이 앱의 응답 모양이 아니다 (T8.6)
    return failure(response.status === RATE_LIMITED_STATUS ? 'rate-limited' : 'upstream');
  } catch (error) {
    return failure(
      error instanceof DOMException && error.name === 'TimeoutError' ? 'timeout' : 'upstream',
    );
  }
}

/** 실패 응답 */
function failure(reason: RefineFailure): RefineResponse {
  return { ok: false, reason };
}

/** 다듬은 문장을 받는다. 성공한 응답만 세션 저장소에 두고, 오래갈 실패는 메모리에 둔다 */
export async function fetchRefined(
  request: RefineRequest,
  transport: RefineTransport,
): Promise<RefineResponse> {
  const body = JSON.stringify(request);
  const key = CACHE_PREFIX + hashText(body);
  const cached = readCache(transport, key) ?? transport.failures.get(key);
  if (cached !== undefined) return cached;
  const response = await post(transport, body);
  if (response.ok) writeCache(transport, key, response);
  else if (LASTING_FAILURES.has(response.reason)) transport.failures.set(key, response);
  return response;
}

/** 페이지 메모리의 실패 기록 (새로 고침하면 비워진다) */
const pageFailures = new Map<string, RefineResponse>();

/** 브라우저 기본 전송 (세션 저장소를 못 쓰면 저장 없이) */
export function browserTransport(): RefineTransport {
  return {
    fetcher: (...args) => fetch(...args),
    storage: sessionStorageOrNull(),
    failures: pageFailures,
  };
}

/** 세션 저장소 (막힌 브라우저면 null) */
function sessionStorageOrNull(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}
