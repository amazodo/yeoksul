import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';

import {
  isValidChartJudgmentValue,
  parseChartJudgmentItem,
  positionsOfJudgment,
} from '../schema/chart-judgments';
import { referenceDatasetMetaSchema } from '../schema/reference-dataset';
import { checkChartCases, expectedHourStem, expectedMonthStem } from './reference-charts';

const KNOWN_SOURCE_IDS = new Set(['DV-D29', 'DV-D14']);
const SHA = 'a'.repeat(64);

const META = referenceDatasetMetaSchema.parse(
  parse(`
kind: referenceDataset
id: charts-sample
title: 예시
purpose: 검사기 테스트
status: collected
collection: { method: manual, procedure: 예시, collectedAt: 2026-12-23 }
coverage: 예시
license: 예시
tables:
  - name: charts
    description: 명조
    columns:
      - { name: caseId, type: text, description: 사례 }
      - { name: source, type: source-id, description: 자료 }
      - { name: yearPillar, type: ganji, description: 연주 }
      - { name: monthPillar, type: ganji, description: 월주 }
      - { name: dayPillar, type: ganji, description: 일주 }
      - { name: hourPillar, type: ganji, description: 시주, optional: true }
  - name: judgments
    description: 판단
    columns:
      - { name: caseId, type: text, description: 사례 }
      - { name: item, type: text, description: 항목 }
      - { name: value, type: text, description: 값 }
files:
  - { path: charts.csv, table: charts, rows: 2, sha256: ${SHA} }
  - { path: judgments.csv, table: judgments, rows: 1, sha256: ${SHA} }
sources: [DV-D29]
`),
);

const CHARTS_HEADER = 'caseId,source,yearPillar,monthPillar,dayPillar,hourPillar';
const VALID_CHARTS = `${CHARTS_HEADER}\nc1,DV-D29,壬申,壬子,戊午,乙卯\nc2,DV-D14,庚申,甲申,甲申,\n`;

/** 두 표를 검사하고 메시지만 돌려준다 */
function check(charts: string, judgments: string): string[] {
  const files = [
    { path: 'charts.csv', text: charts },
    { path: 'judgments.csv', text: `caseId,item,value\n${judgments}` },
  ];
  return checkChartCases(
    { displayPath: 'data/reference/sample', files },
    META,
    KNOWN_SOURCE_IDS,
  ).map((issue) => `${issue.path} ${issue.message}`);
}

describe('둔법', () => {
  it('오호둔: 연간과 월지로 월간을 구한다', () => {
    expect(expectedMonthStem('甲', '寅')).toBe('丙');
    expect(expectedMonthStem('戊', '子')).toBe('甲');
    expect(expectedMonthStem('癸', '丑')).toBe('乙');
    expect(expectedMonthStem('X', '寅')).toBeUndefined();
  });

  it('오서둔: 일간과 시지로 시간을 구한다', () => {
    expect(expectedHourStem('甲', '子')).toBe('甲');
    expect(expectedHourStem('丙', '午')).toBe('甲');
    expect(expectedHourStem('戊', '亥')).toBe('癸');
  });
});

