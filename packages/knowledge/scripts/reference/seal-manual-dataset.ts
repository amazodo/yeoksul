/**
 * 수작업 기준 데이터셋의 메타 갱신 (T2.1, data/reference/README.md 2절).
 *   pnpm reference:seal <데이터셋 ID>   CSV를 손으로 고친 뒤 행 수·SHA-256·상태·수집일을 meta.yaml에 적는다
 * collection.method가 manual인 데이터셋만 받는다. 파일 목록·체크섬이 그대로면 아무것도 바꾸지 않는다.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { parse } from 'yaml';

import { referenceDatasetMetaSchema, type ReferenceFile } from '../../src/schema';
import { REFERENCE_META_FILE } from '../../src/validation';
import { datasetDirectory, listCsvFiles, todayInKorea, updateMeta } from './dataset-writer';

/** 명령줄에서 데이터셋 ID를 받는 위치 */
const DATASET_ARGUMENT_INDEX = 2;

/** 파일 항목을 비교용 문자열로 (경로·표·행 수·SHA-256) */
function fileKey(entry: ReferenceFile): string {
  return [entry.path, entry.table, String(entry.rows), entry.sha256].join('|');
}

/** 메타 파일 목록과 실제 CSV 목록이 같은지 */
function filesUnchanged(
  listed: readonly ReferenceFile[],
  actual: readonly ReferenceFile[],
): boolean {
  return (
    listed.length === actual.length &&
    listed.every((entry, index) => {
      const other = actual[index];
      return other !== undefined && fileKey(entry) === fileKey(other);
    })
  );
}

/** 명령 진입점 */
function main(): void {
  const datasetId = process.argv[DATASET_ARGUMENT_INDEX];
  if (datasetId === undefined) {
    throw new Error('데이터셋 ID를 주세요 (예: pnpm reference:seal textbook-charts)');
  }
  const directory = datasetDirectory(datasetId);
  const meta = referenceDatasetMetaSchema.parse(
    parse(readFileSync(join(directory, REFERENCE_META_FILE), 'utf8')),
  );
  if (meta.collection.method !== 'manual') {
    throw new Error(`수작업(manual) 데이터셋이 아닙니다: ${datasetId} (${meta.collection.method})`);
  }
  const actual = listCsvFiles(directory);
  if (meta.status !== 'planned' && filesUnchanged(meta.files, actual)) {
    process.stdout.write(`${datasetId} · 최신 · 파일 ${String(actual.length)}개\n`);
    return;
  }
  updateMeta(datasetId, { collectedAt: todayInKorea() });
  const rows = actual.map((entry) => `${entry.table} ${String(entry.rows)}행`).join(', ');
  // updateMeta는 YAML을 한 줄 흐름 표기로 다시 쓰므로 저장소 서식(prettier)은 따로 맞춘다
  const metaPath = `data/reference/${datasetId}/${REFERENCE_META_FILE}`;
  process.stdout.write(
    `${datasetId} · 메타 갱신 · ${rows}\n서식 맞추기: pnpm exec prettier --write ${metaPath}\n`,
  );
}

main();
