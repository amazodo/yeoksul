/**
 * 억부·특수 구조 규칙 옵션 측정 (T4.4): 기본 프로파일에서 옵션을 하나씩 켜고
 * 고전 대조(T3.10)와 Q3 1차 대조(T3.11)의 항목별 일치 수를 다시 잰다.
 * 기본 프로파일은 바꾸지 않는다. 기본값 확정은 Phase 7 자문 뒤다 (docs/tasks/T4.4-rule-calibration.md).
 */
import {
  DEFAULT_HIDDEN_STEMS_VARIANT,
  getSchoolProfile,
  type BorderOutputRule,
  type SchoolProfileDocument,
  type SpecialStructureSettings,
} from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { classicalBaseline, summarizeBaseline } from './classical-baseline';
import { loadClassicalCharts } from './classical-charts.fixture';
import { profileJudgmentOf, type ProfileJudgment } from './profile-comparison';
import { engineHolds, majorityOf, panelClassesOf, readPanel } from './q3-panel.fixture';
import { q3SheetCases } from './q3-sheet.fixture';
import { structureOutcome, type StructureJudgmentKind } from './structure-match';
import { johuUrgentOf } from './yongsin-comparison';

const ITEMS = ['strength', 'gyeokguk', 'yongsin', 'huisin', 'gisin'] as const;
type Item = (typeof ITEMS)[number];
type Counts = Readonly<Record<Item, number>>;
type ProfilePatch = (base: SchoolProfileDocument) => SchoolProfileDocument;

/** 특수 구조 설정 하나만 바꾼다 */
function special(patch: Partial<SpecialStructureSettings>): ProfilePatch {
  return (base) => ({
    ...base,
    settings: { ...base.settings, special: { ...base.settings.special, ...patch } },
  });
}

/** 경계 식상격 설정 하나만 바꾼다 (balanced: leaning과 함께여야 뜻이 있다) */
function borderOutput(rule: BorderOutputRule): ProfilePatch {
  return (base) => ({
    ...base,
    settings: { ...base.settings, yongsin: { ...base.settings.yongsin, borderOutput: rule } },
  });
}

/** 옵션 이름 → 기본 프로파일에서 그 옵션만 켠 프로파일 */
const OPTIONS: ReadonlyMap<string, ProfilePatch> = new Map<string, ProfilePatch>([
  ['base', (base) => base],
  [
    'officer-first',
    (base) => ({
      ...base,
      tableVariants: { ...base.tableVariants, 'eokbu-yongsin': 'officer-first' },
    }),
  ],
  [
    'rok-officer',
    (base) => ({
      ...base,
      tableVariants: { ...base.tableVariants, 'eokbu-yongsin': 'rok-officer' },
    }),
  ],
  [
    'main-first',
    (base) => ({
      ...base,
      tableVariants: { ...base.tableVariants, 'gyeokguk-selection': 'main-first' },
    }),
  ],
  [
    'border:day-root',
    (base) => ({
      ...base,
      settings: { ...base.settings, strength: { ...base.settings.strength, border: 'day-root' } },
    }),
  ],
  [
    'border:day-year-root',
    (base) => ({
      ...base,
      settings: {
        ...base.settings,
        strength: { ...base.settings.strength, border: 'day-year-root' },
      },
    }),
  ],
  [
    'balanced:leaning',
    (base) => ({
      ...base,
      settings: { ...base.settings, yongsin: { ...base.settings.yongsin, balanced: 'leaning' } },
    }),
  ],
  ['borderOutput:bigeop', borderOutput('bigeop')],
  ['borderOutput:bigeop-wealth', borderOutput('bigeop-wealth')],
  ['boundRoots', special({ boundRoots: true })],
  ['falseFollow', special({ falseFollow: true })],
  ['followChild:wealth', special({ followChild: 'wealth' })],
  ['followStrong:ratio', special({ followStrong: 'ratio' })],
  ['hwagi:strict', special({ hwagi: 'strict' })],
  ['jeonwang:no-wealth', special({ jeonwang: 'no-wealth' })],
]);

/** 함께 켜야 뜻이 있는 옵션 조합 (경계 보정·잠정 용신·경계 식상격) */
const COMBINATIONS: ReadonlyMap<string, readonly string[]> = new Map([
  ['border+leaning', ['border:day-root', 'balanced:leaning']],
  ['year-border+leaning', ['border:day-year-root', 'balanced:leaning']],
  ['border+leaning+bigeop', ['border:day-root', 'balanced:leaning', 'borderOutput:bigeop']],
  [
    'border+leaning+bigeop-wealth',
    ['border:day-root', 'balanced:leaning', 'borderOutput:bigeop-wealth'],
  ],
]);

/** 기본값 후보: 일치가 줄지 않은 옵션과 AI 자문 교차 검증(2026-12-25) 합의안을 함께 켠 조합 */
const CANDIDATES = [
  'main-first',
  'rok-officer',
  'border:day-root',
  'balanced:leaning',
  'borderOutput:bigeop',
  'boundRoots',
  'falseFollow',
  'jeonwang:no-wealth',
];

