import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** 지식 데이터 YAML 폴더 */
const KNOWLEDGE_DATA_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../packages/knowledge/data',
);

/** 한자 블록: 기본(4E00–9FFF), 확장 A(3400–4DBF), 호환(F900–FAFF), 확장 B 이후(20000–) */
const HANJA_PATTERN = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u{20000}-\u{2ffff}]/gu;

/** 지식 데이터(용어집·표·규칙 카드 등)에 나오는 한자 전부 (중복 없이, 코드 순) */
export function knowledgeHanja(): string[] {
  const files = readdirSync(KNOWLEDGE_DATA_DIR, { recursive: true, encoding: 'utf8' }).filter(
    (name) => name.endsWith('.yaml'),
  );
  const found = new Set<string>();
  for (const file of files) {
    for (const match of readFileSync(join(KNOWLEDGE_DATA_DIR, file), 'utf8').matchAll(
      HANJA_PATTERN,
    )) {
      found.add(match[0]);
    }
  }
  return [...found].sort();
}
