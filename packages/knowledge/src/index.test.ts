import { describe, expect, it } from 'vitest';

import { GLOSSARIES } from './glossary';
import { getTableRows } from './index';
import { KNOWLEDGE } from './knowledge';

// 생성 파일 두 개(표·프로파일, 용어집)를 진입점에서 불러올 수 있는지 확인한다
describe('knowledge 패키지 진입점', () => {
  it('전체 묶음은 용어집과 표·프로파일을 합친 것이다', () => {
    expect(Object.keys(KNOWLEDGE).sort()).toEqual([
      'glossaries',
      'ruleCards',
      'schoolProfiles',
      'tables',
    ]);
    expect(KNOWLEDGE.glossaries).toBe(GLOSSARIES);
  });

  it('기본 진입점은 용어집 없이 표를 조회한다', () => {
    expect(getTableRows('heavenly-stems')).toHaveLength(10);
  });
});
