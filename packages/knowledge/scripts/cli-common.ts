/**
 * 지식 데이터·기준 데이터 검사 명령이 함께 쓰는 경로와 출력 도구.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { ValidationIssue } from '../src/validation';

/** packages/knowledge 폴더 */
export const PACKAGE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** 저장소 루트 */
export const REPO_ROOT = resolve(PACKAGE_DIR, '../..');

/** 자료 출처 목록 폴더 (resource/) */
const RESOURCE_DIR = join(REPO_ROOT, 'resource');

/** 저장소 루트 기준 슬래시 경로 (출력용) */
export function toDisplayPath(absolutePath: string): string {
  return relative(REPO_ROOT, absolutePath).split(sep).join('/');
}

/** resource/*.md 내용을 읽는다 (자료 ID 목록의 원본) */
export function readResourceTexts(): string[] {
  return readdirSync(RESOURCE_DIR)
    .filter((name) => name.endsWith('.md'))
    .map((name) => readFileSync(join(RESOURCE_DIR, name), 'utf8'));
}

/** 검증 결과와 요약 한 줄을 출력한다 (오류가 있으면 표준 오류로) */
export function reportIssues(issues: readonly ValidationIssue[], summary: string): void {
  const lines = issues.map((issue) => {
    const location = issue.path === '' ? issue.file : `${issue.file} ${issue.path}`;
    return `  ✖ ${location}  [${issue.code}] ${issue.message}`;
  });
  const stream = issues.length > 0 ? process.stderr : process.stdout;
  stream.write([...lines, summary, ''].join('\n'));
}
