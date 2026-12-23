/**
 * 예제 명조 테스트셋 대조 (T2.2): data/reference/textbook-charts 전체를 analyzeChart로 계산해
 * 원문 판단과 맞춘다. 기본 프로파일과 다른 판단은 알려진 차이 목록에 있어야 하고,
 * 학파 차이는 해당 표 변형으로 재현되어야 한다 (docs/tasks/T2.2-chart-textbook-check.md).
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  getSchoolProfile,
  listSchoolProfiles,
  parseChartJudgmentItem,
  type ProfileTableVariants,
} from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { analyzeChart, DEFAULT_TABLE_VARIANTS } from './analyze';
import { judgmentOutcome } from './judgment-match';

const DATASET_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/textbook-charts',
);

/** CSV를 헤더 이름으로 읽는다 (data/reference/README.md 3절: 따옴표 없는 단순 CSV) */
function readCsv(name: string): Map<string, string>[] {
  const [header = '', ...rows] = readFileSync(join(DATASET_DIR, name), 'utf8').trim().split('\n');
  const columns = header.split(',');
  return rows.map((row) => {
    const cells = row.split(',');
    return new Map(columns.map((column, index) => [column, cells[index] ?? '']));
  });
}

/** 간지 두 글자 → 간지 */
function g(text: string): Ganji {
  const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 판단 한 행 */
interface Judgment {
  key: string;
  caseId: string;
  item: string;
  value: string;
}

const CHARTS = new Map(
  readCsv('charts.csv').map((row): [string, FourPillars] => {
    const hour = row.get('hourPillar') ?? '';
    const pillars = {
      year: g(row.get('yearPillar') ?? ''),
      month: g(row.get('monthPillar') ?? ''),
      day: g(row.get('dayPillar') ?? ''),
      hour: hour === '' ? null : g(hour),
    };
    return [row.get('caseId') ?? '', pillars];
  }),
);

const JUDGMENTS: Judgment[] = readCsv('judgments.csv').map((row) => {
  const caseId = row.get('caseId') ?? '';
  const item = row.get('item') ?? '';
  const value = row.get('value') ?? '';
  return { key: `${caseId}|${item}|${value}`, caseId, item, value };
});

/** 기본 프로파일과 다르다고 확인한 판단. variants가 있으면 그 표 변형으로 재현된다 */
const KNOWN_DIFFERENCES: readonly {
  key: string;
  cause: 'school' | 'source-wording';
  variants?: Partial<ProfileTableVariants>;
}[] = [
  // 『三命通會』 「日禄歸時」 例9 戊坐申自生: 토의 장생을 申에 두는 수토동궁 (고법 삼명학)
  {
    key: 'dv-d29-040|twelveStage.day|jangsaeng',
    cause: 'school',
    variants: { 'twelve-stages': 'yin-reverse-water-earth' },
  },
  // 『三命通會』 「建禄不富」 例3 日主坐刃: 음간 己에도 양인(祿前一辰 未)을 둔다
  {
    key: 'dv-d29-057|sinsal.yangin|dayBranch',
    cause: 'school',
    variants: { 'sinsal-yangin': 'all-stems' },
  },
  // 『淵海子平大全』 「論傷官」 例1 丑戌本為傷官: 丁에게 丑(정기 己)은 식신. 식상을 傷官으로 묶어 부름
  { key: 'dv-d14-001|tenGod.monthBranch|sanggwan', cause: 'source-wording' },
];

/** 표 변형으로 전체를 대조해 다른 판단의 키를 모은다 */
function mismatches(variants: ProfileTableVariants): string[] {
  const analyses = new Map(
    [...CHARTS].map(([caseId, pillars]) => [caseId, analyzeChart(pillars, variants)]),
  );
  return JUDGMENTS.filter((judgment) => {
    const analysis = analyses.get(judgment.caseId);
    if (analysis === undefined) throw new Error(`명조 없음: ${judgment.caseId}`);
    return !judgmentOutcome(analysis, judgment.item, judgment.value).holds;
  }).map((judgment) => judgment.key);
}

/** 판단 종류별 (전체, 일치) 수 */
function matchCountsByKind(missed: readonly string[]): Record<string, [number, number]> {
  const counts: Record<string, [number, number]> = {};
  for (const judgment of JUDGMENTS) {
    const kind = parseChartJudgmentItem(judgment.item)?.kind ?? 'unknown';
    const [total, matched] = counts[kind] ?? [0, 0];
    counts[kind] = [total + 1, matched + (missed.includes(judgment.key) ? 0 : 1)];
  }
  return counts;
}

describe('예제 명조 테스트셋 대조 (T2.2)', () => {
  it('테스트셋: 명조 86개, 판단 203건', () => {
    expect(CHARTS.size).toBe(86);
    expect(JUDGMENTS).toHaveLength(203);
  });

  it('기본 프로파일: 알려진 차이 3건 말고는 모두 일치한다', () => {
    expect(mismatches(DEFAULT_TABLE_VARIANTS).sort()).toEqual(
      KNOWN_DIFFERENCES.map((item) => item.key).sort(),
    );
  });

  it('항목별 일치 수 (전체, 일치)', () => {
    expect(matchCountsByKind(mismatches(DEFAULT_TABLE_VARIANTS))).toEqual({
      tenGod: [107, 106],
      branchRelation: [16, 16],
      hiddenStem: [19, 19],
      twelveStage: [28, 27],
      stemRelation: [7, 7],
      branchGroup: [4, 4],
      sinsal: [22, 21],
    });
  });

  it('학파 차이는 해당 표 변형으로 재현된다', () => {
    for (const difference of KNOWN_DIFFERENCES.filter((item) => item.cause === 'school')) {
      const variants = { ...DEFAULT_TABLE_VARIANTS, ...difference.variants };
      expect(mismatches(variants), difference.key).not.toContain(difference.key);
    }
  });

  it('표 변형 하나만 바꿨을 때 다른 판단 수: 수토동궁은 1건을 맞추고 6건을 어긋낸다', () => {
    const counts = Object.fromEntries(
      (
        [
          ['twelve-stages', 'yin-reverse-water-earth'],
          ['twelve-stages', 'same-birth-death'],
          ['sinsal-yangin', 'all-stems'],
          ['hidden-stems', 'yeonhae-japyeong'],
          ['branch-destructions', 'sammyeong-tonghoe'],
        ] as const
      ).map(([table, variant]) => [
        `${table}:${variant}`,
        mismatches({ ...DEFAULT_TABLE_VARIANTS, [table]: variant }).length,
      ]),
    );
    // 수토동궁: 『三命通會』의 戊·己 건록(巳·午) 5건과 『淵海子平大全』 「論小兒」의 戊 장생(寅)이 어긋난다
    expect(counts).toEqual({
      'twelve-stages:yin-reverse-water-earth': 8,
      'twelve-stages:same-birth-death': 9,
      'sinsal-yangin:all-stems': 2,
      'hidden-stems:yeonhae-japyeong': 3,
      'branch-destructions:sammyeong-tonghoe': 3,
    });
  });

  it('학파 프로파일마다 다른 판단: 기본·사령파 모두 알려진 차이 3건', () => {
    const known = KNOWN_DIFFERENCES.map((item) => item.key).sort();
    for (const profile of listSchoolProfiles()) {
      const missed = mismatches(getSchoolProfile(profile.id).tableVariants).sort();
      expect(missed, profile.id).toEqual(known);
    }
  });
});
