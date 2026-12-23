import type { KnowledgeBundle } from '../schema/document';

/** JSON 들여쓰기 칸 수 (Prettier tabWidth와 같게) */
const JSON_INDENT = 2;

const NOTICE_LINES = [
  '// 자동 생성 파일 — 직접 수정하지 마세요.',
  '// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate',
];

/** 생성 모듈 세 개의 소스 */
export interface KnowledgeModules {
  /** 표·학파 프로파일 (계산에 쓰는 데이터, generated/knowledge.ts) */
  readonly core: string;
  /** 용어집 (결과 화면의 용어 풀이에만 쓰는 문장, generated/glossaries.ts) */
  readonly glossaries: string;
  /** 규칙 카드 (해석 문장과 조건, generated/rule-cards.ts, T2.8) */
  readonly ruleCards: string;
}

/** 타입 import 한 줄과 상수 선언 하나로 된 모듈 소스 */
function renderModule(typeName: string, declaration: string, value: unknown): string {
  const header = [...NOTICE_LINES, `import type { ${typeName} } from '../schema';`].join('\n');
  return `${header}\n\nexport const ${declaration} = ${JSON.stringify(value, null, JSON_INDENT)};\n`;
}

/**
 * 지식 묶음을 TypeScript 모듈 소스 세 개로 만든다 (같은 입력이면 같은 출력).
 * 용어집(T2.7)과 규칙 카드(T2.8)를 따로 두어 입력 화면이 설명·해석 문장까지 받지 않게 한다
 */
export function renderKnowledgeModules(bundle: KnowledgeBundle): KnowledgeModules {
  const { glossaries, ruleCards, ...core } = bundle;
  return {
    core: renderModule('KnowledgeCore', 'KNOWLEDGE_CORE: KnowledgeCore', core),
    glossaries: renderModule('GlossaryDocument', 'GLOSSARIES: GlossaryDocument[]', glossaries),
    ruleCards: renderModule('RuleCardDocument', 'RULE_CARDS: RuleCardDocument[]', ruleCards),
  };
}
