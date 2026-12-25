import { defineConfig, devices } from '@playwright/test';

/** 테스트용 서버 포트 (개발 서버 3000과 겹치지 않게) */
const PORT = 3100;

/** 빌드와 서버 시작을 기다리는 시간 (밀리초) */
const SERVER_TIMEOUT_MS = 240_000;

/**
 * 레이아웃·글꼴 확인 (T1.11): 프로덕션 빌드를 띄워 360px·태블릿·데스크톱에서 검사한다.
 * 실행: pnpm --filter @yeoksul/web e2e (Chromium 필요: pnpm exec playwright install chromium)
 */
export default defineConfig({
  testDir: './e2e',
  // 기기 에뮬레이션은 따로 돈다 (playwright.devices.config.ts)
  testIgnore: 'devices.spec.ts',
  reporter: [['list']],
  use: { baseURL: `http://localhost:${String(PORT)}`, ...devices['Desktop Chrome'] },
  webServer: {
    command: `pnpm build && pnpm start -p ${String(PORT)}`,
    url: `http://localhost:${String(PORT)}`,
    timeout: SERVER_TIMEOUT_MS,
    reuseExistingServer: false,
    // .env.local에 키가 있어도 e2e는 Claude를 부르지 않는다 (AI 응답은 page.route로 흉내 낸다, T5.7)
    env: { YEOKSUL_AI_ENABLED: 'false' },
  },
});
