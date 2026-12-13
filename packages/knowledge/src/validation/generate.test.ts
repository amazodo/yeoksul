import { describe, expect, it } from 'vitest';

import { buildBundle } from './bundle';
import { renderKnowledgeModule } from './generate';
import { formatPath, joinPath } from './issues';
import { validateKnowledge } from './validate';

/** 용어집 문서 하나를 만든다 */
function glossary(id: string): string {
  return `kind: glossary
id: ${id}
title: ${id}
entries:
  - { id: ${id}-term, term: 용어, easy: 쉬움, expert: 전문, sources: [SJ-P18] }
`;
}

describe('renderKnowledgeModule', () => {
  it('빈 묶음도 타입이 붙은 모듈로 만든다', () => {
    const source = renderKnowledgeModule(buildBundle([]));
    expect(source).toContain('// 자동 생성 파일');
    expect(source).toContain("import type { KnowledgeBundle } from '../schema';");
    expect(source).toContain('export const KNOWLEDGE: KnowledgeBundle = {');
    expect(source.endsWith('};\n')).toBe(true);
  });

  it('파일 순서와 관계없이 같은 결과를 만든다 (결정론)', () => {
    const options = { knownSourceIds: new Set(['SJ-P18']) };
    const forward = validateKnowledge(
      [
        { path: 'a.yaml', text: glossary('alpha') },
        { path: 'b.yaml', text: glossary('beta') },
      ],
      options,
    );
    const backward = validateKnowledge(
      [
        { path: 'b.yaml', text: glossary('beta') },
        { path: 'a.yaml', text: glossary('alpha') },
      ],
      options,
    );
    expect(forward.issues).toEqual([]);
    expect(renderKnowledgeModule(forward.bundle)).toBe(renderKnowledgeModule(backward.bundle));
    expect(forward.bundle.glossaries.map((document) => document.id)).toEqual(['alpha', 'beta']);
  });
});

describe('경로 표기', () => {
  it("경로 조각을 'a[0].b' 형태로 만든다", () => {
    expect(formatPath(['entries', 2, 'sources', 0])).toBe('entries[2].sources[0]');
    expect(joinPath('', 'sources')).toBe('sources');
    expect(joinPath('rows[1]', 'sources')).toBe('rows[1].sources');
    expect(joinPath('rows[1].sources', '[0]')).toBe('rows[1].sources[0]');
  });
});
