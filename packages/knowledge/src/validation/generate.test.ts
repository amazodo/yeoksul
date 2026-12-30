import { describe, expect, it } from 'vitest';

import { buildBundle } from './bundle';
import { renderKnowledgeModules } from './generate';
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

describe('renderKnowledgeModules', () => {
  it('빈 묶음도 타입이 붙은 모듈(표·프로파일, 판단 표, 용어집, 규칙 카드, 분야별 카드, 표현 정책)로 만든다', () => {
    const modules = renderKnowledgeModules(buildBundle([]));
    const { core, tableSets, glossaries, ruleCards, cardSets, expressionPolicies } = modules;
    expect(core).toContain('// 자동 생성 파일');
    expect(core).toContain("import type { KnowledgeCore } from '../schema';");
    expect(core).toContain('export const KNOWLEDGE_CORE: KnowledgeCore = {');
    expect(core).not.toContain('glossaries');
    expect(core).not.toContain('ruleCards');
    expect(core).not.toContain('expressionPolicies');
    expect(core.endsWith('};\n')).toBe(true);
    expect(Object.keys(tableSets)).toEqual([
      'judgments.ts',
      'iching-tables.ts',
      'daypick-tables.ts',
      'ziwei-tables.ts',
      'house-tables.ts',
      'qimen-tables.ts',
      'naming-tables.ts',
      'luck-tables.ts',
      'topic-tables.ts',
      'gunghap-tables.ts',
    ]);
    expect(tableSets['judgments.ts']).toContain(
      'export const KNOWLEDGE_JUDGMENTS: TableDocument[] = [];',
    );
    expect(glossaries).toContain("import type { GlossaryDocument } from '../schema';");
    expect(glossaries).toContain('export const GLOSSARIES: GlossaryDocument[] = [];');
    expect(ruleCards).toContain("import type { RuleCardDocument } from '../schema';");
    expect(ruleCards).toContain('export const RULE_CARDS: RuleCardDocument[] = [];');
    expect(Object.keys(cardSets)).toEqual([
      'gunghap-cards.ts',
      'naming-cards.ts',
      'iching-cards.ts',
      'daypick-cards.ts',
      'ziwei-cards.ts',
      'house-cards.ts',
    ]);
    expect(cardSets['gunghap-cards.ts']).toContain(
      'export const GUNGHAP_CARDS: RuleCardDocument[] = [];',
    );
    expect(expressionPolicies).toContain(
      'export const EXPRESSION_POLICIES: ExpressionPolicyDocument[] = [];',
    );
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
    expect(renderKnowledgeModules(forward.bundle)).toEqual(renderKnowledgeModules(backward.bundle));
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
