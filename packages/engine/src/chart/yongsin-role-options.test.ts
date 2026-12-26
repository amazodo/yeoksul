/**
 * 희신·기신 정의 옵션 측정 (T4.3): 역할 정의 변형 둘 × 희신 넘기기 셋, 여섯 조합으로
 * 고전 대조(T3.10)와 Q3 1차 대조(T3.11)의 희신·기신 일치 수를 다시 잰다.
 * 기준은 T4.3 측정 때의 기본 프로파일(T7.4 이전 기본값)이다. 기본값은 T7.4에서 바꿨다
 * (docs/tasks/T4.3-yongsin-role-options.md, docs/tasks/T7.4-defaults.md).
 */
import {
  DISEASE_HUISIN_RULES,
  YONGSIN_ROLES_VARIANTS,
  type DiseaseHuisinRule,
  type SchoolProfileDocument,
  type YongsinRolesVariant,
} from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { classicalBaseline, summarizeBaseline } from './classical-baseline';
import { loadClassicalCharts } from './classical-charts.fixture';
import { preReviewProfile } from './pre-review-options.fixture';
import { profileJudgmentOf } from './profile-comparison';
import {
  classOf,
  EXPERTS,
  majorityOf,
  readPanel,
  UNDECIDED,
  type PanelRow,
} from './q3-panel.fixture';
import { q3SheetCases } from './q3-sheet.fixture';
import { structureOutcome } from './structure-match';

type RoleItem = 'huisin' | 'gisin';

/** 항목 하나의 일치 수: 전체 중 맞음, 그리고 용신이 같은 명조 중 맞음 (Q3는 다수 의견이 있는 명조만) */
interface RoleCount {
  readonly total: number;
  readonly matched: number;
  readonly sameYongsin: number;
  readonly matchedSameYongsin: number;
}

/** 2026-12-25 측정 (시점 모름). 고전: 원문 희신 8건·기신 7건, Q3: 다수 의견 희신 21건·기신 22건 */
const MEASURED = [
  {
    variant: 'hansin-example',
    diseaseHuisin: 'keep',
    classical: { huisin: 2, gisin: 1 },
    panel: {
      huisin: { total: 21, matched: 2, sameYongsin: 8, matchedSameYongsin: 2 },
      gisin: { total: 22, matched: 1, sameYongsin: 8, matchedSameYongsin: 1 },
    },
  },
  {
    variant: 'hansin-example',
    diseaseHuisin: 'next',
    classical: { huisin: 1, gisin: 1 },
    panel: {
      huisin: { total: 21, matched: 11, sameYongsin: 8, matchedSameYongsin: 7 },
      gisin: { total: 22, matched: 1, sameYongsin: 8, matchedSameYongsin: 1 },
    },
  },
  {
    variant: 'hansin-example',
    diseaseHuisin: 'month',
    classical: { huisin: 3, gisin: 1 },
    panel: {
      huisin: { total: 21, matched: 8, sameYongsin: 8, matchedSameYongsin: 5 },
      gisin: { total: 22, matched: 1, sameYongsin: 8, matchedSameYongsin: 1 },
    },
  },
  {
    variant: 'controls-yongsin',
    diseaseHuisin: 'keep',
    classical: { huisin: 2, gisin: 2 },
    panel: {
      huisin: { total: 21, matched: 2, sameYongsin: 8, matchedSameYongsin: 2 },
      gisin: { total: 22, matched: 7, sameYongsin: 8, matchedSameYongsin: 7 },
    },
  },
  {
    variant: 'controls-yongsin',
    diseaseHuisin: 'next',
    classical: { huisin: 1, gisin: 2 },
    panel: {
      huisin: { total: 21, matched: 11, sameYongsin: 8, matchedSameYongsin: 7 },
      gisin: { total: 22, matched: 7, sameYongsin: 8, matchedSameYongsin: 7 },
    },
  },
  {
    variant: 'controls-yongsin',
    diseaseHuisin: 'month',
    classical: { huisin: 3, gisin: 2 },
    panel: {
      huisin: { total: 21, matched: 8, sameYongsin: 8, matchedSameYongsin: 5 },
      gisin: { total: 22, matched: 7, sameYongsin: 8, matchedSameYongsin: 7 },
    },
  },
] as const;

