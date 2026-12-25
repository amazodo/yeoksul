/**
 * AI 문장 다듬기 서버 경로 (T5.7, FR-INT-04·05). 처리 내용은 features/refine/server/handler.ts.
 * 키는 서버 환경 변수 ANTHROPIC_API_KEY에만 있고 브라우저로 가지 않는다 (NFR-PRIV-05).
 */
import Anthropic from '@anthropic-ai/sdk';
import { listRuleCards } from '@yeoksul/knowledge/rules';

import { refineWithClaude } from '@/features/refine/server/claude';
import { handleRefine, refineConfigOf } from '@/features/refine/server/handler';
import { createRateLimiter } from '@/features/refine/server/rate-limit';
import { serverLogger } from '@/lib/server-logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
/** 함수 최대 실행 시간 (초): Claude 기다림(REFINE_TIMEOUT_MS 25초) × 첫 시도와 다시 시도 한 번보다 길게 */
export const maxDuration = 60;

/** 요청 수 제한: 1분 창에 요청자당 6회, 전체 60회 */
const limiter = createRateLimiter({ windowMs: 60_000, perClient: 6, total: 60 });

let client: Anthropic | null = null;

/**
 * SDK 클라이언트 (켜졌을 때 처음 부를 때 만든다). 키를 직접 넘겨 다른 자격 증명(CLI 로그인 등)으로
 * 넘어가지 않게 한다: 월 한도는 이 키의 작업 공간에 걸려 있다
 */
function messages() {
  client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY ?? null });
  return client.beta.messages;
}

/** POST /api/refine */
export async function POST(request: Request): Promise<Response> {
  return handleRefine(request, {
    config: refineConfigOf(process.env),
    cards: listRuleCards(),
    limiter,
    refine: (model, body) => refineWithClaude(messages(), model, body),
    logger: serverLogger,
    now: Date.now,
  });
}
