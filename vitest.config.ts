import { defineConfig } from 'vitest/config';

// 워크스페이스 패키지의 단위 테스트를 한 번에 실행한다
export default defineConfig({
  test: {
    include: ['packages/*/src/**/*.test.ts'],
  },
});
