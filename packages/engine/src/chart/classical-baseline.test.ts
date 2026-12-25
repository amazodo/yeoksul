/**
 * 고전 명조 대조 기준선 (T3.10): 판단 310건의 대조 결과를 골든 파일(__snapshots__/classical-baseline.tsv)로 고정하고,
 * 항목별 일치 수가 기준선보다 줄거나 엔진 오류 갈래가 늘면 실패한다.
 * 엔진을 고쳐 일치가 늘면 골든 파일을 `-u`로 다시 쓰고 아래 기준선 수치를 올린다 (docs/tasks/T3.10-classical-baseline.md).
 */
import { describe, expect, it } from 'vitest';

import {
  categoryOfReason,
  classicalBaseline,
  MISMATCH_REASONS,
  summarizeBaseline,
  type BaselineOutcome,
} from './classical-baseline';
import { loadClassicalCharts } from './classical-charts.fixture';

/** 기준선 (2026-12-24, 기본 프로파일·시점 모름. 2026-12-25 T4.4: 「合局」 例6·例7 해설 짝을 바로잡아 용신 145건) */
const BASELINE = [
  { item: 'yongsin', total: 145, matched: 69, eokbu: 40, johu: 48 },
  { item: 'huisin', total: 8, matched: 2, eokbu: 2, johu: 0 },
  { item: 'strength', total: 87, matched: 67, eokbu: 0, johu: 0 },
  { item: 'gyeokguk', total: 63, matched: 39, eokbu: 0, johu: 0 },
  { item: 'gisin', total: 7, matched: 1, eokbu: 1, johu: 0 },
] as const;

/** 엔진 오류로 나눈 불일치 수의 상한 */
const ENGINE_ERROR_LIMIT = 36;

/** 골든 파일 열 */
const GOLDEN_COLUMNS = [
  'caseId',
  'item',
  'value',
  'term',
  'actual',
  'methods',
  'reason',
  'category',
];

/** 대조 결과 → 골든 파일 한 줄 */
function goldenLine(outcome: BaselineOutcome): string {
  return [
    outcome.caseId,
    outcome.item,
    outcome.value,
    outcome.term,
    outcome.actual,
    outcome.methods.join('+'),
    outcome.reason ?? 'match',
    outcome.category ?? '',
  ].join('\t');
}

describe('고전 명조 대조 기준선 (T3.10, classical-charts 판단 310건)', () => {
  const { charts, judgments } = loadClassicalCharts();
  const outcomes = classicalBaseline(charts, judgments);

  it('항목별 판단 수는 그대로이고 일치 수는 기준선 이상이다', () => {
    const summary = summarizeBaseline(outcomes);
    expect(summary.map((row) => [row.item, row.total])).toEqual(
      BASELINE.map((row) => [row.item, row.total]),
    );
    for (const row of BASELINE) {
      const actual = summary.find((item) => item.item === row.item);
      expect(actual?.matched, row.item).toBeGreaterThanOrEqual(row.matched);
      expect(actual?.eokbu, row.item).toBeGreaterThanOrEqual(row.eokbu);
      expect(actual?.johu, row.item).toBeGreaterThanOrEqual(row.johu);
    }
  });

  it('어긋난 판단마다 이유와 갈래가 있고, 엔진 오류 갈래는 기준선 이하다', () => {
    const mismatched = outcomes.filter((outcome) => !outcome.holds);
    expect(mismatched.every((outcome) => outcome.reason !== null)).toBe(true);
    expect(
      mismatched.every(
        (outcome) =>
          outcome.reason !== null && categoryOfReason(outcome.reason) === outcome.category,
      ),
    ).toBe(true);
    expect(
      mismatched.filter((outcome) => outcome.category === 'engine').length,
    ).toBeLessThanOrEqual(ENGINE_ERROR_LIMIT);
    expect(new Set(MISMATCH_REASONS).size).toBe(MISMATCH_REASONS.length);
  });

  it('판단별 대조 결과가 골든 파일과 같다', async () => {
    const text = [GOLDEN_COLUMNS.join('\t'), ...outcomes.map(goldenLine)].join('\n');
    await expect(`${text}\n`).toMatchFileSnapshot('./__snapshots__/classical-baseline.tsv');
  });
});
