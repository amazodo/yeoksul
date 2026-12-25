/**
 * 억부 용신 (T3.4): 손으로 계산한 대표 사례와 규칙 표.
 * 고전 명조 용신 대조는 classical-baseline.test.ts의 기준선(T3.10)이 맡는다.
 */

import { YONGSIN_ROLES_VARIANTS, type FiveElement } from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { eokbuYongsin, type EokbuYongsin, type YongsinRoleOptions } from './eokbu-yongsin';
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

/** 역할 정의를 바꿔 억부 용신 */
function yongsinWith(
  options: YongsinRoleOptions,
  ...pillars: [string, string, string, string]
): EokbuYongsin {
  return eokbuYongsin(analyzeStrength(chart(...pillars)), options);
}

/** 역할 → 오행 목록 (한신이 둘일 수 있음) */
function roleLists(result: EokbuYongsin): Record<string, FiveElement[]> {
  const lists: Record<string, FiveElement[]> = {};
  for (const item of result.roles) (lists[item.role] ??= []).push(item.element);
  return lists;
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

  it('역할 정의 변형마다 많고 적음별로 용신 말고 네 오행을 빠짐없이 맡기고, 희신·기신은 하나씩이다', () => {
    for (const variant of YONGSIN_ROLES_VARIANTS) {
      for (const abundance of ['deficient', 'abundant'] as const) {
        const rows = getJudgmentRows('yongsin-roles', variant).filter(
          (row) => row.abundance === abundance,
        );
        expect(new Set(rows.map((row) => row.relation)).size).toBe(4);
        expect(rows.filter((row) => row.role === 'huisin')).toHaveLength(1);
        expect(rows.filter((row) => row.role === 'gisin')).toHaveLength(1);
      }
    }
    const general = getJudgmentRows('yongsin-roles', 'controls-yongsin').filter(
      (row) => row.abundance === 'deficient',
    );
    expect(general.find((row) => row.role === 'gisin')?.relation).toBe('controlsMe');
    expect(general.find((row) => row.role === 'gusin')?.relation).toBe('iControl');
  });
});

describe('희신·기신 정의 옵션 (T4.3)', () => {
  const weakOfficial = ['乙丑', '甲申', '甲申', '辛未'] as const;

  it('controls-yongsin: 기신은 용신을 극하는 오행, 구신은 기신을 생하는 오행', () => {
    const result = yongsinWith(
      { variant: 'controls-yongsin', diseaseHuisin: 'keep' },
      ...weakOfficial,
    );
    expect(roleLists(result)).toEqual({
      yongsin: ['water'],
      huisin: ['metal'],
      gisin: ['earth'],
      gusin: ['fire'],
      hansin: ['wood'],
    });
    expect(result.roleOptions.variant).toBe('controls-yongsin');
    expect(result.huisinShifted).toBe(false);
  });

  it('신약·관살 우세에 인성 용신이면 next는 관살 대신 비겁을 희신으로 넘긴다', () => {
    const result = yongsinWith(
      { variant: 'hansin-example', diseaseHuisin: 'next' },
      ...weakOfficial,
    );
    expect(roleElements(result)).toEqual({
      yongsin: 'water',
      huisin: 'wood',
      gisin: 'fire',
      gusin: 'earth',
      hansin: 'metal',
    });
    expect(result.huisinShifted).toBe(true);
  });

  it('신강·비겁 우세에 식상 용신이면 next는 비겁 대신 재성을 희신으로 넘긴다', () => {
    const options = { variant: 'controls-yongsin', diseaseHuisin: 'next' } as const;
    const result = yongsinWith(options, '甲寅', '庚午', '甲寅', '甲子');
    expect(result.dominant).toBe('bigeop');
    expect(roleLists(result)).toMatchObject({ yongsin: ['fire'], huisin: ['earth'] });
    expect(result.huisinShifted).toBe(true);
  });

  it('month: 희신 묶음이 월령을 차지할 때만 넘긴다 (「何知章」 例16·「八、地支」 例3·「闲神」 例1)', () => {
    const options = { variant: 'hansin-example', diseaseHuisin: 'month' } as const;
    const huisinOf = (...pillars: [string, string, string, string]) => {
      const result = yongsinWith(options, ...pillars);
      return [roleElements(result).huisin, result.huisinShifted];
    };
    expect(huisinOf('甲子', '丙寅', '戊寅', '己未')).toEqual(['earth', true]);
    expect(huisinOf('辛卯', '丁酉', '戊子', '戊午')).toEqual(['wood', false]);
    expect(huisinOf('庚寅', '戊子', '甲寅', '丙寅')).toEqual(['wood', false]);
  });

  it('희신이 억부와 같은 쪽(신약에 돕는 묶음)이면 next도 그대로 둔다', () => {
    const options = { variant: 'hansin-example', diseaseHuisin: 'next' } as const;
    const result = yongsinWith(options, '戊辰', '戊戌', '甲辰', '戊辰');
    expect(result.huisinShifted).toBe(false);
    expect(roleElements(result)).toMatchObject({ yongsin: 'wood', huisin: 'water' });
  });
});
