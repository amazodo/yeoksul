/**
 * 지식 데이터 검증·생성 명령.
 *   pnpm knowledge:check     검증 + 생성 파일이 최신인지 확인 (실패 시 종료 코드 1)
 *   pnpm knowledge:generate  검증을 통과하면 src/generated/knowledge.ts(표·프로파일)·judgments.ts(판단 표)·glossaries.ts(용어집)·rule-cards.ts(규칙 카드)·gunghap-cards.ts(궁합 카드)·expression-policy.ts(표현 정책)를 다시 만든다
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  extractSourceIds,
  renderKnowledgeModules,
  type KnowledgeModules,
  validateKnowledge,
  type SourceFile,
  type ValidationIssue,
} from '../src/validation';
import { PACKAGE_DIR, readResourceTexts, reportIssues, toDisplayPath } from './cli-common';

const DATA_DIR = join(PACKAGE_DIR, 'data');
const GENERATED_DIR = join(PACKAGE_DIR, 'src', 'generated');
const WRITE_FLAG = '--write';
const YAML_EXTENSIONS = ['.yaml', '.yml'];

/** data/ 아래 YAML 파일을 경로 순으로 읽는다 */
function readDataFiles(): SourceFile[] {
  if (!existsSync(DATA_DIR)) return [];
  return readdirSync(DATA_DIR, { recursive: true, encoding: 'utf8' })
    .filter((name) => YAML_EXTENSIONS.some((extension) => name.endsWith(extension)))
    .sort()
    .map((name) => join(DATA_DIR, name))
    .map((path) => ({ path: toDisplayPath(path), text: readFileSync(path, 'utf8') }));
}

/** 생성 파일 경로와 내용 */
type GeneratedFile = readonly [path: string, source: string];

/** 생성 파일이 최신이 아니면 오류 한 건을 돌려준다 (줄바꿈 차이는 무시) */
function checkGeneratedFresh([path, rendered]: GeneratedFile): ValidationIssue[] {
  const current = existsSync(path) ? readFileSync(path, 'utf8') : '';
  if (current.replace(/\r\n/g, '\n') === rendered) return [];
  const message = '생성 파일이 최신이 아닙니다. pnpm knowledge:generate를 실행하세요';
  return [{ file: toDisplayPath(path), path: '', code: 'STALE_GENERATED', message }];
}

/** 생성 파일 목록 (경로와 내용) */
function generatedFilesOf(modules: KnowledgeModules): GeneratedFile[] {
  return [
    [join(GENERATED_DIR, 'knowledge.ts'), modules.core],
    [join(GENERATED_DIR, 'judgments.ts'), modules.judgments],
    [join(GENERATED_DIR, 'glossaries.ts'), modules.glossaries],
    [join(GENERATED_DIR, 'rule-cards.ts'), modules.ruleCards],
    ...Object.entries(modules.cardSets).map(([file, source]): GeneratedFile => [
      join(GENERATED_DIR, file),
      source,
    ]),
    [join(GENERATED_DIR, 'expression-policy.ts'), modules.expressionPolicies],
  ];
}

/** 명령 진입점 */
function main(): void {
  const shouldWrite = process.argv.includes(WRITE_FLAG);
  const files = readDataFiles();
  const knownSourceIds = extractSourceIds(readResourceTexts());
  const { bundle, issues } = validateKnowledge(files, {
    knownSourceIds,
    requireExpressionPolicy: true,
  });
  const modules = renderKnowledgeModules(bundle);
  const generated = generatedFilesOf(modules);
  if (issues.length === 0 && shouldWrite) {
    for (const [path, source] of generated) {
      writeFileSync(path, source, 'utf8');
      process.stdout.write(`생성: ${toDisplayPath(path)}\n`);
    }
  }
  if (!shouldWrite) issues.push(...generated.flatMap(checkGeneratedFresh));
  const summary = `지식 데이터 ${String(files.length)}개 파일 · 자료 ID ${String(knownSourceIds.size)}개 · 오류 ${String(issues.length)}건`;
  reportIssues(issues, summary);
  process.exitCode = issues.length > 0 ? 1 : 0;
}

main();
