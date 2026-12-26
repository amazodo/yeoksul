/**
 * AI 모의 검수 2차 대조 (T8.2 블라인드 판정, T8.3 골든 하한): 명조 20개 × 판정자 넷의 다수 의견(넷 중 셋)과
 * 지금 기본값 엔진 판단을 맞춰 본다. 엔진을 고쳐 일치가 줄면 실패하고, 늘면 골든 파일을 \`-u\`로 다시 쓰고 수치를 올린다
 * (data/reference/ai-panel-2-judgments, docs/tasks/T8.3-yongsin-errors.md).
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { getSchoolProfile, type SchoolProfileDocument } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { ganjiOf } from './classical-charts.fixture';
import { profileJudgmentOf, type ProfileJudgment } from './profile-comparison';
import { classOf, engineHolds, UNDECIDED } from './q3-panel.fixture';
import type { StructureJudgmentKind } from './structure-match';

/** 데이터셋 폴더 */
const DATASET_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/ai-panel-2-judgments',
);

/** 판정자 넷 */
const EXPERTS = ['ai-p1', 'ai-p2', 'ai-r1', 'ai-l1'] as const;

/** 다수 의견이 되는 판정자 수 (넷 중 셋, T8.1 P1) */
const MAJORITY_VOTES = 3;

const ITEMS = ['strength', 'gyeokguk', 'yongsin', 'huisin', 'gisin'] as const;
type Item = (typeof ITEMS)[number];

/** CSV를 열 이름 → 값 표로 읽는다 (따옴표 없는 단순 CSV) */
function readCsv(name: string): ReadonlyMap<string, string>[] {
  const [header = '', ...lines] = readFileSync(join(DATASET_DIR, name), 'utf8')
    .trim()
    .split(/\r?\n/);
  const columns = header.split(',');
  return lines.map((line) => {
    const cells = line.split(',');
    return new Map(columns.map((column, at) => [column, cells[at] ?? '']));
  });
}

/** 명조 하나: 번호와 네 기둥 */
const charts = readCsv('charts.csv').map((row) => {
  const cell = (name: string) => row.get(name) ?? '';
  const hour = cell('hourPillar');
  return {
    caseId: cell('caseId'),
    pillars: {
      year: ganjiOf(cell('yearPillar')),
      month: ganjiOf(cell('monthPillar')),
      day: ganjiOf(cell('dayPillar')),
      hour: hour === '' ? null : ganjiOf(hour),
    },
  };
});

const judgmentRows = readCsv('judgments.csv');

/** 명조 하나·항목 하나의 판정자 넷 묶음 값 (판정자 순) */
function classesOf(caseId: string, item: StructureJudgmentKind): string[] {
  return EXPERTS.map((expert) => {
    const row = judgmentRows.find(
      (cells) =>
        cells.get('caseId') === caseId &&
        cells.get('expert') === expert &&
        cells.get('item') === item,
    );
    return classOf(item, row?.get('value') ?? UNDECIDED);
  });
}

/** 넷 중 셋 이상이 고른 묶음 값 (없으면 undefined) */
function majorityOf(classes: readonly string[]): string | undefined {
  return classes.find((cls) => classes.filter((other) => other === cls).length >= MAJORITY_VOTES);
}

/** 명조·항목 하나의 대조 */
interface PanelOutcome {
  readonly caseId: string;
  readonly item: Item;
  readonly classes: readonly string[];
  readonly majority: string | undefined;
  readonly matches: boolean;
}

/** 프로파일로 판단한 뒤 다수 의견과 맞춘다 */
function outcomesOf(profile: SchoolProfileDocument): PanelOutcome[] {
  return charts.flatMap(({ caseId, pillars }) => {
    const judgment: ProfileJudgment = profileJudgmentOf(pillars, profile);
    return ITEMS.map((item) => {
      const classes = classesOf(caseId, item);
      const majority = majorityOf(classes);
      const matches = majority !== undefined && engineHolds(judgment, item, majority);
      return { caseId, item, classes, majority, matches };
    });
  });
}

/** 항목별 다수 의견이 있는 명조 수와 엔진이 맞는 수 */
function countsOf(outcomes: readonly PanelOutcome[]) {
  return Object.fromEntries(
    ITEMS.map((item) => {
      const rows = outcomes.filter((row) => row.item === item && row.majority !== undefined);
      return [item, { majority: rows.length, match: rows.filter((row) => row.matches).length }];
    }),
  );
}

