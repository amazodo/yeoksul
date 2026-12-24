/**
 * 테스트용: 고전 명조 테스트셋(T3.2, data/reference/classical-charts)을 읽는다.
 * 엔진 공개 API가 아니며(index에서 내보내지 않음) node:fs를 쓴다.
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import type { ClassicalJudgment } from './classical-baseline';
import type { StructureJudgmentKind } from './structure-match';

/** 고전 명조 데이터셋 폴더 */
const DATASET_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/classical-charts',
);

/** CSV 한 줄: 열 이름 → 값 */
type CsvRow = ReadonlyMap<string, string>;

/** 데이터셋 CSV를 읽는다 (따옴표 없는 단순 CSV, data/reference/README.md 3절) */
function readCsv(name: string): CsvRow[] {
  const [header = '', ...rows] = readFileSync(join(DATASET_DIR, name), 'utf8')
    .trim()
    .split(/\r?\n/);
  const columns = header.split(',');
  return rows.map((row) => {
    const cells = row.split(',');
    return new Map(columns.map((column, index) => [column, cells[index] ?? '']));
  });
}

/** 간지 두 글자 → 간지 */
export function ganjiOf(text: string): Ganji {
  const index = ganjiIndex(text.charAt(0) as Ganji['stem'], text.charAt(1) as Ganji['branch']);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 명조 표 한 줄 → 네 기둥 (시주 빈 칸이면 모름) */
function pillarsOf(row: CsvRow): FourPillars {
  const hour = row.get('hourPillar') ?? '';
  return {
    year: ganjiOf(row.get('yearPillar') ?? ''),
    month: ganjiOf(row.get('monthPillar') ?? ''),
    day: ganjiOf(row.get('dayPillar') ?? ''),
    hour: hour === '' ? null : ganjiOf(hour),
  };
}

/** 고전 명조 테스트셋: 사례 ID → 네 기둥, 그리고 판단 행 */
export interface ClassicalCharts {
  readonly charts: ReadonlyMap<string, FourPillars>;
  readonly judgments: readonly ClassicalJudgment[];
}

/** 고전 명조 테스트셋을 읽는다 */
export function loadClassicalCharts(): ClassicalCharts {
  const charts = new Map(
    readCsv('charts.csv').map((row) => [row.get('caseId') ?? '', pillarsOf(row)]),
  );
  const judgments = readCsv('judgments.csv').map((row) => ({
    caseId: row.get('caseId') ?? '',
    item: (row.get('item') ?? '') as StructureJudgmentKind,
    value: row.get('value') ?? '',
    locator: row.get('locator') ?? '',
    term: row.get('term') ?? '',
  }));
  return { charts, judgments };
}
