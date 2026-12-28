import { SEPARATE_CARD_SETS, separateCardSetOf } from '../schema/card-sets';
import type { KnowledgeBundle } from '../schema/document';
import type { RuleCardDocument } from '../schema/rule-card';
import { SEPARATE_TABLE_SETS } from '../schema/table-rows';

/** JSON 들여쓰기 칸 수 (Prettier tabWidth와 같게) */
const JSON_INDENT = 2;

const NOTICE_LINES = [
  '// 자동 생성 파일 — 직접 수정하지 마세요.',
  '// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate',
];

/** 따로 내보내는 표 ID (generated/judgments.ts 등) */
const SEPARATE_TABLES: ReadonlySet<string> = new Set(SEPARATE_TABLE_SETS.flatMap((set) => set.ids));

/** 생성 모듈의 소스 */
export interface KnowledgeModules {
  /** 표·학파 프로파일 (계산에 쓰는 데이터, generated/knowledge.ts). 따로 내보내는 표는 뺀다 */
  readonly core: string;
  /** 따로 내보내는 표: 생성 파일 이름 → 소스 (판단 표 judgments.ts는 T3.9, 주역 표는 T12.1) */
  readonly tableSets: Readonly<Record<string, string>>;
  /** 용어집 (결과 화면의 용어 풀이에만 쓰는 문장, generated/glossaries.ts) */
  readonly glossaries: string;
  /** 규칙 카드 (해석 문장과 조건, generated/rule-cards.ts, T2.8) */
  readonly ruleCards: string;
  /** 분야마다 따로 나오는 카드: 생성 파일 이름 → 소스 (generated/gunghap-cards.ts 등, T10.3, T11.3) */
  readonly cardSets: Readonly<Record<string, string>>;
  /** 표현 정책 (해석 문장 검사 사전, generated/expression-policy.ts, T5.2) */
  readonly expressionPolicies: string;
}

/** 타입 import 한 줄과 상수 선언 하나로 된 모듈 소스 */
function renderModule(typeName: string, declaration: string, value: unknown): string {
  const header = [...NOTICE_LINES, `import type { ${typeName} } from '../schema';`].join('\n');
  return `${header}\n\nexport const ${declaration} = ${JSON.stringify(value, null, JSON_INDENT)};\n`;
}

/** 카드 문서를 개인 풀이와 분야별 묶음으로 나눠 모듈 소스로 만든다 */
function renderCardModules(documents: readonly RuleCardDocument[]) {
  const render = (name: string, keep: (document: RuleCardDocument) => boolean) =>
    renderModule('RuleCardDocument', `${name}: RuleCardDocument[]`, documents.filter(keep));
  const cardSets = SEPARATE_CARD_SETS.map(({ documentId, file, constant }) => [
    file,
    render(constant, (document) => document.id === documentId),
  ]);
  return {
    ruleCards: render('RULE_CARDS', (document) => separateCardSetOf(document.id) === undefined),
    cardSets: Object.fromEntries(cardSets) as Readonly<Record<string, string>>,
  };
}

/** 따로 내보내는 표를 묶음마다 모듈 소스로 만든다 */
function renderTableSets(tables: KnowledgeBundle['tables']): Readonly<Record<string, string>> {
  const sources = SEPARATE_TABLE_SETS.map(({ file, constant, ids }) => {
    const own: ReadonlySet<string> = new Set(ids);
    const rows = tables.filter((table) => own.has(table.id));
    return [file, renderModule('TableDocument', `${constant}: TableDocument[]`, rows)];
  });
  return Object.fromEntries(sources) as Readonly<Record<string, string>>;
}

/**
 * 지식 묶음을 TypeScript 모듈 소스로 만든다 (같은 입력이면 같은 출력).
 * 용어집(T2.7), 규칙 카드(T2.8), 분야별 카드(T10.3, T11.3), 판단 표(T3.9), 표현 정책(T5.2)을 따로 두어
 * 입력 화면이 설명·해석 문장과 판단 표·검사 사전까지 받지 않게 한다
 */
export function renderKnowledgeModules(bundle: KnowledgeBundle): KnowledgeModules {
  const { glossaries, ruleCards, tables, expressionPolicies, ...rest } = bundle;
  const core = { tables: tables.filter((table) => !SEPARATE_TABLES.has(table.id)), ...rest };
  return {
    core: renderModule('KnowledgeCore', 'KNOWLEDGE_CORE: KnowledgeCore', core),
    tableSets: renderTableSets(tables),
    glossaries: renderModule('GlossaryDocument', 'GLOSSARIES: GlossaryDocument[]', glossaries),
    ...renderCardModules(ruleCards),
    expressionPolicies: renderModule(
      'ExpressionPolicyDocument',
      'EXPRESSION_POLICIES: ExpressionPolicyDocument[]',
      expressionPolicies,
    ),
  };
}
