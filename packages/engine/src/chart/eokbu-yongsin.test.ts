/**
 * 억부 용신 (T3.4): 손으로 계산한 대표 사례와, 고전 명조 용신 판단 대조의 회귀 검사.
 * 일치율 기준선은 T3.10에서 정식으로 기록한다 (docs/tasks/T3.4-eokbu-yongsin.md).
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { type FiveElement } from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';
import { describe, expect, it } from 'vitest';

import { stemAttributes } from '../ganji/attributes';
import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { eokbuYongsin, type EokbuYongsin } from './eokbu-yongsin';
import { analyzeStrength } from './strength';

/** 간지 두 글자 → 간지 */
function g(text: string): Ganji {
  const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 네 기둥 (시주 빈 문자열이면 모름) */
function chart(year: string, month: string, day: string, hour: string): FourPillars {
  return { year: g(year), month: g(month), day: g(day), hour: hour === '' ? null : g(hour) };
}

/** 역할 → 오행 */
function roleElements(result: EokbuYongsin): Record<string, FiveElement> {
  return Object.fromEntries(result.roles.map((item) => [item.role, item.element]));
}

/** 기둥 네 개로 억부 용신 */
function yongsinOf(...pillars: [string, string, string, string]): EokbuYongsin {
  return eokbuYongsin(analyzeStrength(chart(...pillars)));
}

describe('대표 사례 (손 계산)', () => {
  it('신약·관살이 가장 셈 → 인성: 甲 일간 乙丑 甲申 甲申 辛未', () => {
    // 관성 辛 1 + 申 2×2 + 申 2 = 7, 재성 丑 2 + 未 2 = 4 → 관성
    const result = yongsinOf('乙丑', '甲申', '甲申', '辛未');
    expect(result.rule?.id).toBe('weak-official');
    expect(result.dominant).toBe('gwanseong');
    expect(roleElements(result)).toEqual({
      yongsin: 'water',
      huisin: 'metal',
      gisin: 'fire',
      gusin: 'earth',
      hansin: 'wood',
    });
    expect(result.roles.find((item) => item.role === 'yongsin')?.inChart).toBe(false);
  });

  it('신약·재성이 가장 셈 → 비겁: 甲 일간 戊辰 戊戌 甲辰 戊辰', () => {
    const result = yongsinOf('戊辰', '戊戌', '甲辰', '戊辰');
    expect(result.rule?.id).toBe('weak-wealth');
    expect(roleElements(result)).toMatchObject({
      yongsin: 'wood',
      huisin: 'water',
      gisin: 'earth',
    });
  });

  it('신강·인성이 비겁보다 셈 → 재성: 甲 일간 壬子 壬子 甲子 甲子', () => {
    // 인성 壬 2 + 子 2+4+2+2 = 12, 비겁 甲 1
    const result = yongsinOf('壬子', '壬子', '甲子', '甲子');
    expect(result.rule?.id).toBe('strong-resource');
    expect(roleElements(result)).toMatchObject({
      yongsin: 'earth',
      huisin: 'fire',
      gisin: 'water',
    });
  });

  it('신강·월령이 식상 → 월령: 甲 일간 甲寅 庚午 甲寅 甲子', () => {
    const result = yongsinOf('甲寅', '庚午', '甲寅', '甲子');
    expect(result.rule?.id).toBe('strong-month');
    expect(roleElements(result).yongsin).toBe('fire');
  });

  it('신강·식상 없음, 관성 있음 → 관성: 甲 일간 甲寅 甲寅 甲寅 庚寅', () => {
    const result = yongsinOf('甲寅', '甲寅', '甲寅', '庚寅');
    expect(result.rule?.id).toBe('strong-officer');
    expect(roleElements(result).yongsin).toBe('metal');
  });

  it('중화(경계)이면 용신을 단정하지 않는다', () => {
    const result = yongsinOf('甲戌', '丙寅', '戊寅', '丙辰');
    expect(result.status).toBe('undecided');
    expect(result.rule).toBeNull();
    expect(result.roles).toEqual([]);
  });
});

describe('규칙 표', () => {
  it('억부 규칙은 모든 행에 출처가 있고, 강약마다 조건 없는 마지막 행이 있거나 빼는 힘 셋을 모두 다룬다', () => {
    const rows = getJudgmentRows('eokbu-yongsin');
    for (const row of rows) expect(row.sources?.length ?? 0).toBeGreaterThan(0);
    const weak = rows.filter((row) => row.strength === 'weak').map((row) => row.dominant);
    expect(new Set(weak)).toEqual(new Set(['gwanseong', 'siksang', 'jaeseong']));
    const lastStrong = rows.filter((row) => row.strength === 'strong').at(-1);
    expect(lastStrong).toMatchObject({ id: 'strong-default' });
    expect(
      lastStrong?.dominant ?? lastStrong?.present ?? lastStrong?.monthDraining,
    ).toBeUndefined();
  });

  it('희신·기신·구신·한신은 많고 적음마다 용신 말고 네 오행을 하나씩 맡는다', () => {
    for (const abundance of ['deficient', 'abundant'] as const) {
      const rows = getJudgmentRows('yongsin-roles').filter((row) => row.abundance === abundance);
      expect(new Set(rows.map((row) => row.role)).size).toBe(4);
      expect(new Set(rows.map((row) => row.relation)).size).toBe(4);
    }
  });
});

const DATASET_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../data/reference/classical-charts',
);

