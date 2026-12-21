import { defineConfig } from 'vitest/config';

// 워크스페이스 패키지와 웹 앱의 단위 테스트를 한 번에 실행한다 (웹 화면 검사는 Playwright: pnpm web:e2e)
export default defineConfig({
  test: {
    include: ['packages/*/src/**/*.test.ts', 'apps/web/src/**/*.test.ts'],
  },
});
