/**
 * 억부 용신 (T3.4): 손으로 계산한 대표 사례와 규칙 표.
 * 고전 명조 용신 대조는 classical-baseline.test.ts의 기준선(T3.10)이 맡는다.
 * 사례는 T7.4 이전 기본값(PRE_REVIEW_*)으로 쓴 것이라 그 옵션을 넘겨 본다. 지금 기본값은 맨 끝에서 본다.
 */

import {
  EOKBU_YONGSIN_VARIANTS,
  getSchoolProfile,
  YONGSIN_ROLES_VARIANTS,
  type FiveElement,
  type StrengthBorderRule,
} from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import {
  DEFAULT_EOKBU_RULE_OPTIONS,
  DEFAULT_YONGSIN_ROLE_OPTIONS,
  eokbuYongsin,
  type EokbuRuleOptions,
  type EokbuYongsin,
  type YongsinRoleOptions,
} from './eokbu-yongsin';
import { eokbuChartFactsOf } from './eokbu-facts';
import {
  PRE_REVIEW_BORDER,
  PRE_REVIEW_ROLES,
  PRE_REVIEW_RULES,
} from './pre-review-options.fixture';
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

/** T7.4 이전 기본값으로 판단한 강약 (경계 보정 없음) */
function preReviewStrength(...pillars: [string, string, string, string]) {
  return analyzeStrength(chart(...pillars), { border: PRE_REVIEW_BORDER });
}

/** 기둥 네 개로 억부 용신 (T7.4 이전 기본값) */
function yongsinOf(...pillars: [string, string, string, string]): EokbuYongsin {
  return eokbuYongsin(preReviewStrength(...pillars), PRE_REVIEW_ROLES, PRE_REVIEW_RULES);
}

