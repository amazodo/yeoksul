/**
 * e2e 공통 test (T8.6): AI를 켠 배포 주소(e2e:remote)나 키가 있는 로컬 서버에서도 실제 Claude를 부르지 않게,
 * 브라우저의 다듬기·상담 요청(T8.8)을 기본으로 '꺼짐' 응답으로 막는다.
 * 테스트가 page.route로 따로 걸면 그쪽이 먼저다 (Playwright는 페이지 경로를 컨텍스트 경로보다 먼저 본다).
 * 다듬기를 꺼 둔 동안에는 어느 화면도 그 요청을 보내지 않아야 한다: 보내면 시험이 실패한다 (T20.3).
 * request.post처럼 브라우저를 거치지 않는 요청은 막지 않는다 (빈 본문이라 서버가 Claude 전에 거절한다).
 */
import { expect, test as base } from '@playwright/test';

import { CHAT_PATH } from '../src/features/chat/contract';
import { REFINE_FAILURE_STATUS, REFINE_PATH } from '../src/features/refine/contract';
import { FEATURES } from '../src/lib/feature-flags';

/** 기본 AI 응답: 꺼짐 (다듬기는 규칙 원문, 상담은 쓸 수 없다는 안내, FR-INT-05) */
const DISABLED = { ok: false, reason: 'disabled' } as const;

/**
 * 결과 화면에 AI 상담 칸이 있는지: 화면에서 숨겨 두면(FEATURES.chat, T17.4) 어디서나 없다. 보일 때는
 * 로컬 e2e 서버는 켜고(playwright.config.ts), 배포 주소는 켰을 때만 E2E_CHAT=true로 알린다
 */
export const CHAT_ON =
  FEATURES.chat && (process.env.E2E_BASE_URL === undefined || process.env.E2E_CHAT === 'true');

/** AI 다듬기를 켰는지 (FEATURES.refine, T20.3). 껐을 때는 풀이가 규칙 원문이고 요청이 없다 */
export const REFINE_ON = FEATURES.refine;

export const test = base.extend<{ blockAi: undefined }>({
  blockAi: [
    async ({ context }, use) => {
      const refineCalls: string[] = [];
      context.on('request', (request) => {
        if (request.url().endsWith(REFINE_PATH)) refineCalls.push(request.url());
      });
      for (const path of [REFINE_PATH, CHAT_PATH]) {
        await context.route(`**${path}`, (route) =>
          route.fulfill({ status: REFINE_FAILURE_STATUS.disabled, json: DISABLED }),
        );
      }
      await use(undefined);
      // 창이 닫히면 막아 둔 요청이 풀려 서버까지 간다 (WebKit에서 봄). 닫기 전에 망을 끊는다
      await context.setOffline(true);
      if (!REFINE_ON) expect(refineCalls).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';