/** CSV를 헤더 이름으로 읽는다 (따옴표 없는 단순 CSV) */
function readCsv(name: string): Map<string, string>[] {
  const [header = '', ...rows] = readFileSync(join(DATASET_DIR, name), 'utf8')
    .trim()
    .split(/\r?\n/);
  const columns = header.split(',');
  return rows.map((row) => {
    const cells = row.split(',');
    return new Map(columns.map((column, index) => [column, cells[index] ?? '']));
  });
}

/** 종격·화기·전왕처럼 억부로 보지 않는 격국 */
const SPECIAL_GYEOKGUK = /^(jong|hwagi|jeonwang)/;

describe('고전 명조 용신 판단 대조 (T3.2 테스트셋, 억부만)', () => {
  const charts = new Map(
    readCsv('charts.csv').map((row) => [
      row.get('caseId') ?? '',
      chart(
        row.get('yearPillar') ?? '',
        row.get('monthPillar') ?? '',
        row.get('dayPillar') ?? '',
        row.get('hourPillar') ?? '',
      ),
    ]),
  );
  const judgments = readCsv('judgments.csv');
  const special = new Set(
    judgments
      .filter(
        (row) => row.get('item') === 'gyeokguk' && SPECIAL_GYEOKGUK.test(row.get('value') ?? ''),
      )
      .map((row) => row.get('caseId')),
  );
  const outcomes = judgments
    .filter((row) => row.get('item') === 'yongsin' && row.get('value') !== 'undecided')
    .filter((row) => !special.has(row.get('caseId')))
    .map((row) => {
      const pillars = charts.get(row.get('caseId') ?? '');
      if (pillars === undefined) throw new Error(`명조 없음: ${row.get('caseId') ?? ''}`);
      const value = row.get('value') ?? '';
      const expected = value.length === 1 ? stemAttributes(value as Ganji['stem']).element : value;
      const result = eokbuYongsin(analyzeStrength(pillars));
      return { expected, actual: result.roles[0]?.element ?? null };
    });

  it('특수격을 뺀 137건 중 보류 24건, 정한 113건 가운데 50건 이상 일치 (T3.4 기록 시점 수치)', () => {
    const decided = outcomes.filter((item) => item.actual !== null);
    const matched = decided.filter((item) => item.actual === item.expected).length;
    expect(outcomes).toHaveLength(137);
    expect(decided).toHaveLength(113);
    expect(matched).toBeGreaterThanOrEqual(50);
  });
});