/** 역할 정의를 바꿔 억부 용신 */
function yongsinWith(
  options: YongsinRoleOptions,
  ...pillars: [string, string, string, string]
): EokbuYongsin {
  return eokbuYongsin(preReviewStrength(...pillars), options, PRE_REVIEW_RULES);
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
  it('억부 규칙은 변형마다 모든 행에 출처가 있고, 강약마다 조건 없는 마지막 행이 있거나 빼는 힘 셋을 모두 다룬다', () => {
    for (const variant of EOKBU_YONGSIN_VARIANTS) {
      const rows = getJudgmentRows('eokbu-yongsin', variant);
      for (const row of rows) expect(row.sources?.length ?? 0).toBeGreaterThan(0);
      const plain = rows.filter((row) => row.border === undefined);
      const weak = plain.filter((row) => row.strength === 'weak').map((row) => row.dominant);
      expect(new Set(weak)).toEqual(new Set(['gwanseong', 'siksang', 'jaeseong']));
      const lastStrong = plain.filter((row) => row.strength === 'strong').at(-1);
      expect(lastStrong).toMatchObject({ id: 'strong-default' });
      expect(
        lastStrong?.dominant ?? lastStrong?.present ?? lastStrong?.monthDraining,
      ).toBeUndefined();
    }
  });

  it('식신제살 (T9.1): 관살이 돕는 묶음보다도 세고 인성이 안 보이며 식상이 보이면 식상으로 누른다', () => {
    const ruleOf = (...pillars: [string, string, string, string]) => {
      const four = chart(...pillars);
      const facts = eokbuChartFactsOf(four);
      return eokbuYongsin(analyzeStrength(four), undefined, undefined, facts).rule?.id;
    };
    // 200 足以用辛金制杀
    expect(ruleOf('癸卯', '乙卯', '己卯', '辛未')).toBe('weak-official-output');
    // 2차 패널 B2-16: 비겁이 관살보다 약하지 않으면 원국에 없어도 인성 (판정자 넷 모두 火)
    expect(ruleOf('戊辰', '甲子', '戊申', '乙卯')).toBe('weak-official');
  });

  it('officer-first 변형은 신강일 때 관살 행이 식상 행보다 앞이고, 나머지 순서는 같다 (T4.4)', () => {
    const idsOf = (variant: (typeof EOKBU_YONGSIN_VARIANTS)[number]) =>
      getJudgmentRows('eokbu-yongsin', variant).map((row) => row.id);
    const base = idsOf('output-first');
    const swapped = idsOf('officer-first');
    expect(swapped.indexOf('strong-officer')).toBeLessThan(swapped.indexOf('strong-output'));
    expect([...swapped].sort()).toEqual([...base].sort());
    const rok = idsOf('rok-officer');
    const rokRows = ['strong-rok-officer', 'strong-rok-killing'];
    // 식신제살 행(T9.1)도 기본 변형에만 있고, 인성 행 바로 앞이다
    const killingRow = 'weak-official-output';
    expect(rok.filter((id) => ![...rokRows, killingRow].includes(id))).toEqual(base);
    expect(rok.indexOf(killingRow)).toBe(rok.indexOf('weak-official') - 1);
    expect(rok.indexOf('strong-rok-officer')).toBe(rok.indexOf('strong-output') - 2);
    expect(rok.indexOf('strong-rok-killing')).toBe(rok.indexOf('strong-output') - 1);
  });

  it('경계 단계 행은 변형마다 같고 맨 앞에 있다 (T4.4)', () => {
    for (const variant of EOKBU_YONGSIN_VARIANTS) {
      const rows = getJudgmentRows('eokbu-yongsin', variant);
      const steps = rows.filter((row) => row.border !== undefined).map((row) => row.id);
      expect(steps).toEqual(rows.slice(0, steps.length).map((row) => row.id));
      expect(steps).toEqual([
        'border-output-no-resource',
        'border-output-wealth-weak',
        'border-output-wealth-strong',
      ]);
    }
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

describe('억부 규칙 옵션 (T4.4)', () => {
  /** 억부 규칙만 바꿔 억부 용신 (역할 정의는 기본) */
  function yongsinRuled(
    rules: Partial<EokbuRuleOptions>,
    ...pillars: [string, string, string, string]
  ): EokbuYongsin {
    return yongsinWithBorder(rules, 'none', ...pillars);
  }

  /** 강약 경계 보정까지 바꿔 억부 용신 (원국 사실을 넘긴다) */
  function yongsinWithBorder(
    rules: Partial<EokbuRuleOptions>,
    border: StrengthBorderRule,
    ...pillars: [string, string, string, string]
  ): EokbuYongsin {
    const ruleOptions = { ...PRE_REVIEW_RULES, ...rules };
    const pillarsOf = chart(...pillars);
    const strength = analyzeStrength(pillarsOf, { border });
    const facts = eokbuChartFactsOf(pillarsOf);
    return eokbuYongsin(strength, PRE_REVIEW_ROLES, ruleOptions, facts);
  }
  const bordered = (
    rules: Partial<EokbuRuleOptions>,
    ...pillars: [string, string, string, string]
  ) => yongsinWithBorder(rules, 'day-root', ...pillars);

  it('rok-officer: 건록 월령에 편관이 투출·통근하고 식상이 다스리면 관살 (「論建祿月劫」 禄劫用煞，必须制伏): 庚 일간 壬戌 戊申 庚寅 丙戌', () => {
    const pillars = ['壬戌', '戊申', '庚寅', '丙戌'] as const;
    expect(roleElements(yongsinRuled({}, ...pillars)).yongsin).toBe('water');
    const result = yongsinRuled({ variant: 'rok-officer' }, ...pillars);
    expect(result.rule?.id).toBe('strong-rok-killing');
    expect(roleElements(result).yongsin).toBe('fire');
    // 원국 사실을 넘기지 않으면 원국 조건이 있는 행은 쓰지 않는다
    const strength = preReviewStrength(...pillars);
    const bare = eokbuYongsin(strength, PRE_REVIEW_ROLES, {
      ...PRE_REVIEW_RULES,
      variant: 'rok-officer',
    });
    expect(roleElements(bare).yongsin).toBe('water');
  });

  it('rok-officer: 편관을 다스리는 식상이 없으면 편관 행을 쓰지 않는다 (T7.4, RV-005): 庚 일간 庚午 乙酉 庚申 丙戌', () => {
    const result = yongsinRuled({ variant: 'rok-officer' }, '庚午', '乙酉', '庚申', '丙戌');
    expect(result.rule?.id).toBe('strong-officer');
  });

  it('rok-officer: 편관의 뿌리가 일간 쪽 합에 묶이면 통근으로 보지 않고 식상을 쓴다 (T8.3 RV-036, 「奋郁」 例1 子辰拱水): 壬 일간 戊辰 甲子 壬子 辛亥', () => {
    const facts = eokbuChartFactsOf(chart('戊辰', '甲子', '壬子', '辛亥'));
    // 戊의 뿌리 辰은 子辰 반합(수, 일간 쪽 비겁)에 묶인다
    expect(facts.rooted.has('gwanseong')).toBe(true);
    expect(facts.rootedFree.has('gwanseong')).toBe(false);
    const result = yongsinRuled({ variant: 'rok-officer' }, '戊辰', '甲子', '壬子', '辛亥');
    expect(result.rule?.id).not.toBe('strong-rok-killing');
    expect(roleElements(result).yongsin).toBe('wood');
  });

  it('rok-officer: 정관은 재성이 없어도 인성이 도우면 쓴다 (T7.4, RV-005, 「論建祿月劫」 财印相随): 庚 일간 庚午 庚申 庚申 丁丑', () => {
    const pillars = ['庚午', '庚申', '庚申', '丁丑'] as const;
    expect(yongsinRuled({}, ...pillars).groupScores.jaeseong).toBe(0);
    const result = yongsinRuled({ variant: 'rok-officer' }, ...pillars);
    expect(result.rule?.id).toBe('strong-rok-officer');
    expect(roleElements(result).yongsin).toBe('fire');
  });

  it('rok-officer: 정관인데 월간이 식상이면 식상 먼저 그대로 (「論建祿月劫」 伤官): 庚 일간 庚午 癸酉 庚申 丁亥', () => {
    const result = yongsinRuled({ variant: 'rok-officer' }, '庚午', '癸酉', '庚申', '丁亥');
    expect(result.rule?.id).toBe('strong-output');
  });

  it('rok-officer: 관살이 지지에 뿌리가 없으면 식상 먼저 그대로: 甲 일간 辛卯 庚寅 甲辰 丙寅', () => {
    const result = yongsinRuled({ variant: 'rok-officer' }, '辛卯', '庚寅', '甲辰', '丙寅');
    expect(roleElements(result).yongsin).toBe('fire');
  });

  it('borderOutput bigeop: 경계 식상격이 약 쪽이고 인성이 보이지 않으면 비겁 (「伤官」 无印绶，宜用比劫)', () => {
    const pillars = ['己未', '癸酉', '戊戌', '庚申'] as const; // 돕는 힘 43%, 일지 戌 뿌리
    expect(roleElements(bordered({ balanced: 'leaning' }, ...pillars)).yongsin).toBe('fire');
    const result = bordered({ balanced: 'leaning', borderOutput: 'bigeop' }, ...pillars);
    expect(result).toMatchObject({ provisional: true, rule: { id: 'border-output-no-resource' } });
    expect(roleElements(result).yongsin).toBe('earth');
    // hold이면 경계 단계 행도 쓰지 않는다
    expect(bordered({ borderOutput: 'bigeop' }, ...pillars).status).toBe('undecided');
  });

  it('borderOutput bigeop-wealth: 인성이 있으면 재성이 보일 때 재성 (「伤官」 伤官亦旺，宜用财)', () => {
    const weakSide = ['癸亥', '乙卯', '壬申', '乙巳'] as const; // 인성 申
    const bigeop = bordered({ balanced: 'leaning', borderOutput: 'bigeop' }, ...weakSide);
    expect(roleElements(bigeop).yongsin).toBe('metal');
    const wealth = bordered({ balanced: 'leaning', borderOutput: 'bigeop-wealth' }, ...weakSide);
    expect(wealth.rule?.id).toBe('border-output-wealth-weak');
    expect(roleElements(wealth).yongsin).toBe('fire');
    const strongSide = ['己卯', '庚午', '甲寅', '丁卯'] as const; // 돕는 힘 52%
    const strong = bordered({ balanced: 'leaning', borderOutput: 'bigeop-wealth' }, ...strongSide);
    expect(strong.rule?.id).toBe('border-output-wealth-strong');
    expect(roleElements(strong).yongsin).toBe('earth');
  });

  it('officer-first: 신강에 식상·관살이 다 있으면 관살 (「論建祿月劫」): 甲 일간 辛卯 庚寅 甲辰 丙寅', () => {
    const pillars = ['辛卯', '庚寅', '甲辰', '丙寅'] as const;
    expect(roleElements(bordered({}, ...pillars)).yongsin).toBe('fire');
    const result = bordered({ variant: 'officer-first' }, ...pillars);
    expect(result.ruleOptions.variant).toBe('officer-first');
    expect(roleElements(result).yongsin).toBe('metal');
  });

  it('leaning: 경계이면 기우는 쪽 규칙으로 잠정 용신을 내고 provisional로 표시한다', () => {
    const weakSide = ['己亥', '丁卯', '庚申', '庚辰'] as const; // 돕는 힘 48%
    expect(yongsinRuled({}, ...weakSide)).toMatchObject({
      status: 'undecided',
      provisional: false,
    });
    const leaning = yongsinRuled({ balanced: 'leaning' }, ...weakSide);
    expect(leaning).toMatchObject({ status: 'decided', provisional: true });
    expect(roleElements(leaning).yongsin).toBe('metal');
    // 돕는 힘 52%: 신강 쪽 규칙(월령 관살)
    const strongSide = yongsinRuled({ balanced: 'leaning' }, '庚申', '壬午', '辛酉', '癸巳');
    expect(roleElements(strongSide).yongsin).toBe('fire');
  });

  it('leaning이어도 경계가 아닌 명조는 provisional이 아니다', () => {
    const result = yongsinRuled({ balanced: 'leaning' }, '辛卯', '庚寅', '甲辰', '丙寅');
    expect(result.provisional).toBe(false);
  });
});

describe('지금 기본값 (T7.4 자문 전 기본값)', () => {
  it('엔진 기본 옵션은 기본 프로파일의 용신 설정과 같다', () => {
    const { settings, tableVariants } = getSchoolProfile();
    expect(DEFAULT_YONGSIN_ROLE_OPTIONS).toEqual({
      variant: tableVariants['yongsin-roles'],
      diseaseHuisin: settings.yongsin.diseaseHuisin,
    });
    expect(DEFAULT_EOKBU_RULE_OPTIONS).toEqual({
      variant: tableVariants['eokbu-yongsin'],
      balanced: settings.yongsin.balanced,
      borderOutput: settings.yongsin.borderOutput,
    });
  });

  it('경계이면 기우는 쪽 규칙으로 잠정 용신을 낸다 (RV-006): 甲戌 丙寅 戊寅 丙辰', () => {
    const result = eokbuYongsin(analyzeStrength(chart('甲戌', '丙寅', '戊寅', '丙辰')));
    expect(result).toMatchObject({ status: 'decided', provisional: true });
  });

  it('기신은 용신을 극하는 오행이다 (RV-001): 甲 일간 乙丑 甲申 甲申 辛未', () => {
    const result = eokbuYongsin(analyzeStrength(chart('乙丑', '甲申', '甲申', '辛未')));
    expect(roleElements(result)).toMatchObject({ yongsin: 'water', gisin: 'earth' });
  });
});
