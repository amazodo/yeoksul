import { defineConfig, devices } from '@playwright/test';

import base from './playwright.config';

/**
 * 데스크톱 브라우저 확인 (T6.7, NFR-WEB-07): 기본 e2e(Chrome)를 Edge와 WebKit(Safari 엔진)에서도 돌린다.
 * Edge는 PC에 설치된 것을 쓰고(msedge 채널), Safari는 Windows에 없어 Playwright WebKit으로 대신한다.
 * 실행: pnpm web:e2e:browsers
 */
export default defineConfig({
  ...base,
  projects: [
    { name: 'desktop-edge', use: { ...devices['Desktop Edge'], channel: 'msedge' } },
    { name: 'desktop-webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
