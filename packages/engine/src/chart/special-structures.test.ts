/**
 * 특수 구조 (T3.7): 『滴天髓阐微』(DV-D33) 종격·일행득기·화기 원문 예제와 규칙 표, 고전 명조 대조.
 * 예제 명조 뒤 괄호는 T3.2 테스트셋 caseId 끝 세 자리다.
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { STEMS } from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { eokbuJudgment, specialStructuresOf } from './special-structures';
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

/** 찾은 특수 구조를 '규칙 ID:이름'으로 */
function found(...pillars: [string, string, string, string]): string[] {
  const four = chart(...pillars);
  return specialStructuresOf(four, analyzeStrength(four)).map(
    (item) => `${item.rule.id}:${item.kind}`,
  );
}

describe('약한 쪽 종격 — 「从象」', () => {
  it('가장 센 빼는 묶음을 따른다: 재성은 종재, 관성은 종살, 식상은 종아', () => {
    expect(found('壬寅', '壬寅', '庚寅', '戊寅')).toEqual(['follow-weak:jongjae']); // 178
    expect(found('辛巳', '辛丑', '乙酉', '乙酉')).toEqual(['follow-weak:jongsal']); // 181
    expect(found('丁卯', '壬寅', '癸卯', '丙辰')).toEqual(['follow-weak:jonga']); // 192
  });

  it('빼는 묶음이 어느 하나로 절반을 넘지 않으면 종세', () => {
    expect(found('癸巳', '乙卯', '己亥', '癸酉')).toEqual(['follow-weak:jongse']); // 184
  });

  it('비겁에 녹왕 뿌리(寅)가 있으면 약해도 종격으로 보지 않는다 (无地人元)', () => {
    expect(found('庚申', '庚申', '甲申', '庚辰')).toEqual(['follow-weak:jongsal']);
    expect(found('庚申', '庚申', '甲申', '庚寅')).toEqual([]);
  });
});

describe('종아 — 「顺局」', () => {
  it('식상이 빼는 힘을 거의 차지하고 관성·인성이 없으면 돕는 힘이 4할 이하라도 종아', () => {
    expect(found('己未', '丁丑', '丙戌', '戊戌')).toEqual(['follow-child:jonga']); // 194
  });
});

describe('강한 쪽 종격 — 「从象」 从旺·从强', () => {
  it('월지 본기가 비겁이면 종왕, 인성이면 종강', () => {
    expect(found('癸卯', '乙卯', '甲寅', '乙亥')).toEqual(['follow-strong:jongwang']); // 046
    expect(found('甲寅', '乙亥', '乙卯', '癸未')).toContain('follow-strong:jonggang'); // 030
  });
});

describe('일행득기 — 「形象」', () => {
  it('월지를 넣은 방·국을 갖추고 극하는 오행이 없으면 전왕', () => {
    expect(found('甲寅', '丁卯', '乙未', '丁亥')).toEqual(['jeonwang-wood:jeonwang.wood']); // 031
    expect(found('辛未', '辛丑', '戊辰', '壬戌')).toEqual(['jeonwang-earth:jeonwang.earth']); // 006
  });

  it('극하는 오행이 투간하면 전왕이 아니다 (不杂金)', () => {
    expect(found('甲寅', '丁卯', '乙未', '辛亥')).not.toContain('jeonwang-wood:jeonwang.wood');
  });
});

describe('화기 — 「化象」·「天干」', () => {
  it('甲 일간이 戌월에 시간 己 하나와 합하면 화토 (174)', () => {
    expect(found('戊辰', '壬戌', '甲辰', '己巳')).toEqual(['hwagi-earth:hwagi.earth']);
  });

  it('합신이 월간·시간에 둘이면 다투어 화하지 않는다 (单遇一位)', () => {
    expect(found('戊辰', '己未', '甲辰', '己巳')).not.toContain('hwagi-earth:hwagi.earth');
  });

  it('戊癸는 丙·丁이 투간하면 달과 강약을 따지지 않고 화화 (177)', () => {
    expect(found('丙戌', '戊戌', '癸巳', '壬戌')).toContain('hwagi-fire-revealed:hwagi.fire');
  });
});