/** 판단 수: 고전은 원문 판단 수, Q3는 다수 의견이 있는 명조 수 */
const TOTALS = {
  classical: { strength: 87, gyeokguk: 63, yongsin: 145, huisin: 8, gisin: 7 },
  panel: { strength: 24, gyeokguk: 22, yongsin: 22, huisin: 21, gisin: 22 },
} as const;

/** 2026-12-25 측정 (시점 모름). 기본: 고전 T3.10 기준선, Q3 T3.11 1차 기록 */
const MEASURED: Readonly<Record<string, { classical: Counts; panel: Counts }>> = {
  base: {
    classical: { strength: 67, gyeokguk: 39, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 1 },
  },
  'officer-first': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 65, huisin: 1, gisin: 0 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 15, huisin: 5, gisin: 2 },
  },
  'rok-officer': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 4, gisin: 2 },
  },
  'main-first': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 1 },
  },
  'border:day-root': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 20, gyeokguk: 21, yongsin: 13, huisin: 2, gisin: 1 },
  },
  'border:day-year-root': {
    classical: { strength: 68, gyeokguk: 39, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 20, gyeokguk: 21, yongsin: 13, huisin: 2, gisin: 1 },
  },
  'balanced:leaning': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 74, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 2 },
  },
  // 경계 식상격 설정은 hold(기본)에서는 아무것도 바꾸지 않는다
  'borderOutput:bigeop': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 1 },
  },
  'borderOutput:bigeop-wealth': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 1 },
  },
  boundRoots: {
    classical: { strength: 67, gyeokguk: 39, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 22, yongsin: 14, huisin: 2, gisin: 1 },
  },
  falseFollow: {
    classical: { strength: 67, gyeokguk: 41, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 1 },
  },
  'followChild:wealth': {
    classical: { strength: 67, gyeokguk: 38, yongsin: 68, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 13, huisin: 2, gisin: 1 },
  },
  'followStrong:ratio': {
    classical: { strength: 67, gyeokguk: 37, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 1 },
  },
  'hwagi:strict': {
    classical: { strength: 67, gyeokguk: 33, yongsin: 70, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 2 },
  },
  'jeonwang:no-wealth': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 70, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 2 },
  },
};

/** 함께 켠 조합 측정 */
const MEASURED_COMBINATIONS: Readonly<Record<string, { classical: Counts; panel: Counts }>> = {
  'border+leaning': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 74, huisin: 2, gisin: 1 },
    panel: { strength: 20, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 2 },
  },
  'year-border+leaning': {
    classical: { strength: 68, gyeokguk: 39, yongsin: 74, huisin: 2, gisin: 1 },
    panel: { strength: 20, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 2 },
  },
  'border+leaning+bigeop': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 78, huisin: 2, gisin: 1 },
    panel: { strength: 20, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 2 },
  },
  'border+leaning+bigeop-wealth': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 80, huisin: 3, gisin: 1 },
    panel: { strength: 20, gyeokguk: 21, yongsin: 14, huisin: 3, gisin: 2 },
  },
};

/** 후보 조합 측정 */
const MEASURED_CANDIDATES = {
  classical: { strength: 67, gyeokguk: 43, yongsin: 79, huisin: 2, gisin: 1 },
  panel: { strength: 20, gyeokguk: 22, yongsin: 14, huisin: 4, gisin: 4 },
};

/** 조후 급으로 표시된 명조의 용신 판단: 억부·조후 각각과 맞는 수 */
const MEASURED_URGENT = {
  classical: { charts: 22, judged: 8, eokbu: 3, johu: 2, neither: 5 },
  panel: { charts: 2, judged: 2, eokbu: 0, johu: 1, neither: 1 },
};

const { charts, judgments } = loadClassicalCharts();
const panelRows = readPanel();
const sheets = q3SheetCases();

/** 항목별로 센다 */
function countBy(count: (item: Item) => number): Counts {
  return Object.fromEntries(ITEMS.map((item) => [item, count(item)])) as Record<Item, number>;
}

/** 다수 의견 묶음 (갈리면 undefined) */
function majorityFor(sheetId: string, item: StructureJudgmentKind): string | undefined {
  return majorityOf(panelClassesOf(panelRows, sheetId, item));
}

/** 고전 대조·Q3 1차 대조의 항목별 일치 수 */
function measure(profile: SchoolProfileDocument): { classical: Counts; panel: Counts } {
  const summary = summarizeBaseline(classicalBaseline(charts, judgments, profile));
  const judged = sheets.map((sheet) => ({
    sheetId: sheet.sheetId,
    judgment: profileJudgmentOf(sheet.pillars, profile),
  }));
  const panelMatched = (item: Item) =>
    judged.filter(({ sheetId, judgment }) => {
      const majority = majorityFor(sheetId, item);
      return majority !== undefined && engineHolds(judgment, item, majority);
    }).length;
  return {
    classical: countBy((item) => summary.find((row) => row.item === item)?.matched ?? 0),
    panel: countBy(panelMatched),
  };
}

