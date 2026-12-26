/**
 * Q3 1차 대조 (T3.11): AI 모의 자문 판정(data/reference/ai-panel-judgments)과 엔진 결과를 견준다.
 * 판정자 간 일치, 엔진 대 다수 의견 일치, 불일치 갈래를 골든 파일(__snapshots__/q3-panel.tsv)과 아래 수치로 고정한다.
 * 실제 자문(expert-judgments, Phase 7) 결과가 들어오면 같은 방식으로 따로 잰다 (docs/tasks/T3.11-m3-review.md).
 * 1차 기록은 그때 기본값(T7.4 이전)으로 다시 재고, 골든 파일과 지금 기본값 수치는 T7.4 기본값으로 잰다 (docs/tasks/T7.4-defaults.md).
 */
import { getSchoolProfile, type SchoolProfileDocument } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { preReviewProfile } from './pre-review-options.fixture';
import { profileJudgmentOf, type ProfileJudgment } from './profile-comparison';
import {
  classOf,
  engineHolds,
  EXPERTS,
  majorityOf,
  readPanel,
  UNDECIDED,
  type PanelRow,
} from './q3-panel.fixture';
import { q3SheetCases } from './q3-sheet.fixture';
import { structureOutcome, type StructureJudgmentKind } from './structure-match';

const ITEMS: readonly StructureJudgmentKind[] = [
  'strength',
  'gyeokguk',
  'yongsin',
  'huisin',
  'gisin',
];

/** 불일치 갈래: 학파 차이 / 엔진 경계·보류 / 역할 정의 차이 / 용신이 달라 따라 갈림 / 엔진 규칙 문제 / 판정자 의견 갈림 */
type PanelCategory =
  'match' | 'school' | 'held' | 'role-definition' | 'follows-yongsin' | 'engine' | 'split';

/** 2026-12-25 1차 (기본 프로파일·시점 모름). 판정자 쌍 72개, 명조 24개 */
const SUMMARY = [
  {
    item: 'strength',
    pairAgree: 70,
    unanimous: 23,
    majority: 24,
    match: 19,
    school: 0,
    held: 2,
    roleDefinition: 0,
    followsYongsin: 0,
    engine: 3,
  },
  {
    item: 'gyeokguk',
    pairAgree: 64,
    unanimous: 21,
    majority: 22,
    match: 21,
    school: 0,
    held: 0,
    roleDefinition: 0,
    followsYongsin: 0,
    engine: 1,
  },
  {
    item: 'yongsin',
    pairAgree: 54,
    unanimous: 16,
    majority: 22,
    match: 14,
    school: 3,
    held: 2,
    roleDefinition: 0,
    followsYongsin: 0,
    engine: 3,
  },
  {
    item: 'huisin',
    pairAgree: 49,
    unanimous: 14,
    majority: 21,
    match: 2,
    school: 0,
    held: 4,
    roleDefinition: 6,
    followsYongsin: 9,
    engine: 0,
  },
  {
    item: 'gisin',
    pairAgree: 48,
    unanimous: 13,
    majority: 22,
    match: 1,
    school: 0,
    held: 4,
    roleDefinition: 7,
    followsYongsin: 10,
    engine: 0,
  },
];

/** 2026-12-27 T8.3 기본값 (시점 모름). T7.4 기본값과 달라진 것: Q3-02(dv-d33-224 전왕)가 순세 용신을 내 희신 보류 2 → 1·역할 정의 3 → 4, 기신 보류 2 → 1·일치 10 → 11 */
const SUMMARY_DEFAULT: typeof SUMMARY = [
  {
    item: 'strength',
    pairAgree: 70,
    unanimous: 23,
    majority: 24,
    match: 20,
    school: 0,
    held: 3,
    roleDefinition: 0,
    followsYongsin: 0,
    engine: 1,
  },
  {
    item: 'gyeokguk',
    pairAgree: 64,
    unanimous: 21,
    majority: 22,
    match: 21,
    school: 0,
    held: 0,
    roleDefinition: 0,
    followsYongsin: 0,
    engine: 1,
  },
  {
    item: 'yongsin',
    pairAgree: 54,
    unanimous: 16,
    majority: 22,
    match: 15,
    school: 2,
    held: 0,
    roleDefinition: 0,
    followsYongsin: 0,
    engine: 5,
  },
  {
    item: 'huisin',
    pairAgree: 49,
    unanimous: 14,
    majority: 21,
    match: 8,
    school: 0,
    held: 1,
    roleDefinition: 4,
    followsYongsin: 8,
    engine: 0,
  },
  {
    item: 'gisin',
    pairAgree: 48,
    unanimous: 13,
    majority: 22,
    match: 11,
    school: 0,
    held: 1,
    roleDefinition: 1,
    followsYongsin: 9,
    engine: 0,
  },
];

/** 엔진이 경계·보류로 판단을 미뤘는지 */
function engineDeferred(judgment: ProfileJudgment, item: StructureJudgmentKind): boolean {
  if (item === 'strength') return judgment.strength.level === 'balanced';
  if (item === 'gyeokguk') return false;
  return judgment.yongsin.eokbu.status !== 'decided';
}