describe('억부 용신과 보류', () => {
  it('특수 구조가 있으면 용신 대신 보류와 이유(원문 구절·출처)를 낸다', () => {
    const four = chart('壬寅', '壬寅', '庚寅', '戊寅');
    const result = eokbuJudgment(four, analyzeStrength(four));
    expect(result.status).toBe('held');
    if (result.status !== 'held') return;
    expect(result.special.map((item) => item.kind)).toEqual(['jongjae']);
    expect(result.special[0]?.rule.quote).toContain('真从');
    expect(result.special[0]?.rule.sources?.[0]?.id).toBe('DV-D33');
  });

  it('특수 구조가 없으면 억부 용신을 그대로 낸다', () => {
    const four = chart('甲子', '丙寅', '戊午', '庚申');
    const strength = analyzeStrength(four);
    expect(specialStructuresOf(four, strength)).toEqual([]);
    expect(eokbuJudgment(four, strength).status).not.toBe('held');
  });
});

describe('규칙 표', () => {
  const rows = getJudgmentRows('special-structures');

  it('모든 행이 DV-D33 위치와 원문 구절을 갖는다', () => {
    for (const row of rows) {
      expect(row.sources?.some((source) => source.id === 'DV-D33')).toBe(true);
      expect(row.quote.length).toBeGreaterThan(0);
    }
  });

  it('전왕은 다섯 오행, 화기 합은 열 천간을 모두 덮는다', () => {
    const jeonwang = rows.filter((row) => row.rule === 'jeonwang').map((row) => row.element);
    expect(new Set(jeonwang).size).toBe(5);
    const hwagiStems = rows.flatMap((row) => (row.rule === 'hwagi' ? (row.stems ?? []) : []));
    expect(new Set(hwagiStems)).toEqual(new Set(STEMS));
  });

  it('규칙마다 엔진이 보는 값이 있다', () => {
    for (const row of rows) {
      if (row.rule.startsWith('follow')) {
        expect(row.minSupportRatio ?? row.maxSupportRatio).toBeDefined();
      }
      if (row.rule === 'hwagi') expect(row.months ?? row.revealedAny).toBeDefined();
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

/** 종격·화기·전왕 */
const SPECIAL_GYEOKGUK = /^(jong|hwagi|jeonwang)/;

describe('고전 명조 대조 (T3.2 테스트셋)', () => {
  const gyeokguk = new Map(
    readCsv('judgments.csv')
      .filter((row) => row.get('item') === 'gyeokguk')
      .map((row) => [row.get('caseId') ?? '', row.get('value') ?? '']),
  );
  const outcomes = readCsv('charts.csv').map((row) => {
    const four = chart(
      row.get('yearPillar') ?? '',
      row.get('monthPillar') ?? '',
      row.get('dayPillar') ?? '',
      row.get('hourPillar') ?? '',
    );
    const kinds = specialStructuresOf(four, analyzeStrength(four)).map((item) => item.kind);
    return { expected: gyeokguk.get(row.get('caseId') ?? '') ?? '', kinds };
  });

  it('원문 특수격 40건 중 28건 이상 보류, 그 가운데 21건 이상 이름(전왕·화기는 오행까지) 일치', () => {
    const special = outcomes.filter((item) => SPECIAL_GYEOKGUK.test(item.expected));
    const held = special.filter((item) => item.kinds.length > 0);
    expect(special).toHaveLength(40);
    expect(held.length).toBeGreaterThanOrEqual(28);
    expect(
      held.filter((item) => item.kinds.some((kind) => kind === item.expected)).length,
    ).toBeGreaterThanOrEqual(21);
  });

  it('특수격이 아닌 209건 중 보류는 36건 이하 (T3.7 기록 시점)', () => {
    const others = outcomes.filter((item) => !SPECIAL_GYEOKGUK.test(item.expected));
    expect(others).toHaveLength(209);
    expect(others.filter((item) => item.kinds.length > 0).length).toBeLessThanOrEqual(36);
  });
});