/** 여러 옵션을 차례로 켠 프로파일 */
function profileOf(...names: readonly string[]): SchoolProfileDocument {
  return names.reduce(
    (profile, name) => OPTIONS.get(name)?.(profile) ?? profile,
    getSchoolProfile(),
  );
}

/** 용신 판단 하나가 억부·조후와 맞는지 센다 */
function urgentTally(cases: readonly { judgment: ProfileJudgment; value: string }[]) {
  const outcomes = cases.map(({ judgment, value }) => structureOutcome(judgment, 'yongsin', value));
  const has = (method: string) =>
    outcomes.filter((outcome) => outcome.methods.some((item) => item === method)).length;
  return {
    judged: outcomes.length,
    eokbu: has('eokbu'),
    johu: has('johu'),
    neither: outcomes.filter((outcome) => outcome.methods.length === 0).length,
  };
}

/** 조후 급 명조의 용신 판단 (고전: 원문 용신, Q3: 다수 의견) */
function urgentMeasured() {
  const base = getSchoolProfile();
  const urgent = (pillars: Parameters<typeof johuUrgentOf>[0]) =>
    johuUrgentOf(pillars, DEFAULT_HIDDEN_STEMS_VARIANT);
  const classicalIds = [...charts].filter(([, pillars]) => urgent(pillars)).map(([id]) => id);
  const classicalCases = judgments
    .filter((row) => row.item === 'yongsin' && classicalIds.includes(row.caseId))
    .flatMap((row) => {
      const pillars = charts.get(row.caseId);
      return pillars === undefined
        ? []
        : [{ judgment: profileJudgmentOf(pillars, base), value: row.value }];
    });
  const urgentSheets = sheets.filter((sheet) => urgent(sheet.pillars));
  const panelCases = urgentSheets.flatMap((sheet) => {
    const value = majorityFor(sheet.sheetId, 'yongsin');
    return value === undefined ? [] : [{ judgment: profileJudgmentOf(sheet.pillars, base), value }];
  });
  return {
    classical: { charts: classicalIds.length, ...urgentTally(classicalCases) },
    panel: { charts: urgentSheets.length, ...urgentTally(panelCases) },
  };
}

describe('억부·특수 구조 규칙 옵션 측정 (T4.4)', () => {
  const measured = Object.fromEntries(
    [...OPTIONS.keys()].map((name) => [name, measure(profileOf(name))]),
  );

  it('옵션마다 고전·Q3 항목별 일치 수가 기록과 같다', () => {
    expect(measured).toEqual(MEASURED);
  });

  it('함께 켜야 뜻이 있는 조합의 일치 수가 기록과 같다', () => {
    const combined = Object.fromEntries(
      [...COMBINATIONS].map(([name, names]) => [name, measure(profileOf(...names))]),
    );
    expect(combined).toEqual(MEASURED_COMBINATIONS);
  });

  it('판단 수 (분모)', () => {
    const summary = summarizeBaseline(classicalBaseline(charts, judgments, getSchoolProfile()));
    const panelTotal = (item: Item) =>
      sheets.filter((sheet) => majorityFor(sheet.sheetId, item) !== undefined).length;
    expect({
      classical: countBy((item) => summary.find((row) => row.item === item)?.total ?? 0),
      panel: countBy(panelTotal),
    }).toEqual(TOTALS);
  });

  it('후보는 혼자, 또는 함께 켜야 하는 조합으로 기본보다 어느 항목도 줄지 않은 옵션이다', () => {
    const base = MEASURED.base;
    const notWorse = (counts: { classical: Counts; panel: Counts }) =>
      ITEMS.every(
        (item) =>
          base !== undefined &&
          counts.classical[item] >= base.classical[item] &&
          counts.panel[item] >= base.panel[item],
      );
    const singles = Object.entries(MEASURED)
      .filter(([name, counts]) => name !== 'base' && notWorse(counts))
      .map(([name]) => name);
    expect(singles).toEqual([
      'rok-officer',
      'main-first',
      'balanced:leaning',
      'borderOutput:bigeop',
      'borderOutput:bigeop-wealth',
      'boundRoots',
      'falseFollow',
      'jeonwang:no-wealth',
    ]);
    expect(Object.values(MEASURED_COMBINATIONS).every(notWorse)).toBe(true);
    // 경계 보정(day-root)은 혼자면 Q3 용신이 하나 줄지만 leaning과 함께면 줄지 않는다.
    // 재성 단계(bigeop-wealth)·연지 보정(day-year-root)은 자문 합의에서 옵션으로 남겼다.
    const paired = new Set(['border:day-root']);
    expect(CANDIDATES.every((name) => singles.includes(name) || paired.has(name))).toBe(true);
    expect(CANDIDATES).not.toContain('borderOutput:bigeop-wealth');
  });

  it('후보를 함께 켠 조합의 일치 수가 기록과 같다', () => {
    expect(measure(profileOf(...CANDIDATES))).toEqual(MEASURED_CANDIDATES);
  });

  it('조후 급 명조에서 원문·다수 의견 용신이 억부·조후와 맞는 수', () => {
    expect(urgentMeasured()).toEqual(MEASURED_URGENT);
  });
});