/** 맞는 수만 (옵션 측정용) */
function matchesOf(profile: SchoolProfileDocument): number[] {
  const counts = countsOf(outcomesOf(profile));
  return ITEMS.map((item) => counts[item]?.match ?? 0);
}

/** 2026-12-27 T8.3 기본값 (시점 모름). T7.4 기본값은 격국 17 (월겁 단계를 투간 여기 뒤로 옮겨 B2-19가 맞음) */
const DEFAULT_COUNTS = {
  strength: { majority: 12, match: 11 },
  gyeokguk: { majority: 19, match: 18 },
  yongsin: { majority: 14, match: 14 },
  huisin: { majority: 13, match: 6 },
  gisin: { majority: 14, match: 8 },
};

/** 프로파일 설정 하나만 바꾼다 */
function withSettings(
  patch: (settings: SchoolProfileDocument['settings']) => SchoolProfileDocument['settings'],
): SchoolProfileDocument {
  const base = getSchoolProfile();
  return { ...base, settings: patch(base.settings) };
}

/** 옵션 하나를 바꾼 맞는 수 [강약 격국 용신 희신 기신] (2026-12-27 측정) */
const MEASURED_OPTIONS: ReadonlyMap<string, readonly [SchoolProfileDocument, readonly number[]]> =
  new Map([
    [
      '+noon-earth',
      [
        withSettings((s) => ({ ...s, strength: { ...s.strength, roots: 'noon-earth' } })),
        [11, 18, 14, 6, 8],
      ],
    ],
    [
      '+combinations:full',
      [
        withSettings((s) => ({ ...s, strength: { ...s.strength, combinations: 'full' } })),
        [11, 18, 14, 6, 7],
      ],
    ],
    [
      '+combinations:full-half',
      [
        withSettings((s) => ({ ...s, strength: { ...s.strength, combinations: 'full-half' } })),
        [11, 18, 14, 7, 8],
      ],
    ],
    [
      '+followChild:ratio-month',
      [
        withSettings((s) => ({ ...s, special: { ...s.special, followChild: 'ratio-month' } })),
        [11, 18, 14, 6, 8],
      ],
    ],
    [
      '+boundRoots',
      [
        withSettings((s) => ({ ...s, special: { ...s.special, boundRoots: true } })),
        [11, 18, 14, 6, 7],
      ],
    ],
    [
      '+bigeop-wealth',
      [
        withSettings((s) => ({ ...s, yongsin: { ...s.yongsin, borderOutput: 'bigeop-wealth' } })),
        [11, 18, 14, 6, 7],
      ],
    ],
    [
      '+diseaseHuisin:next',
      [
        withSettings((s) => ({ ...s, yongsin: { ...s.yongsin, diseaseHuisin: 'next' } })),
        [11, 18, 14, 4, 8],
      ],
    ],
  ]);

describe('AI 모의 검수 2차 대조 (T8.2 블라인드, 넷 중 셋)', () => {
  const outcomes = outcomesOf(getSchoolProfile());

  it('명조 20개 × 판정자 넷 × 항목 다섯을 읽는다', () => {
    expect(charts).toHaveLength(20);
    expect(judgmentRows).toHaveLength(charts.length * EXPERTS.length * ITEMS.length);
  });

  it('지금 기본값의 항목별 다수 의견 수와 일치 수 (골든 하한)', () => {
    expect(countsOf(outcomes)).toEqual(DEFAULT_COUNTS);
  });

  it('옵션 하나를 바꾼 일치 수가 기록과 같다', () => {
    const measured = [...MEASURED_OPTIONS].map(([name, [profile]]) => [name, matchesOf(profile)]);
    expect(measured).toEqual([...MEASURED_OPTIONS].map(([name, [, counts]]) => [name, counts]));
  });

  it('명조·항목별 대조가 골든 파일과 같다', async () => {
    const header = ['caseId', 'item', ...EXPERTS, 'majority', 'matches'].join('\t');
    const lines = outcomes.map((row) =>
      [row.caseId, row.item, ...row.classes, row.majority ?? '-', row.matches ? 'Y' : 'N'].join(
        '\t',
      ),
    );
    await expect(`${[header, ...lines].join('\n')}\n`).toMatchFileSnapshot(
      './__snapshots__/panel-2.tsv',
    );
  });
});