/** 다수 의견과 어긋난 갈래 */
function categoryOf(
  judgment: ProfileJudgment,
  item: StructureJudgmentKind,
  majority: string | undefined,
  context: { matches: readonly boolean[]; yongsinMajority: string | undefined },
): PanelCategory {
  if (majority === undefined) return 'split';
  if (engineHolds(judgment, item, majority)) return 'match';
  if (engineDeferred(judgment, item)) return 'held';
  if (item === 'huisin' || item === 'gisin') {
    const sameYongsin =
      context.yongsinMajority !== undefined &&
      structureOutcome(judgment, 'yongsin', context.yongsinMajority).methods.includes('eokbu');
    return sameYongsin ? 'role-definition' : 'follows-yongsin';
  }
  return context.matches.some(Boolean) ? 'school' : 'engine';
}

interface PanelOutcome {
  readonly sheetId: string;
  readonly origin: string;
  readonly item: StructureJudgmentKind;
  readonly values: readonly string[];
  readonly majority: string;
  readonly actual: string;
  readonly matches: string;
  readonly category: PanelCategory;
}

/** 명조 하나·항목 하나의 대조 */
function outcomeOf(
  sheet: { sheetId: string; origin: string; judgment: ProfileJudgment },
  item: StructureJudgmentKind,
  rows: readonly PanelRow[],
): PanelOutcome {
  const pick = (expert: string, code: string) =>
    rows.find((row) => row.caseId === sheet.sheetId && row.expert === expert && row.item === code);
  const values = EXPERTS.map((expert) => pick(expert, item)?.value ?? '');
  const classes = values.map((value) => classOf(item, value));
  const yongsinMajority = majorityOf(
    EXPERTS.map((expert) => classOf('yongsin', pick(expert, 'yongsin')?.value ?? UNDECIDED)),
  );
  const matches = classes.map((cls) => engineHolds(sheet.judgment, item, cls));
  const majority = majorityOf(classes);
  return {
    sheetId: sheet.sheetId,
    origin: sheet.origin,
    item,
    values,
    majority: majority ?? '',
    actual: structureOutcome(sheet.judgment, item, values[0] ?? UNDECIDED).actual,
    matches: matches.map((match) => (match ? 'Y' : 'N')).join(''),
    category: categoryOf(sheet.judgment, item, majority, { matches, yongsinMajority }),
  };
}

/** 항목별 수치: 판정자 쌍 일치, 셋 일치, 다수 있음, 엔진=다수, 갈래별 수 */
function summarize(outcomes: readonly PanelOutcome[], item: StructureJudgmentKind) {
  const rows = outcomes.filter((outcome) => outcome.item === item);
  const pairs = rows.flatMap((row) => {
    const classes = row.values.map((value) => classOf(item, value));
    return [
      [0, 1],
      [0, 2],
      [1, 2],
    ].map(([a = 0, b = 0]) => classes[a] === classes[b]);
  });
  const count = (category: PanelCategory) => rows.filter((row) => row.category === category).length;
  return {
    item,
    pairAgree: pairs.filter(Boolean).length,
    unanimous: rows.filter((row) => new Set(row.values.map((v) => classOf(item, v))).size === 1)
      .length,
    majority: rows.length - count('split'),
    match: count('match'),
    school: count('school'),
    held: count('held'),
    roleDefinition: count('role-definition'),
    followsYongsin: count('follows-yongsin'),
    engine: count('engine'),
  };
}

/** 프로파일 하나로 명조 24개 × 항목 5개를 대조한다 */
function outcomesWith(profile: SchoolProfileDocument, rows: readonly PanelRow[]) {
  const sheets = q3SheetCases().map((item) => ({
    ...item,
    judgment: profileJudgmentOf(item.pillars, profile),
  }));
  return {
    sheets,
    outcomes: sheets.flatMap((sheet) => ITEMS.map((item) => outcomeOf(sheet, item, rows))),
  };
}

describe('Q3 1차 대조: AI 모의 자문 (T3.11)', () => {
  const rows = readPanel();
  const { sheets, outcomes: preReview } = outcomesWith(preReviewProfile(), rows);
  const { outcomes } = outcomesWith(getSchoolProfile(), rows);

  it('판정자 셋이 명조 24개 × 항목 5개를 모두 판정했다', () => {
    expect(rows).toHaveLength(EXPERTS.length * sheets.length * ITEMS.length);
    expect(outcomes.every((outcome) => outcome.values.every((value) => value !== ''))).toBe(true);
  });

  it('항목별 일치 수가 1차 기록과 같다 (T7.4 이전 기본값)', () => {
    expect(ITEMS.map((item) => summarize(preReview, item))).toEqual(SUMMARY);
  });

  it('지금 기본값(T7.4·T8.3 자문 전 기본값)의 항목별 일치 수', () => {
    expect(ITEMS.map((item) => summarize(outcomes, item))).toEqual(SUMMARY_DEFAULT);
  });

  it('명조·항목별 대조가 골든 파일과 같다', async () => {
    const header =
      'sheetId\torigin\titem\tai-p1\tai-p2\tai-r1\tmajority\tactual\tmatches\tcategory';
    const lines = outcomes.map((outcome) =>
      [
        outcome.sheetId,
        outcome.origin,
        outcome.item,
        ...outcome.values,
        outcome.majority,
        outcome.actual,
        outcome.matches,
        outcome.category,
      ].join('\t'),
    );
    await expect(`${[header, ...lines].join('\n')}\n`).toMatchFileSnapshot(
      './__snapshots__/q3-panel.tsv',
    );
  });
});
