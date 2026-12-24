/**
 * 예제 명조 데이터셋(charts·judgments 표)의 내용 검사 (T2.1, data/reference/README.md 4.4).
 * 사례 ID 중복, 자료 ID 목록, 월간·시간 둔법(오호둔·오서둔), 판단 항목·값 어휘, 시주 유무를 본다.
 * 칸 형식(간지·자료 ID 형식 등)은 reference.ts의 CSV 검사가 맡는다.
 */
import {
  isValidChartJudgmentValue,
  parseChartJudgmentItem,
  positionsOfJudgment,
} from '../schema/chart-judgments';
import { BRANCHES, STEMS } from '../schema/constants';
import type { ReferenceDatasetMeta } from '../schema/reference-dataset';
import type { ValidationIssue } from './issues';

/** 명조 표 이름 */
const CHARTS_TABLE = 'charts';

/** 판단 표 이름 */
const JUDGMENTS_TABLE = 'judgments';

/** CSV 첫 데이터 행의 줄 번호 (1줄은 헤더) */
const FIRST_DATA_LINE = 2;

/** 천간 다섯 쌍(甲己·乙庚·丙辛·丁壬·戊癸) — 둔법은 이 주기로 되풀이된다 */
const STEM_PAIR_COUNT = 5;

/** 둔법에서 다음 쌍으로 갈 때 첫 천간이 나아가는 칸 수 */
const STEP_PER_STEM_PAIR = 2;

/** 오호둔: 甲·己년 정월(寅월)의 천간은 丙 */
const FIRST_MONTH_STEM_INDEX = STEMS.indexOf('丙');

/** 월지 순서의 시작: 寅 */
const FIRST_MONTH_BRANCH_INDEX = BRANCHES.indexOf('寅');

/** 검사에 넘기는 CSV 파일 (reference.ts의 ReferenceFileInput과 같은 모양) */
interface CsvFileInput {
  path: string;
  text: string;
}

/** CSV 데이터 행 하나 */
interface CsvRecord {
  file: string;
  line: number;
  cell: (column: string) => string;
}

/** 명조 한 건의 요약 (판단 검사에 씀) */
interface ChartCase {
  hasHour: boolean;
}

/** 천간·지지 글자의 순서 (없으면 -1) */
function indexIn(list: readonly string[], char: string | undefined): number {
  return char === undefined ? -1 : list.indexOf(char);
}

/** 오호둔: 연간과 월지로 정해지는 월간. 글자가 어휘에 없으면 undefined */
export function expectedMonthStem(yearStem: string, monthBranch: string): string | undefined {
  const stem = indexIn(STEMS, yearStem);
  const branch = indexIn(BRANCHES, monthBranch);
  if (stem < 0 || branch < 0) return undefined;
  const first = (stem % STEM_PAIR_COUNT) * STEP_PER_STEM_PAIR + FIRST_MONTH_STEM_INDEX;
  const offset = (branch - FIRST_MONTH_BRANCH_INDEX + BRANCHES.length) % BRANCHES.length;
  return STEMS[(first + offset) % STEMS.length];
}

/** 오서둔: 일간과 시지로 정해지는 시간. 글자가 어휘에 없으면 undefined */
export function expectedHourStem(dayStem: string, hourBranch: string): string | undefined {
  const stem = indexIn(STEMS, dayStem);
  const branch = indexIn(BRANCHES, hourBranch);
  if (stem < 0 || branch < 0) return undefined;
  const first = (stem % STEM_PAIR_COUNT) * STEP_PER_STEM_PAIR;
  return STEMS[(first + branch) % STEMS.length];
}

/** CSV 텍스트를 헤더 이름으로 읽는다 */
function readRecords(file: string, text: string): CsvRecord[] {
  const [header = '', ...rows] = text.split('\n').filter((line) => line !== '');
  const columns = header.split(',');
  return rows.map((row, index) => {
    const cells = row.split(',');
    const values = new Map(columns.map((column, at) => [column, cells[at] ?? '']));
    return { file, line: index + FIRST_DATA_LINE, cell: (column) => values.get(column) ?? '' };
  });
}

/** 메타에 적은 표의 파일들을 모두 읽는다 (조각 파일 포함) */
function tableRecords(
  displayPath: string,
  files: readonly CsvFileInput[],
  meta: ReferenceDatasetMeta,
  table: string,
): CsvRecord[] {
  return meta.files
    .filter((entry) => entry.table === table)
    .flatMap((entry) => {
      const actual = files.find((file) => file.path === entry.path);
      return actual === undefined ? [] : readRecords(`${displayPath}/${entry.path}`, actual.text);
    });
}

/** 행 하나에 대한 검사 오류 */
function caseIssue(record: CsvRecord, message: string): ValidationIssue {
  return {
    file: record.file,
    path: `line ${String(record.line)}`,
    code: 'REFERENCE_CHART_CASE',
    message,
  };
}

