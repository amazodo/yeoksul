/**
 * e2e 공통 test (T8.6): AI 다듬기를 켠 배포 주소(e2e:remote)나 키가 있는 로컬 서버에서도 실제 Claude를 부르지 않게,
 * 브라우저의 다듬기 요청을 기본으로 '꺼짐' 응답으로 막는다.
 * 테스트가 page.route로 따로 걸면 그쪽이 먼저다 (Playwright는 페이지 경로를 컨텍스트 경로보다 먼저 본다).
 * request.post처럼 브라우저를 거치지 않는 요청은 막지 않는다 (빈 본문이라 서버가 Claude 전에 거절한다).
 */
import { test as base } from '@playwright/test';

import { REFINE_FAILURE_STATUS, REFINE_PATH } from '../src/features/refine/contract';

/** 기본 다듬기 응답: 꺼짐 (화면은 규칙 원문을 보인다, FR-INT-05) */
const DISABLED_REFINE = { ok: false, reason: 'disabled' } as const;

export const test = base.extend<{ blockRefine: undefined }>({
  blockRefine: [
    async ({ context }, use) => {
      await context.route(`**${REFINE_PATH}`, (route) =>
        route.fulfill({ status: REFINE_FAILURE_STATUS.disabled, json: DISABLED_REFINE }),
      );
      await use(undefined);
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';