describe('판단 어휘', () => {
  it('항목 코드를 풀고 어휘에 없는 코드는 거른다', () => {
    expect(parseChartJudgmentItem('tenGod.monthStem')).toEqual({
      kind: 'tenGod',
      slot: 'monthStem',
    });
    expect(parseChartJudgmentItem('branchRelation.day-hour')).toEqual({
      kind: 'branchRelation',
      positions: ['day', 'hour'],
    });
    expect(parseChartJudgmentItem('branchGroup')).toEqual({ kind: 'branchGroup' });
    for (const code of [
      'tenGod.dayStem',
      'stemRelation.hour-day',
      'sinsal.none',
      'twelveStage',
      'x.y',
    ]) {
      expect(parseChartJudgmentItem(code)).toBeUndefined();
    }
  });

  it('항목마다 쓸 수 있는 값과 가리키는 기둥', () => {
    const tenGod = parseChartJudgmentItem('tenGod.hourBranch');
    const group = parseChartJudgmentItem('branchGroup');
    const sinsal = parseChartJudgmentItem('sinsal.yangin');
    const gongmang = parseChartJudgmentItem('gongmang.day');
    if (!tenGod || !group || !sinsal || !gongmang) throw new Error('코드를 풀지 못함');
    expect(isValidChartJudgmentValue(tenGod, 'inseong')).toBe(true);
    expect(isValidChartJudgmentValue(tenGod, '印')).toBe(false);
    expect(isValidChartJudgmentValue(group, 'three-combination.fire')).toBe(true);
    expect(isValidChartJudgmentValue(group, 'half-combination.fire')).toBe(false);
    expect(isValidChartJudgmentValue(gongmang, '戌亥')).toBe(true);
    expect(isValidChartJudgmentValue(gongmang, '戌戌')).toBe(false);
    expect(positionsOfJudgment(tenGod, 'inseong')).toEqual(['hour']);
    expect(positionsOfJudgment(sinsal, 'dayPillar')).toEqual(['day']);
  });

  it('강약·격국·용신 판단 (T3.2): 대상 없는 코드, 값 어휘, 판단 보류', () => {
    expect(parseChartJudgmentItem('strength')).toEqual({ kind: 'strength' });
    expect(parseChartJudgmentItem('gisin')).toEqual({ kind: 'gisin' });
    expect(parseChartJudgmentItem('yongsin.day')).toBeUndefined();
    const strength = parseChartJudgmentItem('strength');
    const gyeokguk = parseChartJudgmentItem('gyeokguk');
    const yongsin = parseChartJudgmentItem('yongsin');
    if (!strength || !gyeokguk || !yongsin) throw new Error('코드를 풀지 못함');
    expect(isValidChartJudgmentValue(strength, 'extreme-weak')).toBe(true);
    expect(isValidChartJudgmentValue(strength, 'fire')).toBe(false);
    for (const value of ['jeonggwan', 'siksang', 'jongsal', 'hwagi.earth', 'jeonwang.fire']) {
      expect(isValidChartJudgmentValue(gyeokguk, value)).toBe(true);
    }
    expect(isValidChartJudgmentValue(gyeokguk, 'hwagi')).toBe(false);
    expect(isValidChartJudgmentValue(yongsin, '丙')).toBe(true);
    expect(isValidChartJudgmentValue(yongsin, 'water')).toBe(true);
    expect(isValidChartJudgmentValue(yongsin, '子')).toBe(false);
    for (const item of [strength, gyeokguk, yongsin]) {
      expect(isValidChartJudgmentValue(item, 'undecided')).toBe(true);
    }
    expect(positionsOfJudgment(yongsin, '丙')).toEqual([]);
  });
});

describe('checkChartCases', () => {
  it('맞는 명조·판단은 오류가 없다', () => {
    const judgments =
      'c1,sinsal.yangin,dayBranch\nc1,tenGod.hourStem,jeonggwan\nc2,tenGod.yearStem,pyeongwan\n';
    expect(check(VALID_CHARTS, judgments)).toEqual([]);
  });

  it('사례 ID 중복·목록에 없는 자료·둔법 불일치를 잡는다', () => {
    const charts = `${CHARTS_HEADER}\nc1,DV-D29,壬寅,壬辰,丙申,癸巳\nc1,SJ-B99,丁未,丁未,丙午,丙午\n`;
    expect(check(charts, '')).toEqual([
      'line 2 월주가 오호둔과 맞지 않습니다 (壬년 辰월은 甲辰)',
      "line 3 사례 ID가 겹칩니다: 'c1'",
      "line 3 resource/ 목록에 없는 자료 ID입니다: 'SJ-B99'",
      'line 3 시주가 오서둔과 맞지 않습니다 (丙일 午시는 甲午)',
    ]);
  });

  it('판단의 사례·항목·값·시주 유무·중복을 잡는다', () => {
    const judgments = [
      'c9,tenGod.yearStem,pyeongwan',
      'c1,tenGod.dayStem,bigyeon',
      'c1,twelveStage.day,prosperous',
      'c2,twelveStage.hour,geollok',
      'c1,hiddenStem.day,丁',
      'c1,hiddenStem.day,丁',
    ].join('\n');
    expect(check(VALID_CHARTS, judgments)).toEqual([
      "line 2 명조 표에 없는 사례 ID입니다: 'c9'",
      "line 3 판단 항목 어휘에 없는 코드입니다: 'tenGod.dayStem'",
      "line 4 'twelveStage.day'에 쓸 수 없는 값입니다: 'prosperous'",
      "line 5 시주가 없는 명조에 시주 판단이 있습니다: 'twelveStage.hour'",
      "line 7 같은 판단이 겹칩니다: 'c1|hiddenStem.day|丁'",
    ]);
  });

  it('출처 열이 비면 자료 ID를 보지 않고, 판정자 열이 있으면 판정자마다 겹침을 센다 (T3.11)', () => {
    const charts = `${CHARTS_HEADER}\nc1,,壬申,壬子,戊午,乙卯\n`;
    const files = [
      { path: 'charts.csv', text: charts },
      {
        path: 'judgments.csv',
        text: 'caseId,expert,item,value\nc1,p1,strength,strong\nc1,p2,strength,strong\nc1,p1,strength,strong\n',
      },
    ];
    const messages = checkChartCases(
      { displayPath: 'data/reference/sample', files },
      META,
      KNOWN_SOURCE_IDS,
    ).map((issue) => `${issue.path} ${issue.message}`);
    expect(messages).toEqual(["line 4 같은 판단이 겹칩니다: 'c1|p1|strength|strong'"]);
  });
});
