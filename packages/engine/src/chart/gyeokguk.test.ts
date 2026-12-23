/**
 * 격국 (T3.6): 『子平真诠』 원문 예제를 그대로 옮긴 손 계산 사례, 투간·사령 차이, 성패 규칙.
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { REGULAR_GYEOKGUK, type RegularGyeokguk } from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import { tenGodGroupOf } from '../ganji/ten-gods';
import type { FourPillars } from '../types/pillars';
import { gyeokguk, selectGyeokguk } from './gyeokguk';
import { analyzeStrength } from './strength';

/** 간지 두 글자 → 간지 */
function g(text: string): Ganji {
  const index = ganjiIndex(text.charAt(0) as Ganji['stem'], text.charAt(1) as Ganji['branch']);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 네 기둥 (시주 빈 문자열이면 모름) */
function chart(year: string, month: string, day: string, hour: string): FourPillars {
  return { year: g(year), month: g(month), day: g(day), hour: hour === '' ? null : g(hour) };
}

/** 기둥 네 개로 투간 기준 취격 */
function select(...pillars: [string, string, string, string]) {
  return selectGyeokguk(chart(...pillars));
}

describe('취격 — 「论用神变化」 예제', () => {
  it('丁生亥月은 본래 정관, 지지에 卯未가 갖춰지면 인성으로 바뀐다', () => {
    expect(select('癸丑', '癸亥', '丁未', '')).toMatchObject({
      gyeokguk: 'jeonggwan',
      step: 'unrevealed-main',
      stem: '壬',
    });
    expect(select('癸卯', '癸亥', '丁未', '')).toMatchObject({
      gyeokguk: 'pyeonin',
      step: 'combination',
      stem: '乙',
    });
  });

  it('己生申月은 본래 상관, 庚이 감추어지고 壬이 투간하면 재격', () => {
    expect(select('甲子', '壬申', '己巳', '')).toMatchObject({
      gyeokguk: 'jeongjae',
      step: 'revealed-other',
      stem: '壬',
    });
  });

  it('寅午戌이 갖춰지면 건록 대신 화국(식상)으로 바뀐다', () => {
    expect(select('甲子', '丙寅', '甲午', '')).toMatchObject({ gyeokguk: 'geollok', step: 'rok' });
    expect(select('甲子', '丙寅', '甲午', '甲戌')).toMatchObject({
      gyeokguk: 'siksin',
      step: 'combination',
      stem: '丙',
    });
  });
});

describe('취격 — 건록·양인·월겁', () => {
  it('甲 卯월은 양인, 乙 寅월은 월겁(건록과 같은 격)', () => {
    expect(select('甲子', '丁卯', '甲申', '')).toMatchObject({
      gyeokguk: 'yangin',
      step: 'yangin',
      stem: '乙',
    });
    expect(select('甲子', '丙寅', '乙丑', '')).toMatchObject({
      gyeokguk: 'geollok',
      step: 'wolgeop',
      stem: '甲',
    });
  });
});

describe('취격 — 「论杂气如何取用」 甲生辰月', () => {
  it('透戊는 편재, 透癸는 정인, 透乙은 월겁, 申子와 회국하면 수인(정인)', () => {
    expect(select('戊午', '丙辰', '甲寅', '')).toMatchObject({
      gyeokguk: 'pyeonjae',
      step: 'revealed-main',
    });
    expect(select('癸丑', '丙辰', '甲寅', '')).toMatchObject({
      gyeokguk: 'jeongin',
      step: 'revealed-other',
    });
    expect(select('乙丑', '庚辰', '甲寅', '')).toMatchObject({
      gyeokguk: 'geollok',
      step: 'revealed-other',
      stem: '乙',
    });
    expect(select('甲申', '戊辰', '甲子', '')).toMatchObject({
      gyeokguk: 'jeongin',
      step: 'combination',
      stem: '癸',
    });
  });

  it('子午卯酉는 본기만 본다: 壬 午월에 己가 투간해도 정재(丁)', () => {
    expect(select('己巳', '庚午', '壬申', '')).toMatchObject({
      gyeokguk: 'jeongjae',
      step: 'unrevealed-main',
      stem: '丁',
      revealedMonthStems: ['己'],
    });
  });
});

describe('투간과 사령 기준의 차이', () => {
  const pillars = chart('甲子', '壬申', '己巳', '');

  it('己 申월: 투간은 정재(壬), 사령은 절입 20일이면 상관(庚), 3일이면 월겁(戊)', () => {
    expect(selectGyeokguk(pillars, { basis: 'tugan' }).gyeokguk).toBe('jeongjae');
    const late = selectGyeokguk(pillars, { basis: 'saryeong', elapsedDaysInMonth: 20 });
    expect(late).toMatchObject({ gyeokguk: 'sanggwan', step: 'saryeong', stem: '庚' });
    const early = selectGyeokguk(pillars, { basis: 'saryeong', elapsedDaysInMonth: 3 });
    expect(early).toMatchObject({ gyeokguk: 'geollok', stem: '戊' });
  });

  it('사령 기준인데 경과 일수를 모르면 투간 기준으로 잡는다', () => {
    expect(selectGyeokguk(pillars, { basis: 'saryeong' })).toMatchObject({
      gyeokguk: 'jeongjae',
      basis: 'tugan',
    });
  });
});

describe('성패 — 「论用神成败救应」', () => {
  /** 투간 기준 격과 성패 */
  function judge(...pillars: [string, string, string, string]) {
    const value = chart(...pillars);
    return gyeokguk(value, analyzeStrength(value));
  }

  it('甲 酉월 정관격: 재 투간이면 성격, 상관 투간이면 패격, 인성까지 있으면 구응', () => {
    expect(judge('己巳', '癸酉', '甲戌', '')).toMatchObject({
      gyeokguk: 'jeonggwan',
      outcome: 'formed',
    });
    const broken = judge('丁丑', '己酉', '甲戌', '');
    expect(broken.outcome).toBe('broken');
    expect(broken.matchedRules.map((row) => row.id)).toEqual(['gwan-broken-sanggwan']);
    const rescued = judge('丁丑', '己酉', '甲戌', '癸酉');
    expect(rescued.outcome).toBe('rescued');
    expect(rescued.matchedRules.map((row) => row.id)).toEqual([
      'gwan-broken-sanggwan',
      'gwan-rescue-in',
    ]);
  });

  it('甲 巳월 식신격: 편인(효신)이 투간하면 패격, 재가 투간하면 구응', () => {
    expect(judge('壬寅', '乙巳', '甲子', '')).toMatchObject({
      gyeokguk: 'siksin',
      outcome: 'broken',
    });
    expect(judge('壬寅', '乙巳', '甲子', '己巳')).toMatchObject({
      gyeokguk: 'siksin',
      outcome: 'rescued',
    });
  });

  it('양인격에 관살이 투간하지 않으면 패격', () => {
    expect(judge('甲子', '丁卯', '甲申', '')).toMatchObject({
      gyeokguk: 'yangin',
      outcome: 'broken',
    });
  });
});

describe('규칙 표', () => {
  it('취격 단계: 투간은 회국 → 건록 → 양인 → 월겁 → 본기 투간 → 중기·여기 투간 → 본기, 사령은 사령', () => {
    const rows = getJudgmentRows('gyeokguk-selection');
    expect(rows.filter((row) => row.basis === 'tugan').map((row) => row.step)).toEqual([
      'combination',
      'rok',
      'yangin',
      'wolgeop',
      'revealed-main',
      'revealed-other',
      'unrevealed-main',
    ]);
    expect(rows.filter((row) => row.basis === 'saryeong').map((row) => row.step)).toEqual([
      'saryeong',
    ]);
    for (const row of rows) expect(row.sources?.length ?? 0).toBeGreaterThan(0);
  });

  it('성패: 격마다 성격·패격 행이 있고, 구응 행은 같은 격의 패격 행을 가리킨다', () => {
    const rows = getJudgmentRows('gyeokguk-outcomes');
    for (const name of REGULAR_GYEOKGUK) {
      const own = rows.filter((row) => row.gyeokguk.includes(name));
      expect(own.some((row) => row.kind === 'formed')).toBe(true);
      expect(own.some((row) => row.kind === 'broken')).toBe(true);
    }
    for (const row of rows.filter((item) => item.kind === 'rescue')) {
      const target = rows.find((item) => item.id === row.rescues);
      expect(target?.kind).toBe('broken');
      expect(target?.gyeokguk).toEqual(row.gyeokguk);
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

/** 격 이름 → 십신 묶음 (건록·양인은 비겁) */
function groupOfGyeokguk(name: RegularGyeokguk): string {
  return name === 'geollok' || name === 'yangin' ? 'bigeop' : tenGodGroupOf(name);
}

describe('고전 명조 격국 판단 대조 (T3.2 테스트셋, 정격만)', () => {
  it('원문이 정격(묶음 포함)을 밝힌 23건 중 18건 이상 일치 (T3.6 기록 시점)', () => {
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
    const outcomes = readCsv('judgments.csv')
      .filter((row) => row.get('item') === 'gyeokguk')
      .filter((row) => !/^(jong|hwagi|jeonwang)/.test(row.get('value') ?? ''))
      .map((row) => {
        const pillars = charts.get(row.get('caseId') ?? '');
        if (pillars === undefined) throw new Error(`명조 없음: ${row.get('caseId') ?? ''}`);
        const actual = selectGyeokguk(pillars).gyeokguk;
        const value = row.get('value');
        return value === actual || value === groupOfGyeokguk(actual);
      });
    expect(outcomes).toHaveLength(23);
    expect(outcomes.filter(Boolean).length).toBeGreaterThanOrEqual(18);
  });
});
