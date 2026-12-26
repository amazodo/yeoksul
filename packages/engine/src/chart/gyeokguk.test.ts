/**
 * 격국 (T3.6): 『子平真诠』 원문 예제를 그대로 옮긴 손 계산 사례, 투간·사령 차이, 성패 규칙.
 * 고전 명조 격국 대조는 classical-baseline.test.ts의 기준선(T3.10)이 맡는다.
 */

import { REGULAR_GYEOKGUK } from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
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
/** 취격 (예제는 T7.4 이전 기본값인 회국 먼저로 쓴 것이라 그 변형으로 본다) */
function select(...pillars: [string, string, string, string]) {
  return selectGyeokguk(chart(...pillars), { selectionVariant: 'combination-first' });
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

describe('취격 — 지금 기본값 (T7.4 자문 전 기본값, RV-004)', () => {
  it('본기 투간을 회국보다 먼저 본다: 甲 辰월에 戊 투간이면 申子 회국이 있어도 편재', () => {
    expect(selectGyeokguk(chart('甲申', '戊辰', '甲子', ''))).toMatchObject({
      gyeokguk: 'pyeonjae',
      step: 'revealed-main',
      stem: '戊',
    });
  });

  it('월겁은 다른 지장간이 투간하지 않을 때만 (T8.3 RV-043, 「论杂气如何取用」 透干会取其清者用之): 己 辰월에 乙 투간이면 편관', () => {
    expect(selectGyeokguk(chart('乙未', '庚辰', '己酉', '庚午'))).toMatchObject({
      gyeokguk: 'pyeongwan',
      step: 'revealed-other',
      stem: '乙',
    });
    expect(selectGyeokguk(chart('丙午', '壬辰', '己巳', ''))).toMatchObject({
      gyeokguk: 'geollok',
      step: 'wolgeop',
      stem: '戊',
    });
  });

  it('지금 기본 취격 단계: 본기 투간 → 회국 → 건록 → 양인 → 중기·여기 투간 → 월겁 → 본기', () => {
    const rows = getJudgmentRows('gyeokguk-selection', 'main-first');
    expect(rows.filter((row) => row.basis === 'tugan').map((row) => row.step)).toEqual([
      'revealed-main',
      'combination',
      'rok',
      'yangin',
      'revealed-other',
      'wolgeop',
      'unrevealed-main',
    ]);
  });
});

describe('규칙 표', () => {
  it('취격 단계: 투간은 회국 → 건록 → 양인 → 월겁 → 본기 투간 → 중기·여기 투간 → 본기, 사령은 사령', () => {
    const rows = getJudgmentRows('gyeokguk-selection', 'combination-first');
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
    const mainFirst = getJudgmentRows('gyeokguk-selection', 'main-first')
      .filter((row) => row.basis === 'tugan')
      .map((row) => row.step);
    expect(mainFirst.slice(0, 2)).toEqual(['revealed-main', 'combination']);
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
