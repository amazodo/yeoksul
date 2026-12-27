/**
 * 억부·특수 구조 규칙 옵션 측정 (T4.4): 기본 프로파일에서 옵션을 하나씩 켜고
 * 고전 대조(T3.10)와 Q3 1차 대조(T3.11)의 항목별 일치 수를 다시 잰다.
 * 기준은 T4.4 측정 때의 기본 프로파일(T7.4 이전 기본값)이다. 기본값은 T7.4에서 바꿨고,
 * rok-officer·jeonwang:no-wealth의 조건도 T7.4에서 AI 모의 검수대로 고쳤다 (docs/tasks/T4.4-rule-calibration.md, docs/tasks/T7.4-defaults.md).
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
import { preReviewProfile } from './pre-review-options.fixture';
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
  // T7.4에서 정관·편관 두 행으로 고침 (RV-005). 고치기 전: Q3 용신 14, 희신 4
  'rok-officer': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 71, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 15, huisin: 5, gisin: 2 },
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
  // T7.4에서 '식상이 없을 때만'으로 좁힘 (RV-011). 고치기 전: 고전 용신 70, Q3 기신 2 (dv-d33-006 등은 식상이 있다)
  'jeonwang:no-wealth': {
    classical: { strength: 67, gyeokguk: 39, yongsin: 69, huisin: 2, gisin: 1 },
    panel: { strength: 19, gyeokguk: 21, yongsin: 14, huisin: 2, gisin: 1 },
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

/** 후보 조합 측정 (T7.4 규칙 고침 뒤. 고치기 전: 고전 용신 79, Q3 용신 14·희신 4·기신 4) */
const MEASURED_CANDIDATES = {
  classical: { strength: 67, gyeokguk: 43, yongsin: 78, huisin: 2, gisin: 1 },
  panel: { strength: 20, gyeokguk: 22, yongsin: 15, huisin: 5, gisin: 3 },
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
    preReviewProfile(),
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
  const base = preReviewProfile();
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
    const summary = summarizeBaseline(classicalBaseline(charts, judgments, preReviewProfile()));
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

/** 지금 기본값(T7.4·T8.3)에서 옵션 하나를 되돌리거나(−) 켠(+) 프로파일 */
const DEFAULT_PATCHES: ReadonlyMap<string, ProfilePatch> = new Map<string, ProfilePatch>([
  ['default', (base) => base],
  ['-controls-yongsin', variant('yongsin-roles', 'hansin-example')],
  ['-month', yongsinSetting({ diseaseHuisin: 'keep' })],
  ['-main-first', variant('gyeokguk-selection', 'combination-first')],
  ['-rok-officer', variant('eokbu-yongsin', 'output-first')],
  ['-day-root', strengthBorder('none')],
  ['-leaning', yongsinSetting({ balanced: 'hold' })],
  ['-bigeop', yongsinSetting({ borderOutput: 'keep' })],
  ['-falseFollow', special({ falseFollow: false })],
  ['-no-wealth', special({ jeonwang: 'basic' })],
  ['-jeonwang-output', special({ jeonwangYongsin: 'hold' })],
  ['-tentative', special({ heldYongsin: 'hold' })],
  ['+boundRoots', special({ boundRoots: true })],
  ['+followChild:wealth', special({ followChild: 'wealth' })],
  ['+followChild:ratio-month', special({ followChild: 'ratio-month' })],
  ['+day-year-root', strengthBorder('day-year-root')],
  ['+bigeop-wealth', yongsinSetting({ borderOutput: 'bigeop-wealth' })],
  ['+noon-earth', strengthSetting({ roots: 'noon-earth' })],
  ['+combinations:full', strengthSetting({ combinations: 'full' })],
  ['+combinations:full-half', strengthSetting({ combinations: 'full-half' })],
]);

/** 표 변형 하나만 바꾼다 */
function variant(
  table: 'yongsin-roles' | 'gyeokguk-selection' | 'eokbu-yongsin',
  value: string,
): ProfilePatch {
  return (base) => ({ ...base, tableVariants: { ...base.tableVariants, [table]: value } });
}

/** 용신 설정 하나만 바꾼다 */
function yongsinSetting(
  patch: Partial<SchoolProfileDocument['settings']['yongsin']>,
): ProfilePatch {
  return (base) => ({
    ...base,
    settings: { ...base.settings, yongsin: { ...base.settings.yongsin, ...patch } },
  });
}

/** 강약 설정 하나만 바꾼다 */
function strengthSetting(
  patch: Partial<SchoolProfileDocument['settings']['strength']>,
): ProfilePatch {
  return (base) => ({
    ...base,
    settings: { ...base.settings, strength: { ...base.settings.strength, ...patch } },
  });
}

/** 강약 경계 보정만 바꾼다 */
function strengthBorder(
  border: SchoolProfileDocument['settings']['strength']['border'],
): ProfilePatch {
  return strengthSetting({ border });
}

/**
 * 2026-12-27 측정 (T8.3, 시점 모름): 고전 [강약 격국 용신 희신 기신] | Q3 [같은 순서].
 * T7.4 기본값(2026-12-26)은 고전 [67 41 78 3 4] | Q3 [20 21 15 8 10]이었다. T8.3에서 전왕 순세 용신을 켜고
 * (−jeonwang-output이 T7.4 값), 편관 줄 통근을 합에 묶이지 않은 뿌리로 바꾸고, 월겁 단계를 투간 여기 뒤로 옮겼다
 * (뒤 둘은 고전·Q3 수가 같다. 2차 블라인드는 panel-2.test.ts). +noon-earth·+combinations·+ratio-month는
 * 2차 판정자 넷 중 셋이 바꾸자고 했지만 고전 항목이 줄어 옵션으로만 둔다 (docs/tasks/T8.3-yongsin-errors.md)
 * T9.1에서 식신제살 행과 보류한 사주의 잠정 용신을 넣어 고전 용신이 79 → 89가 됐다. 잠정을 빼면(−tentative, 확정 답만) 80이다
 * (docs/tasks/T9.1-yongsin-tentative.md). 희신·기신은 잠정 값을 세지 않는다
 */
const MEASURED_DEFAULT: Readonly<Record<string, { classical: Counts; panel: Counts }>> = {
  default: counts([67, 41, 89, 3, 5], [20, 21, 15, 8, 11]),
  '-controls-yongsin': counts([67, 41, 89, 3, 1], [20, 21, 15, 8, 3]),
  '-month': counts([67, 41, 89, 2, 5], [20, 21, 15, 5, 11]),
  '-main-first': counts([67, 41, 89, 3, 5], [20, 21, 15, 8, 11]),
  '-rok-officer': counts([67, 41, 86, 3, 5], [20, 21, 14, 8, 8]),
  '-day-root': counts([67, 41, 86, 3, 5], [19, 21, 15, 8, 11]),
  '-leaning': counts([67, 41, 79, 3, 3], [20, 21, 14, 8, 10]),
  '-bigeop': counts([67, 41, 85, 3, 4], [20, 21, 15, 8, 11]),
  '-falseFollow': counts([67, 39, 89, 3, 5], [20, 21, 15, 8, 11]),
  '-no-wealth': counts([67, 41, 89, 3, 5], [20, 21, 15, 8, 11]),
  '-jeonwang-output': counts([67, 41, 88, 3, 4], [20, 21, 15, 8, 10]),
  '-tentative': counts([67, 41, 80, 3, 5], [20, 21, 15, 8, 11]),
  '+boundRoots': counts([67, 43, 89, 3, 5], [20, 22, 15, 8, 11]),
  '+followChild:wealth': counts([67, 40, 89, 3, 5], [20, 21, 15, 8, 10]),
  '+followChild:ratio-month': counts([67, 40, 89, 3, 5], [20, 21, 15, 8, 11]),
  '+day-year-root': counts([68, 41, 89, 3, 5], [20, 21, 15, 8, 11]),
  '+bigeop-wealth': counts([67, 41, 91, 3, 5], [20, 21, 15, 9, 11]),
  '+noon-earth': counts([67, 40, 90, 3, 5], [20, 21, 15, 8, 11]),
  '+combinations:full': counts([66, 42, 87, 3, 4], [20, 21, 15, 8, 11]),
  '+combinations:full-half': counts([66, 42, 87, 3, 4], [20, 22, 15, 8, 11]),
};

/** 항목 순서대로 적은 수 → 항목별 수 */
function counts(classical: readonly number[], panel: readonly number[]) {
  const of = (values: readonly number[]) => countBy((item) => values[ITEMS.indexOf(item)] ?? 0);
  return { classical: of(classical), panel: of(panel) };
}

/** 앞 수가 뒤 수보다 어느 항목도 작지 않은지 */
function notBelow(
  a: { classical: Counts; panel: Counts },
  b: { classical: Counts; panel: Counts } | undefined,
): boolean {
  return ITEMS.every(
    (item) =>
      b !== undefined && a.classical[item] >= b.classical[item] && a.panel[item] >= b.panel[item],
  );
}

describe('기본값 측정 (T7.4·T8.3 자문 전 기본값)', () => {
  const measured = Object.fromEntries(
    [...DEFAULT_PATCHES].map(([name, patch]) => [name, measure(patch(getSchoolProfile()))]),
  );

  it('기본값과 옵션 하나씩 되돌리거나 켠 일치 수가 기록과 같다', () => {
    expect(measured).toEqual(MEASURED_DEFAULT);
  });

  it('T7.4 이전 기본값(T4.4 기본)보다 어느 항목도 줄지 않았다', () => {
    expect(notBelow(MEASURED_DEFAULT.default ?? counts([], []), MEASURED.base)).toBe(true);
  });

  it('채택한 옵션은 하나만 되돌려도 어느 항목도 늘지 않는다', () => {
    const reverted = Object.entries(MEASURED_DEFAULT).filter(([name]) => name.startsWith('-'));
    for (const [, value] of reverted)
      expect(notBelow(MEASURED_DEFAULT.default ?? value, value)).toBe(true);
  });
});
