/**
 * AI 다듬기 서버 경로의 처리 (T5.7, 서버 전용). route.ts는 의존성만 끼운다 (테스트는 가짜를 끼운다).
 * 차례: 켜짐 확인 → 요청 수 제한 → 요청 읽기(크기·형식·허용 문장) → Claude → 주제별 출력 검사.
 * 실패하면 까닭만 돌려주고, 브라우저는 규칙 원문을 그대로 보인다 (FR-INT-05).
 */
import type { RuleCard } from '@yeoksul/knowledge';

import {
  MAX_REQUEST_BYTES,
  type RefineFailure,
  type RefineRequest,
  type RefineResponse,
  type RefineSentence,
} from '../contract';

import { refinedTopicProblems, type RefineProblem } from './check';
import { DEFAULT_REFINE_MODEL, type RefineCall, type RefineOutput } from './claude';
import { clientKeyOf, type RateLimiter } from './rate-limit';
import { parseRefineBody } from './request';

/** 서버 환경 변수로 정하는 설정 */
export interface RefineConfig {
  readonly enabled: boolean;
  readonly model: string;
}

/** 환경 변수 이름 (README·작업 문서와 같게) */
export const REFINE_ENV = {
  enabled: 'YEOKSUL_AI_ENABLED',
  model: 'YEOKSUL_AI_MODEL',
  apiKey: 'ANTHROPIC_API_KEY',
} as const;

/** 환경 변수에서 설정을 읽는다. 켜기 값이 'true'이고 키가 있어야 켜진다 (키 값은 보지 않고 있는지만 본다) */
export function refineConfigOf(env: Readonly<Record<string, string | undefined>>): RefineConfig {
  const key = env[REFINE_ENV.apiKey];
  const model = env[REFINE_ENV.model]?.trim();
  return {
    enabled: env[REFINE_ENV.enabled] === 'true' && key !== undefined && key.length > 0,
    model: model === undefined || model.length === 0 ? DEFAULT_REFINE_MODEL : model,
  };
}

/** 로그에 쓰는 부분 (pino 호환) */
export interface RefineLogger {
  info(fields: Readonly<Record<string, unknown>>, message: string): void;
}

/** 처리에 끼우는 의존성 */
export interface RefineDeps {
  readonly config: RefineConfig;
  readonly cards: readonly RuleCard[];
  readonly limiter: RateLimiter;
  readonly refine: (model: string, request: RefineRequest) => Promise<RefineCall>;
  readonly logger: RefineLogger;
  readonly now: () => number;
}

/** 성공 HTTP 상태 */
const OK_STATUS = 200;

/** 까닭별 HTTP 상태 */
const FAILURE_STATUS: Readonly<Record<RefineFailure, number>> = {
  disabled: 503,
  invalid: 400,
  'too-large': 413,
  'rate-limited': 429,
  'spend-limit': 503,
  timeout: 504,
  busy: 503,
  refused: 502,
  upstream: 502,
};

/** 응답 (저장하지 않게 한다) */
function respond(body: RefineResponse, status: number): Response {
  return Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
}

/** 주제별로 출력을 검사해 통과한 주제만 싣는다 */
function checkedTopics(request: RefineRequest, output: RefineOutput) {
  const problems: RefineProblem[] = [];
  const topics = request.topics.map((input, index): RefineSentence[] | null => {
    const sentences = output.topics[index]?.sentences;
    const found =
      sentences === undefined ? (['empty'] as const) : refinedTopicProblems(input, sentences);
    problems.push(...found);
    return found.length === 0 && sentences !== undefined ? sentences : null;
  });
  return { topics, problems };
}

/** 요청 본문을 읽는다 (Content-Length가 상한을 넘으면 읽지 않는다) */
async function readRequest(request: Request, cards: readonly RuleCard[]) {
  const declared = Number(request.headers.get('content-length') ?? '0');
  if (declared > MAX_REQUEST_BYTES) return { ok: false, reason: 'too-large' } as const;
  return parseRefineBody(await request.text(), cards);
}

/** 실패 응답과 로그 */
function fail(deps: RefineDeps, startMs: number, reason: RefineFailure, call?: RefineCall) {
  const status = FAILURE_STATUS[reason];
  const usage = call?.usage;
  deps.logger.info({ status, reason, ms: deps.now() - startMs, ...usage }, 'refine');
  return respond({ ok: false, reason }, status);
}

/** POST /api/refine 처리 */
export async function handleRefine(request: Request, deps: RefineDeps): Promise<Response> {
  const startMs = deps.now();
  if (!deps.config.enabled) return fail(deps, startMs, 'disabled');
  if (!deps.limiter.allow(clientKeyOf(request.headers), startMs)) {
    return fail(deps, startMs, 'rate-limited');
  }
  const parsed = await readRequest(request, deps.cards);
  if (!parsed.ok) return fail(deps, startMs, parsed.reason);
  const call = await deps.refine(deps.config.model, parsed.request);
  if (!call.ok) return fail(deps, startMs, call.reason, call);
  const { topics, problems } = checkedTopics(parsed.request, call.output);
  const passed = topics.filter((topic) => topic !== null).length;
  deps.logger.info(
    {
      status: OK_STATUS,
      ms: deps.now() - startMs,
      ...call.usage,
      topics: topics.length,
      passed,
      problems,
    },
    'refine',
  );
  return respond({ ok: true, topics }, OK_STATUS);
}
