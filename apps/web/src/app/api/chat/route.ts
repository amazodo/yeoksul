/**
 * AI 상담 서버 경로 (T8.8, ADR-0005, FR-CHAT-01~05). 처리 내용은 features/chat/server/handler.ts.
 * 키는 서버 환경 변수 ANTHROPIC_API_KEY에만 있고 브라우저로 가지 않는다 (NFR-PRIV-05).
 * YEOKSUL_AI_ENABLED와 YEOKSUL_CHAT_ENABLED가 둘 다 'true'여야 켜진다.
 * 지금은 lib/feature-flags.ts에서 숨겨 두어 늘 '꺼짐'으로 답한다 (T17.4).
 */
import Anthropic from '@anthropic-ai/sdk';
import { listRuleCards } from '@yeoksul/knowledge/rules';

import { chatWithClaude } from '@/features/chat/server/claude';
import { chatConfigOf, handleChat } from '@/features/chat/server/handler';
import { createRateLimiter } from '@/features/refine/server/rate-limit';
import { serverLogger } from '@/lib/server-logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
/** 함수 최대 실행 시간 (초): Claude 기한(CHAT_TIMEOUT_MS 40초)보다 길게 */
export const maxDuration = 60;

/** 인스턴스별 요청 수 제한 (다듬기와 따로): 1분 창에 요청자당 5회(한 대화), 전체 50회 */
const limiter = createRateLimiter({ windowMs: 60_000, perClient: 5, total: 50 });

let client: Anthropic | null = null;

/**
 * SDK 클라이언트 (켜졌을 때 처음 부를 때 만든다). 키를 직접 넘겨 다른 자격 증명(CLI 로그인 등)으로
 * 넘어가지 않게 한다: 월 한도는 이 키의 작업 공간에 걸려 있다
 */
function messages() {
  client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY ?? null });
  return client.beta.messages;
}

/** POST /api/chat */
export async function POST(request: Request): Promise<Response> {
  return handleChat(request, {
    config: chatConfigOf(process.env),
    cards: listRuleCards(),
    limiter,
    chat: (model, body) => chatWithClaude(messages(), model, body),
    logger: serverLogger,
    now: Date.now,
  });
}
