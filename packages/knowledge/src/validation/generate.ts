import type { KnowledgeBundle } from '../schema/document';

/** JSON 들여쓰기 칸 수 (Prettier tabWidth와 같게) */
const JSON_INDENT = 2;

const HEADER_LINES = [
  '// 자동 생성 파일 — 직접 수정하지 마세요.',
  '// 원본: packages/knowledge/data/**/*.yaml · 다시 생성: pnpm knowledge:generate',
  "import type { KnowledgeBundle } from '../schema';",
];

/** 지식 묶음을 TypeScript 모듈 소스 문자열로 만든다 (같은 입력이면 같은 출력) */
export function renderKnowledgeModule(bundle: KnowledgeBundle): string {
  const body = JSON.stringify(bundle, null, JSON_INDENT);
  return `${HEADER_LINES.join('\n')}\n\nexport const KNOWLEDGE: KnowledgeBundle = ${body};\n`;
}
