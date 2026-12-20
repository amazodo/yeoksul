/**
 * 기준 데이터(골든 테스트용) 검사 명령.
 *   pnpm reference:check   data/reference/<데이터셋>/meta.yaml과 데이터 파일을 검사한다 (실패 시 종료 코드 1)
 * 메타 형식·출처 ID·상태별 규칙·파일 목록·SHA-256·행 수·CSV 형식을 본다 (data/reference/README.md).
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  extractSourceIds,
  REFERENCE_META_FILE,
  validateReferenceDatasets,
  type ReferenceDatasetInput,
  type ReferenceFileInput,
} from '../src/validation';
import { readResourceTexts, REPO_ROOT, reportIssues, toDisplayPath } from './cli-common';

const REFERENCE_DIR = join(REPO_ROOT, 'data', 'reference');
const CSV_EXTENSION = '.csv';

/** 파일 내용의 SHA-256 (16진수 소문자) */
function sha256Of(content: Buffer): string {
  return createHash('sha256').update(content).digest('hex');
}

/** 데이터셋 폴더의 CSV 파일을 읽는다 (줄바꿈은 그대로, 체크섬은 바이트 기준) */
function readCsvFiles(directory: string): ReferenceFileInput[] {
  return readdirSync(directory)
    .filter((name) => name.endsWith(CSV_EXTENSION))
    .sort()
    .map((name) => {
      const content = readFileSync(join(directory, name));
      return { path: name, text: content.toString('utf8'), sha256: sha256Of(content) };
    });
}

/** data/reference/ 아래 데이터셋 폴더를 모두 읽는다 */
function readDatasets(): ReferenceDatasetInput[] {
  if (!existsSync(REFERENCE_DIR)) return [];
  return readdirSync(REFERENCE_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
    .map((name) => {
      const directory = join(REFERENCE_DIR, name);
      const metaPath = join(directory, REFERENCE_META_FILE);
      return {
        directory: name,
        displayPath: toDisplayPath(directory),
        metaText: existsSync(metaPath) ? readFileSync(metaPath, 'utf8') : undefined,
        files: readCsvFiles(directory),
      };
    });
}

/** 명령 진입점 */
function main(): void {
  const datasets = readDatasets();
  const knownSourceIds = extractSourceIds(readResourceTexts());
  const issues = validateReferenceDatasets(datasets, {
    knownSourceIds,
    scriptExists: (path) => existsSync(join(REPO_ROOT, path)),
  });
  const fileCount = datasets.reduce((total, dataset) => total + dataset.files.length, 0);
  const summary = `기준 데이터셋 ${String(datasets.length)}개 · 데이터 파일 ${String(fileCount)}개 · 오류 ${String(issues.length)}건`;
  reportIssues(issues, summary);
  process.exitCode = issues.length > 0 ? 1 : 0;
}

main();