/** 간지 두 글자를 천간·지지로 나눈다 (간지 한자는 모두 UTF-16 한 단위). 빈 칸이면 빈 문자열 */
function splitGanji(ganji: string): [string, string] {
  return [ganji.charAt(0), ganji.charAt(1)];
}

/** 월간·시간이 둔법과 맞는지. 어긋나면 메시지 목록 */
function cycleProblems(record: CsvRecord): string[] {
  const [yearStem] = splitGanji(record.cell('yearPillar'));
  const [monthStem, monthBranch] = splitGanji(record.cell('monthPillar'));
  const [dayStem] = splitGanji(record.cell('dayPillar'));
  const [hourStem, hourBranch] = splitGanji(record.cell('hourPillar'));
  const problems: string[] = [];
  const month = expectedMonthStem(yearStem, monthBranch);
  if (month !== undefined && month !== monthStem) {
    problems.push(
      `월주가 오호둔과 맞지 않습니다 (${yearStem}년 ${monthBranch}월은 ${month}${monthBranch})`,
    );
  }
  const hour = expectedHourStem(dayStem, hourBranch);
  if (hour !== undefined && hour !== hourStem) {
    problems.push(
      `시주가 오서둔과 맞지 않습니다 (${dayStem}일 ${hourBranch}시는 ${hour}${hourBranch})`,
    );
  }
  return problems;
}

/** 명조 표 검사: 사례 ID 중복·자료 ID 목록(source 열이 있을 때)·둔법 */
function checkCharts(
  records: readonly CsvRecord[],
  knownSourceIds: ReadonlySet<string>,
): { issues: ValidationIssue[]; cases: Map<string, ChartCase> } {
  const issues: ValidationIssue[] = [];
  const cases = new Map<string, ChartCase>();
  for (const record of records) {
    const caseId = record.cell('caseId');
    if (cases.has(caseId)) issues.push(caseIssue(record, `사례 ID가 겹칩니다: '${caseId}'`));
    cases.set(caseId, { hasHour: record.cell('hourPillar') !== '' });
    const source = record.cell('source');
    if (source !== '' && !knownSourceIds.has(source)) {
      issues.push(caseIssue(record, `resource/ 목록에 없는 자료 ID입니다: '${source}'`));
    }
    issues.push(...cycleProblems(record).map((message) => caseIssue(record, message)));
  }
  return { issues, cases };
}

/** 판단 한 행의 문제. 없으면 undefined */
function judgmentProblem(
  record: CsvRecord,
  cases: ReadonlyMap<string, ChartCase>,
): string | undefined {
  const [caseId, code, value] = [record.cell('caseId'), record.cell('item'), record.cell('value')];
  const chart = cases.get(caseId);
  if (chart === undefined) return `명조 표에 없는 사례 ID입니다: '${caseId}'`;
  const item = parseChartJudgmentItem(code);
  if (item === undefined) return `판단 항목 어휘에 없는 코드입니다: '${code}'`;
  if (!isValidChartJudgmentValue(item, value)) return `'${code}'에 쓸 수 없는 값입니다: '${value}'`;
  if (!chart.hasHour && positionsOfJudgment(item, value).includes('hour')) {
    return `시주가 없는 명조에 시주 판단이 있습니다: '${code}'`;
  }
  return undefined;
}

/** 판단을 겹침 없이 가르는 열. 판정자(expert) 열이 있으면 판정자마다 따로 센다 (T3.11) */
const JUDGMENT_KEY_COLUMNS = ['caseId', 'expert', 'item', 'value'] as const;

/** 판단 표 검사: 사례 ID·항목·값 어휘·시주 유무·중복 */
function checkJudgments(
  records: readonly CsvRecord[],
  cases: ReadonlyMap<string, ChartCase>,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const seen = new Set<string>();
  for (const record of records) {
    const problem = judgmentProblem(record, cases);
    if (problem !== undefined) issues.push(caseIssue(record, problem));
    const key = JUDGMENT_KEY_COLUMNS.map((column) => record.cell(column))
      .filter((cell) => cell !== '')
      .join('|');
    if (seen.has(key)) issues.push(caseIssue(record, `같은 판단이 겹칩니다: '${key}'`));
    seen.add(key);
  }
  return issues;
}

/** charts·judgments 표가 있는 데이터셋이면 명조와 판단의 내용을 검사한다 */
export function checkChartCases(
  input: { displayPath: string; files: readonly CsvFileInput[] },
  meta: ReferenceDatasetMeta,
  knownSourceIds: ReadonlySet<string>,
): ValidationIssue[] {
  const tableNames = new Set(meta.tables.map((table) => table.name));
  if (!tableNames.has(CHARTS_TABLE) || !tableNames.has(JUDGMENTS_TABLE)) return [];
  const charts = tableRecords(input.displayPath, input.files, meta, CHARTS_TABLE);
  const judgments = tableRecords(input.displayPath, input.files, meta, JUDGMENTS_TABLE);
  const { issues, cases } = checkCharts(charts, knownSourceIds);
  return [...issues, ...checkJudgments(judgments, cases)];
}
