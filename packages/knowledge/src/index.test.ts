import { describe, expect, it } from 'vitest';

import { KNOWLEDGE_PACKAGE_NAME } from './index';

// 스모크 테스트: 패키지 진입점과 테스트 실행 환경이 동작하는지 확인한다
describe('knowledge 패키지', () => {
  it('공개 진입점을 불러올 수 있다', () => {
    expect(KNOWLEDGE_PACKAGE_NAME).toBe('@yeoksul/knowledge');
  });
});
