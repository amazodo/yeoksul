/**
 * 기준 데이터 파일 쓰기와 meta.yaml 갱신 (data/reference/README.md 2·3절).
 * 메타의 상태·수집일·파일 목록(행 수·SHA-256)·범위·메모만 바꾸고, 출처·불일치 목록 등은 그대로 둔다.
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { parseDocument, YAMLSeq } from 'yaml';

import { REFERENCE_META_FILE } from '../../src/validation';
import { REPO_ROOT } from '../cli-common';

/** 기준 데이터 폴더 */
const REFERENCE_DIR = join(REPO_ROOT, 'data', 'reference');

/** CSV 값에 쓸 수 없는 문자 (data/reference/README.md 3절) */
const FORBIDDEN_CSV_CHARACTERS = /[,"\n\r]/;

/** 데이터셋 폴더 경로 */
export function datasetDirectory(datasetId: string): string {
  return join(REFERENCE_DIR, datasetId);
}

/** 오늘 날짜 (한국 기준 YYYY-MM-DD) */
export function todayInKorea(): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());
}

/** CSV를 쓴다 (UTF-8, LF, 헤더 1줄). 값에 쉼표·따옴표·줄바꿈이 있으면 예외 */
export function writeCsv(
  path: string,
  header: readonly string[],
  rows: readonly (readonly string[])[],
): void {
  const lines = [header, ...rows].map((cells) => {
    const bad = cells.find((cell) => FORBIDDEN_CSV_CHARACTERS.test(cell));
    if (bad !== undefined) throw new Error(`CSV 값에 쓸 수 없는 문자가 있습니다: '${bad}'`);
    return cells.join(',');
  });
  writeFileSync(path, `${lines.join('\n')}\n`, 'utf8');
}

/** 메타의 파일 항목 */
interface FileEntry {
  path: string;
  table: string;
  rows: number;
  sha256: string;
}

/** 폴더의 CSV 파일들을 메타 파일 항목으로 만든다 (표 이름 = 파일 이름의 첫 조각) */
export function listCsvFiles(directory: string): FileEntry[] {
  return readdirSync(directory)
    .filter((name) => name.endsWith('.csv'))
    .sort()
    .map((name) => {
      const content = readFileSync(join(directory, name));
      const lineCount = content
        .toString('utf8')
        .split('\n')
        .filter((line) => line !== '').length;
      const sha256 = createHash('sha256').update(content).digest('hex');
      return { path: name, table: name.split('.')[0] ?? name, rows: lineCount - 1, sha256 };
    });
}

/** 메타 갱신 내용 */
export interface MetaUpdate {
  collectedAt: string;
  coverage?: string;
  note?: string;
}

/** meta.yaml을 수집 완료 상태로 갱신한다 (파일 항목은 한 줄 표기) */
export function updateMeta(datasetId: string, update: MetaUpdate): void {
  const directory = datasetDirectory(datasetId);
  const metaPath = join(directory, REFERENCE_META_FILE);
  const document = parseDocument(readFileSync(metaPath, 'utf8'));
  document.set('status', 'collected');
  document.setIn(['collection', 'collectedAt'], update.collectedAt);
  if (update.coverage !== undefined) document.set('coverage', update.coverage);
  if (update.note !== undefined) document.set('note', update.note);
  const files = new YAMLSeq();
  for (const entry of listCsvFiles(directory)) {
    files.items.push(document.createNode(entry, { flow: true }));
  }
  document.set('files', files);
  writeFileSync(metaPath, document.toString({ lineWidth: 0 }), 'utf8');
}
