/**
 * AI 상담 서버 경로의 처리 (T8.8, ADR-0005, 서버 전용). route.ts는 의존성만 끼운다 (테스트는 가짜를 끼운다).
 * 차례: 켜짐 확인 → 요청 수 제한 → 요청 읽기(크기·형식·맥락) → 질문 수·질문 검사 → Claude → 답 검사.
 * 모델 글은 kind가 answer이고 검사를 통과할 때만 보낸다. 그 밖에는 고정 안내 이름만 보낸다.
 * 로그에는 상태·갈래·까닭·검사 이름·토큰만 남기고 질문·답 글은 남기지 않는다 (NFR-PRIV-04).
 */
import type { RuleCard } from '@yeoksul/knowledge';

import { FEATURES } from '../../../lib/feature-flags';
import { REFINE_FAILURE_STATUS, type RefineFailure } from '../../refine/contract';
import { refineConfigOf, type RefineConfig, type RefineLogger } from '../../refine/server/handler';
import { clientKeyOf, type RateLimiter } from '../../refine/server/rate-limit';
import {
  CHAT_LIMITS,
  type ChatKind,
  type ChatNotice,
  type ChatRequest,
  type ChatResponse,
} from '../contract';
import { questionIssueOf } from '../question';

import { chatAnswerProblems, type ChatProblem } from './check';
import type { ChatCall } from './claude';
import { parseChatBody } from './request';

/** 상담 켜기 환경 변수 (AI 켜기 YEOKSUL_AI_ENABLED와 키도 있어야 켜진다) */
export const CHAT_ENV_ENABLED = 'YEOKSUL_CHAT_ENABLED';

/**
 * 환경 변수에서 설정을 읽는다. 모델은 다듬기와 같다 (T8.1 P3).
 * 상담을 숨겨 둔 동안(FEATURES.chat)에는 환경 변수가 켜져 있어도 꺼진 것으로 본다 (T17.4).
 * 다듬기를 꺼 둔 것(FEATURES.refine)은 따르지 않는다: 상담만 따로 켤 수 있다 (T20.3)
 */
export function chatConfigOf(
  env: Readonly<Record<string, string | undefined>>,
  visible = FEATURES.chat,
): RefineConfig {
  const refine = refineConfigOf(env, true);
  const enabled = visible && refine.enabled && env[CHAT_ENV_ENABLED] === 'true';
  return { enabled, model: refine.model };
}

/** 처리에 끼우는 의존성 */
export interface ChatDeps {
  readonly config: RefineConfig;
  readonly cards: readonly RuleCard[];
  readonly limiter: RateLimiter;
  readonly chat: (model: string, request: ChatRequest) => Promise<ChatCall>;
  readonly logger: RefineLogger;
  readonly now: () => number;
}

/** 모델이 answer가 아닌 갈래를 고르면 보이는 안내 */
const KIND_NOTICES: Readonly<Record<Exclude<ChatKind, 'answer'>, ChatNotice>> = {
  'not-in-context': 'not-in-context',
  'out-of-scope': 'out-of-scope',
  expert: 'expert',
};

/** 성공 HTTP 상태 */
const OK_STATUS = 200;
/** 로그 메시지 */
const LOG_MESSAGE = 'chat';

/** 응답 (저장하지 않게 한다) */
function respond(body: ChatResponse, status: number): Response {
  return Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
}

/** 요청 본문을 읽는다 (Content-Length가 상한을 넘으면 읽지 않는다) */
async function readRequest(request: Request, cards: readonly RuleCard[]) {
  const declared = Number(request.headers.get('content-length') ?? '0');
  if (declared > CHAT_LIMITS.requestBytes) return { ok: false, reason: 'too-large' } as const;
  return parseChatBody(await request.text(), cards);
}

/** 실패 응답과 로그 */
function fail(deps: ChatDeps, startMs: number, reason: RefineFailure, call?: ChatCall) {
  const status = REFINE_FAILURE_STATUS[reason];
  deps.logger.info({ status, reason, ms: deps.now() - startMs, ...call?.usage }, LOG_MESSAGE);
  return respond({ ok: false, reason }, status);
}

/** 안내 응답과 로그 (Claude를 부르지 않았으면 토큰 없음) */
function notice(deps: ChatDeps, startMs: number, name: ChatNotice, extra: object = {}) {
  const fields = { status: OK_STATUS, notice: name, ms: deps.now() - startMs, ...extra };
  deps.logger.info(fields, LOG_MESSAGE);
  return respond({ ok: true, kind: 'notice', notice: name }, OK_STATUS);
}

/** Claude 답을 응답으로: answer는 검사를 통과해야 보내고, 걸리면 검사 이름만 로그에 남긴다 */
function answerOf(deps: ChatDeps, startMs: number, request: ChatRequest, call: ChatCall) {
  if (!call.ok) return fail(deps, startMs, call.reason, call);
  const { kind, sentences } = call.output;
  if (kind !== 'answer') return notice(deps, startMs, KIND_NOTICES[kind], { kind, ...call.usage });
  const problems: ChatProblem[] = chatAnswerProblems(request.context, sentences);
  if (problems.length > 0) {
    return notice(deps, startMs, 'check-failed', { kind, problems, ...call.usage });
  }
  const fields = { status: OK_STATUS, kind, sentences: sentences.length, ...call.usage };
  deps.logger.info({ ...fields, ms: deps.now() - startMs }, LOG_MESSAGE);
  return respond({ ok: true, kind: 'answer', sentences }, OK_STATUS);
}

/** POST /api/chat 처리 */
export async function handleChat(request: Request, deps: ChatDeps): Promise<Response> {
  const startMs = deps.now();
  if (!deps.config.enabled) return fail(deps, startMs, 'disabled');
  if (!deps.limiter.allow(clientKeyOf(request.headers), startMs)) {
    return fail(deps, startMs, 'rate-limited');
  }
  const parsed = await readRequest(request, deps.cards);
  if (!parsed.ok) return fail(deps, startMs, parsed.reason);
  if (parsed.request.history.length >= CHAT_LIMITS.questionsPerConversation) {
    return notice(deps, startMs, 'limit');
  }
  const issue = questionIssueOf(parsed.request.question);
  if (issue !== null) return notice(deps, startMs, issue);
  const call = await deps.chat(deps.config.model, parsed.request);
  return answerOf(deps, startMs, parsed.request, call);
}
