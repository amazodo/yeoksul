/**
 * 지식 데이터 검증·생성 명령.
 *   pnpm knowledge:check     검증 + 생성 파일이 최신인지 확인 (실패 시 종료 코드 1)
 *   pnpm knowledge:generate  검증을 통과하면 src/generated/knowledge.ts를 다시 만든다
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  extractSourceIds,
  renderKnowledgeModule,
  validateKnowledge,
  type SourceFile,
  type ValidationIssue,
} from '../src/validation';

const PACKAGE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = resolve(PACKAGE_DIR, '../..');
const DATA_DIR = join(PACKAGE_DIR, 'data');
const RESOURCE_DIR = join(REPO_ROOT, 'resource');
const GENERATED_FILE = join(PACKAGE_DIR, 'src', 'generated', 'knowledge.ts');
const WRITE_FLAG = '--write';
const YAML_EXTENSIONS = ['.yaml', '.yml'];

/** 저장소 루트 기준 슬래시 경로 (출력용) */
function toDisplayPath(absolutePath: string): string {
  return relative(REPO_ROOT, absolutePath).split(sep).join('/');
}

/** data/ 아래 YAML 파일을 경로 순으로 읽는다 */
function readDataFiles(): SourceFile[] {
  if (!existsSync(DATA_DIR)) return [];
  return readdirSync(DATA_DIR, { recursive: true, encoding: 'utf8' })
    .filter((name) => YAML_EXTENSIONS.some((extension) => name.endsWith(extension)))
    .sort()
    .map((name) => join(DATA_DIR, name))
    .map((path) => ({ path: toDisplayPath(path), text: readFileSync(path, 'utf8') }));
}

/** resource/*.md 내용을 읽는다 */
function readResourceTexts(): string[] {
  return readdirSync(RESOURCE_DIR)
    .filter((name) => name.endsWith('.md'))
    .map((name) => readFileSync(join(RESOURCE_DIR, name), 'utf8'));
}

/** 생성 파일이 최신이 아니면 오류 한 건을 돌려준다 (줄바꿈 차이는 무시) */
function checkGeneratedFresh(rendered: string): ValidationIssue[] {
  const current = existsSync(GENERATED_FILE) ? readFileSync(GENERATED_FILE, 'utf8') : '';
  if (current.replace(/\r\n/g, '\n') === rendered) return [];
  const message = '생성 파일이 최신이 아닙니다. pnpm knowledge:generate를 실행하세요';
  return [{ file: toDisplayPath(GENERATED_FILE), path: '', code: 'STALE_GENERATED', message }];
}

/** 검증 결과를 사람이 읽을 수 있게 출력한다 */
function report(
  fileCount: number,
  sourceIdCount: number,
  issues: readonly ValidationIssue[],
): void {
  const lines = issues.map((issue) => {
    const location = issue.path === '' ? issue.file : `${issue.file} ${issue.path}`;
    return `  ✖ ${location}  [${issue.code}] ${issue.message}`;
  });
  const summary = `지식 데이터 ${String(fileCount)}개 파일 · 자료 ID ${String(sourceIdCount)}개 · 오류 ${String(issues.length)}건`;
  const stream = issues.length > 0 ? process.stderr : process.stdout;
  stream.write([...lines, summary, ''].join('\n'));
}

/** 명령 진입점 */
function main(): void {
  const shouldWrite = process.argv.includes(WRITE_FLAG);
  const files = readDataFiles();
  const knownSourceIds = extractSourceIds(readResourceTexts());
  const { bundle, issues } = validateKnowledge(files, { knownSourceIds });
  const rendered = renderKnowledgeModule(bundle);
  if (issues.length === 0 && shouldWrite) {
    writeFileSync(GENERATED_FILE, rendered, 'utf8');
    process.stdout.write(`생성: ${toDisplayPath(GENERATED_FILE)}\n`);
  }
  if (!shouldWrite) issues.push(...checkGeneratedFresh(rendered));
  report(files.length, knownSourceIds.size, issues);
  process.exitCode = issues.length > 0 ? 1 : 0;
}

main();