/** T7.4 이전 기본 프로파일에서 역할 정의만 바꾼다 */
function profileWith(
  variant: YongsinRolesVariant,
  diseaseHuisin: DiseaseHuisinRule,
): SchoolProfileDocument {
  const base = preReviewProfile();
  return {
    ...base,
    settings: { ...base.settings, yongsin: { ...base.settings.yongsin, diseaseHuisin } },
    tableVariants: { ...base.tableVariants, 'yongsin-roles': variant },
  };
}

/** 고전 대조: 원문이 든 희신·기신 가운데 엔진 역할과 같은 수 */
function classicalCounts(profile: SchoolProfileDocument): Record<RoleItem, number> {
  const { charts, judgments } = loadClassicalCharts();
  const summary = summarizeBaseline(classicalBaseline(charts, judgments, profile));
  const matched = (item: RoleItem) => summary.find((row) => row.item === item)?.matched ?? 0;
  return { huisin: matched('huisin'), gisin: matched('gisin') };
}

/** 판정자 셋의 묶음 값과 다수 의견 */
function majorityFor(rows: readonly PanelRow[], sheetId: string, item: RoleItem | 'yongsin') {
  const values = EXPERTS.map(
    (expert) =>
      rows.find((row) => row.caseId === sheetId && row.expert === expert && row.item === item)
        ?.value ?? UNDECIDED,
  );
  return majorityOf(values.map((value) => classOf(item, value)));
}

/** Q3 1차 대조: 다수 의견이 있는 명조에서 엔진 역할이 다수와 같은 수 */
function panelCounts(profile: SchoolProfileDocument): Record<RoleItem, RoleCount> {
  const rows = readPanel();
  const sheets = q3SheetCases().map((sheet) => ({
    sheetId: sheet.sheetId,
    judgment: profileJudgmentOf(sheet.pillars, profile),
  }));
  const countOf = (item: RoleItem): RoleCount => {
    const cases = sheets.flatMap(({ sheetId, judgment }) => {
      const majority = majorityFor(rows, sheetId, item);
      if (majority === undefined) return [];
      const yongsin = majorityFor(rows, sheetId, 'yongsin');
      const sameYongsin =
        yongsin !== undefined &&
        structureOutcome(judgment, 'yongsin', yongsin).methods.includes('eokbu');
      return [{ sameYongsin, holds: structureOutcome(judgment, item, majority).holds }];
    });
    const count = (test: (row: (typeof cases)[number]) => boolean) => cases.filter(test).length;
    return {
      total: cases.length,
      matched: count((row) => row.holds),
      sameYongsin: count((row) => row.sameYongsin),
      matchedSameYongsin: count((row) => row.sameYongsin && row.holds),
    };
  };
  return { huisin: countOf('huisin'), gisin: countOf('gisin') };
}

describe('희신·기신 정의 옵션 측정 (T4.3)', () => {
  const combos = YONGSIN_ROLES_VARIANTS.flatMap((variant) =>
    DISEASE_HUISIN_RULES.map((diseaseHuisin) => ({ variant, diseaseHuisin })),
  );
  const measured = combos.map(({ variant, diseaseHuisin }) => {
    const profile = profileWith(variant, diseaseHuisin);
    return {
      variant,
      diseaseHuisin,
      classical: classicalCounts(profile),
      panel: panelCounts(profile),
    };
  });

  it('여섯 조합의 희신·기신 일치 수가 기록과 같다', () => {
    expect(measured).toEqual(MEASURED);
  });

  it('기본 조합은 고전 대조 기준선(T3.10)·Q3 1차 기록(T3.11)과 같다', () => {
    const base = measured.find(
      (row) => row.variant === 'hansin-example' && row.diseaseHuisin === 'keep',
    );
    expect(base?.classical).toEqual({ huisin: 2, gisin: 1 });
    expect(base?.panel.huisin.matched).toBe(2);
    expect(base?.panel.gisin.matched).toBe(1);
  });
});
