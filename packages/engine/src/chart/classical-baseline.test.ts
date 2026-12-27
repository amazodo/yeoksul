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

/**
 * 기준선 (2026-12-24, 기본 프로파일·시점 모름. 2026-12-25 T4.4: 「合局」 例6·例7 해설 짝을 바로잡아 용신 145건).
 * 2026-12-26 T7.4: 기본값을 바꿔 용신 69 → 78(억부 40 → 45), 희신 2 → 3, 격국 39 → 41, 기신 1 → 4.
 * 2026-12-27 T8.3: 전왕 순세 용신(RV-037)으로 용신 78 → 79(억부 45 → 47), 기신 4 → 5.
 * 2026-12-27 T9.1: 식신제살 행(억부 47 → 48)과 보류한 사주의 잠정 용신(17)으로 용신 79 → 89.
 * matched는 억부(또는 잠정)·조후 가운데 하나라도 맞은 수다. 확정한 답(억부·조후)만 세면 80, 조후 없이 억부·잠정만 세면 65다.
 */
const BASELINE = [
  { item: 'yongsin', total: 145, matched: 89, eokbu: 48, tentative: 17, johu: 48 },
  { item: 'huisin', total: 8, matched: 3, eokbu: 3, tentative: 0, johu: 0 },
  { item: 'strength', total: 87, matched: 67, eokbu: 0, tentative: 0, johu: 0 },
  { item: 'gyeokguk', total: 63, matched: 41, eokbu: 0, tentative: 0, johu: 0 },
  { item: 'gisin', total: 7, matched: 5, eokbu: 5, tentative: 0, johu: 0 },
] as const;

/**
 * 엔진 오류로 나눈 불일치 수의 상한. T7.4에서 36 → 40: 경계 잠정 용신(leaning)으로 보류(engine-undecided) 23건이
 * 답을 내면서 8건은 맞고 10건은 용신 고르기·역할(엔진), 5건은 학파·표현 갈래로 옮겨 갔다. 가종 보류로 특수격 놓침은 3건 줄었다
 * (docs/tasks/T7.4-defaults.md). T8.3에서 40 → 41: 전왕 순세 용신으로 보류(engine-held)였던 dv-d33-032·006·224가 답을 내면서
 * 006은 맞고 224는 조후 보조(학파), 032는 원문이 재성을 써 용신 고르기(엔진)로 옮겨 갔다 (docs/tasks/T8.3-yongsin-errors.md)
 */
const ENGINE_ERROR_LIMIT = 41;

/** 확정한 답(억부·조후)만으로 맞은 용신 수 (T9.1) */
const CONFIRMED_YONGSIN = 80;

/** 조후 없이 억부와 잠정만으로 맞은 용신 수 (T9.1) */
const WITHOUT_JOHU_YONGSIN = 65;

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
      expect(actual?.tentative, row.item).toBeGreaterThanOrEqual(row.tentative);
      expect(actual?.johu, row.item).toBeGreaterThanOrEqual(row.johu);
    }
  });

  it('용신을 나눠 센다: 확정한 답(억부·조후)만, 조후 없이 억부·잠정만 (T9.1)', () => {
    const yongsin = outcomes.filter((outcome) => outcome.item === 'yongsin');
    const countWithout = (method: 'tentative' | 'johu') =>
      yongsin.filter((outcome) => outcome.methods.some((item) => item !== method)).length;
    expect(countWithout('tentative')).toBe(CONFIRMED_YONGSIN);
    expect(countWithout('johu')).toBe(WITHOUT_JOHU_YONGSIN);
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
