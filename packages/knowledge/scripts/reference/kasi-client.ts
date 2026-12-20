/**
 * 공공데이터포털 한국천문연구원 API 호출 도구 (기준 데이터 수집용, docs/kasi-openapi.md).
 * 인증키는 환경 변수 DATA_GO_KR_SERVICE_KEY(.env.local)에서 읽는다.
 * 키는 출력·저장하지 않으며, 오류 메시지에 요청 URL을 넣지 않는다.
 */
const API_BASE = 'https://apis.data.go.kr/B090041/openapi/service';
const KEY_ENV_NAME = 'DATA_GO_KR_SERVICE_KEY';
const SUCCESS_CODE = '00';
const KEY_MASK = '[KEY]';

/** 요청 사이 간격 (초당 30건 제한보다 낮게) */
const REQUEST_INTERVAL_MS = 120;

/** 실패 시 최대 시도 횟수와 재시도 대기 */
const MAX_ATTEMPTS = 3;
const RETRY_DELAY_MS = 3000;

/** 응답의 <item> 하나: 태그 이름 → 값(앞뒤 공백 제거) */
export type ApiItem = Readonly<Record<string, string>>;

/** 응답 한 쪽: 전체 건수와 항목들 */
export interface ApiPage {
  totalCount: number;
  items: ApiItem[];
}

/** 환경 변수에서 인증키를 읽는다 */
export function readServiceKey(): string {
  const key = process.env[KEY_ENV_NAME];
  if (key === undefined || key === '') {
    throw new Error(`환경 변수 ${KEY_ENV_NAME}이 없습니다 (.env.local 확인)`);
  }
  return key;
}

/** 요청 URL. 포털의 '인코딩된 키'(% 포함)는 다시 인코딩하지 않는다 */
function buildUrl(key: string, path: string, params: Readonly<Record<string, string>>): string {
  const query = new URLSearchParams(params).toString();
  const serviceKey = key.includes('%') ? key : encodeURIComponent(key);
  return `${API_BASE}/${path}?${query}&ServiceKey=${serviceKey}`;
}

/** XML에서 태그 값 하나를 꺼낸다 */
function pickTag(body: string, tag: string): string | undefined {
  return new RegExp(`<${tag}>([^<]*)</${tag}>`).exec(body)?.[1]?.trim();
}

/** XML 응답의 <item>들을 태그 이름 → 값 객체로 바꾼다 */
function parseItems(body: string): ApiItem[] {
  return [...body.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((match) => {
    const fields = [...(match[1] ?? '').matchAll(/<(\w+)>([^<]*)<\/\1>/g)];
    return Object.fromEntries(fields.map((field) => [field[1] ?? '', (field[2] ?? '').trim()]));
  });
}

/** 지정한 시간만큼 기다린다 */
function sleep(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/** 한 번 요청해 성공하면 결과를, 실패하면 이유를 돌려준다 */
async function requestOnce(key: string, url: string): Promise<ApiPage | string> {
  try {
    const response = await fetch(url);
    const body = (await response.text()).split(key).join(KEY_MASK);
    const resultCode = pickTag(body, 'resultCode');
    if (response.ok && resultCode === SUCCESS_CODE) {
      return { totalCount: Number(pickTag(body, 'totalCount') ?? '0'), items: parseItems(body) };
    }
    const detail = pickTag(body, 'resultMsg') ?? pickTag(body, 'returnAuthMsg') ?? '';
    return `HTTP ${String(response.status)} resultCode=${resultCode ?? '-'} ${detail}`;
  } catch (error) {
    return error instanceof Error ? error.name : '알 수 없는 오류';
  }
}

/**
 * API를 호출한다. 실패하면 MAX_ATTEMPTS번까지 다시 시도하고, 그래도 실패하면 예외를 던진다.
 * 성공한 뒤에는 요청 간격만큼 기다린다.
 */
export async function fetchApi(
  key: string,
  path: string,
  params: Readonly<Record<string, string>>,
): Promise<ApiPage> {
  const url = buildUrl(key, path, params);
  let lastProblem = '';
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const outcome = await requestOnce(key, url);
    if (typeof outcome !== 'string') {
      await sleep(REQUEST_INTERVAL_MS);
      return outcome;
    }
    lastProblem = outcome;
    await sleep(RETRY_DELAY_MS);
  }
  throw new Error(`${path} 요청 실패 (${JSON.stringify(params)}): ${lastProblem}`);
}
