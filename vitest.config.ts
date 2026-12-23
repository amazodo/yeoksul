import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

// 워크스페이스 패키지와 웹 앱의 단위 테스트를 한 번에 실행한다 (웹 화면 검사는 Playwright: pnpm web:e2e)
export default defineConfig({
  resolve: {
    // 웹 앱의 '@/…' 경로 별칭 (apps/web/tsconfig.json paths와 같게, 스토어 테스트용)
    alias: [
      { find: /^@\//, replacement: fileURLToPath(new URL('./apps/web/src/', import.meta.url)) },
    ],
  },
  test: {
    include: ['packages/*/src/**/*.test.ts', 'apps/web/src/**/*.test.ts'],
  },
});
