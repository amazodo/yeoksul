import { describe, expect, it } from 'vitest';

import { KNOWLEDGE } from './index';

// 생성된 지식 묶음을 진입점에서 불러올 수 있는지 확인한다
describe('knowledge 패키지 진입점', () => {
  it('생성된 지식 묶음을 내보낸다', () => {
    expect(Object.keys(KNOWLEDGE).sort()).toEqual([
      'glossaries',
      'ruleCards',
      'schoolProfiles',
      'tables',
    ]);
  });
});
