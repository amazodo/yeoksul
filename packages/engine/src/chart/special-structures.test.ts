/**
 * 특수 구조 (T3.7): 『滴天髓阐微』(DV-D33) 종격·일행득기·화기 원문 예제와 규칙 표, 고전 명조 대조.
 * 예제 명조 뒤 괄호는 T3.2 테스트셋 caseId 끝 세 자리다.
 * 예제는 T7.4 이전 기본값(가종 끔·전왕 basic·경계 보정 없음)으로 쓴 것이라 그 설정으로 본다. 지금 기본값은 맨 끝에서 본다.
 */

import { getSchoolProfile, STEMS, type SpecialStructureSettings } from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { loadClassicalCharts } from './classical-charts.fixture';
import { PRE_REVIEW_BORDER, PRE_REVIEW_SPECIAL } from './pre-review-options.fixture';
import { DEFAULT_SPECIAL_SETTINGS, eokbuJudgment, specialStructuresOf } from './special-structures';
import { analyzeStrength } from './strength';
import { isSpecialGyeokguk } from './structure-match';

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
/** T7.4 이전 기본값의 강약 (경계 보정 없음) */
function preReviewStrength(four: FourPillars) {
  return analyzeStrength(four, { border: PRE_REVIEW_BORDER });
}

/** 특수 구조 (T7.4 이전 기본값) */
function found(...pillars: [string, string, string, string]): string[] {
  const four = chart(...pillars);
  return specialStructuresOf(four, preReviewStrength(four), PRE_REVIEW_SPECIAL).map(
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
    const result = eokbuJudgment(four, preReviewStrength(four), { special: PRE_REVIEW_SPECIAL });
    expect(result.status).toBe('held');
    if (result.status !== 'held') return;
    expect(result.special.map((item) => item.kind)).toEqual(['jongjae']);
    expect(result.special[0]?.rule.quote).toContain('真从');
    expect(result.special[0]?.rule.sources?.[0]?.id).toBe('DV-D33');
  });

  it('특수 구조가 없으면 억부 용신을 그대로 낸다', () => {
    const four = chart('甲子', '丙寅', '戊午', '庚申');
    const strength = preReviewStrength(four);
    expect(specialStructuresOf(four, strength, PRE_REVIEW_SPECIAL)).toEqual([]);
    expect(eokbuJudgment(four, strength, { special: PRE_REVIEW_SPECIAL }).status).not.toBe('held');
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

describe('고전 명조 대조 (T3.2 테스트셋)', () => {
  const { charts, judgments } = loadClassicalCharts();
  const gyeokguk = new Map(
    judgments.filter((row) => row.item === 'gyeokguk').map((row) => [row.caseId, row.value]),
  );
  const outcomes = [...charts].map(([caseId, four]) => ({
    expected: gyeokguk.get(caseId) ?? '',
    kinds: specialStructuresOf(four, preReviewStrength(four), PRE_REVIEW_SPECIAL).map(
      (item) => item.kind,
    ),
  }));

  it('원문 특수격 40건 중 28건 이상 보류, 그 가운데 21건 이상 이름(전왕·화기는 오행까지) 일치', () => {
    const special = outcomes.filter((item) => isSpecialGyeokguk(item.expected));
    const held = special.filter((item) => item.kinds.length > 0);
    expect(special).toHaveLength(40);
    expect(held.length).toBeGreaterThanOrEqual(28);
    expect(
      held.filter((item) => item.kinds.some((kind) => kind === item.expected)).length,
    ).toBeGreaterThanOrEqual(21);
  });

  it('특수격이 아닌 210건 중 보류는 36건 이하 (T3.7 기록 시점)', () => {
    const others = outcomes.filter((item) => !isSpecialGyeokguk(item.expected));
    expect(others).toHaveLength(210);
    expect(others.filter((item) => item.kinds.length > 0).length).toBeLessThanOrEqual(36);
  });
});

describe('특수 구조 조건 옵션 (T4.4, 규칙표 3-①)', () => {
  /** 설정 하나를 바꿔 찾은 특수 구조를 '규칙 ID:이름'으로 */
  function foundWith(
    patch: Partial<SpecialStructureSettings>,
    ...pillars: [string, string, string, string]
  ): string[] {
    const four = chart(...pillars);
    const settings = { ...PRE_REVIEW_SPECIAL, ...patch };
    return specialStructuresOf(four, preReviewStrength(four), settings).map(
      (item) => `${item.rule.id}:${item.kind}`,
    );
  }

  it('boundRoots: 이웃 지지와 합·반합에 묶인 뿌리는 뿌리로 치지 않는다 (戊辰 일지가 子월과 子辰 반합)', () => {
    const pillars = ['辛亥', '庚子', '戊辰', '癸亥'] as const;
    expect(found(...pillars)).toEqual([]);
    expect(foundWith({ boundRoots: true }, ...pillars)).toEqual(['follow-weak:jongjae']);
  });

  it('falseFollow: 돕는 힘 20~30%이고 뿌리가 없으면 가종으로 보류한다 (「假从」)', () => {
    const pillars = ['乙丑', '甲申', '甲申', '辛未'] as const;
    expect(found(...pillars)).toEqual([]);
    expect(foundWith({ falseFollow: true }, ...pillars)).toEqual(['follow-weak-false:jongsal']);
  });

  it('followChild wealth: 종아는 재성이 있어야 한다', () => {
    const noWealth = ['己未', '丁丑', '丙戌', '戊戌'] as const;
    expect(found(...noWealth)).toEqual(['follow-child:jonga']);
    expect(foundWith({ followChild: 'wealth' }, ...noWealth)).toEqual([]);
  });

  it('followStrong ratio: 인성이 비겁보다 셀 때만 종강, 아니면 종왕', () => {
    const pillars = ['戊辰', '戊午', '戊申', '己未'] as const;
    expect(found(...pillars)).toEqual(['follow-strong:jonggang']);
    expect(foundWith({ followStrong: 'ratio' }, ...pillars)).toEqual(['follow-strong:jongwang']);
  });

  it('hwagi strict: 합할 짝이 둘이면 화기로 보지 않는다 (乙卯 乙酉 庚寅 壬午)', () => {
    expect(found('乙卯', '乙酉', '庚寅', '壬午')).toEqual(['hwagi-metal:hwagi.metal']);
    expect(foundWith({ hwagi: 'strict' }, '乙卯', '乙酉', '庚寅', '壬午')).toEqual([]);
    // 짝 丁이 하나, 뿌리·극하는 金이 없으면 strict에서도 화기 (종아와 함께 보류)
    expect(foundWith({ hwagi: 'strict' }, '己卯', '丁卯', '壬午', '癸卯')).toContain(
      'hwagi-wood:hwagi.wood',
    );
  });

  it('jeonwang no-wealth: 재성이 드러나고 식상이 없으면 전왕으로 보지 않는다 (戊 일간에 壬, T7.4 RV-011)', () => {
    expect(found('壬辰', '己未', '戊戌', '丁丑')).toContain('jeonwang-earth:jeonwang.earth');
    expect(foundWith({ jeonwang: 'no-wealth' }, '壬辰', '己未', '戊戌', '丁丑')).not.toContain(
      'jeonwang-earth:jeonwang.earth',
    );
    // 식상(辛)이 있으면 재성(壬)과 다투지 않으니 전왕 그대로 (「形象」 독상 先要四柱有食有伤)
    expect(foundWith({ jeonwang: 'no-wealth' }, '辛未', '辛丑', '戊辰', '壬戌')).toEqual([
      'jeonwang-earth:jeonwang.earth',
    ]);
    expect(foundWith({ jeonwang: 'no-wealth' }, '甲寅', '丁卯', '乙未', '丁亥')).toEqual([
      'jeonwang-wood:jeonwang.wood',
    ]);
  });
});

describe('지금 기본값 (T7.4 자문 전 기본값)', () => {
  it('엔진 기본 조건은 기본 프로파일의 특수 구조 설정과 같다', () => {
    expect(DEFAULT_SPECIAL_SETTINGS).toEqual(getSchoolProfile().settings.special);
  });

  it('전왕은 보류하지 않고 식상으로 흘려보내는 순세 용신을 낸다 (T8.3 RV-037, 「形象」 独象喜行化地): 戊 일간 辛未 辛丑 戊辰 壬戌 (006)', () => {
    const four = chart('辛未', '辛丑', '戊辰', '壬戌');
    const result = eokbuJudgment(four, analyzeStrength(four));
    expect(result.status).toBe('decided');
    if (result.status !== 'decided' || !('special' in result)) throw new Error('순세 용신이 아님');
    expect(result.special.map((item) => item.kind)).toEqual(['jeonwang.earth']);
    expect(result.roles.find((role) => role.role === 'yongsin')).toMatchObject({
      element: 'metal',
      tenGodGroup: 'siksang',
    });
    const held = eokbuJudgment(four, analyzeStrength(four), {
      special: { ...DEFAULT_SPECIAL_SETTINGS, jeonwangYongsin: 'hold' },
    });
    expect(held.status).toBe('held');
  });

  it('식상이 보이지 않는 전왕은 그대로 보류한다: 乙 일간 癸未 乙卯 乙亥 癸未', () => {
    const four = chart('癸未', '乙卯', '乙亥', '癸未');
    const strength = analyzeStrength(four);
    expect(specialStructuresOf(four, strength).map((item) => item.kind)).toEqual(['jeonwang.wood']);
    expect(eokbuJudgment(four, strength).status).toBe('held');
  });

  /** 보류한 사주의 잠정 용신 오행과 쓴 규칙 (기본 프로파일) */
  function tentativeOf(...pillars: [string, string, string, string]) {
    const four = chart(...pillars);
    const result = eokbuJudgment(four, analyzeStrength(four));
    if (result.status !== 'held') throw new Error('보류가 아님');
    const yongsin = result.tentative?.roles.find((role) => role.role === 'yongsin');
    return { element: yongsin?.element, rule: result.tentative?.rule?.id ?? null };
  }

  it('보류한 사주에는 특수 구조가 아니라고 볼 때의 잠정 용신을 함께 담는다 (T9.1)', () => {
    // 종강인데 식상이 보임 → 식상 (013 用金明矣, 116 用年干壬水)
    expect(tentativeOf('戊申', '戊午', '戊戌', '戊午')).toEqual({ element: 'metal', rule: null });
    expect(tentativeOf('壬申', '戊申', '庚辰', '甲申')).toEqual({ element: 'water', rule: null });
    // 가종·종아 → 억부 규칙 (087 寅中甲木为用), 관살이 가장 세고 인성이 없음 → 식신제살 (076)
    expect(tentativeOf('己丑', '辛未', '丙寅', '己丑')).toEqual({
      element: 'wood',
      rule: 'weak-output',
    });
    expect(tentativeOf('戊辰', '戊午', '壬辰', '甲辰')).toEqual({
      element: 'wood',
      rule: 'weak-official-output',
    });
  });

  it('식상이 없는 전왕과 heldYongsin: hold는 잠정 용신을 내지 않는다 (T9.1)', () => {
    expect(tentativeOf('癸未', '乙卯', '乙亥', '癸未').element).toBeUndefined();
    const four = chart('戊申', '戊午', '戊戌', '戊午');
    const special = { ...DEFAULT_SPECIAL_SETTINGS, heldYongsin: 'hold' } as const;
    expect(eokbuJudgment(four, analyzeStrength(four), { special })).toMatchObject({
      status: 'held',
      tentative: null,
    });
  });

  it('followChild ratio-month: 월령이 식상이 아니면 종아로 보지 않는다 (T8.3 RV-039 옵션, 기본 끔 — 「顺局」 例7 辰월 종아를 놓친다)', () => {
    const four = chart('庚子', '庚辰', '戊申', '辛酉');
    const strength = analyzeStrength(four);
    const kinds = (settings: SpecialStructureSettings) =>
      specialStructuresOf(four, strength, settings).map((item) => item.rule.id);
    expect(kinds(DEFAULT_SPECIAL_SETTINGS)).toEqual(['follow-child']);
    expect(kinds({ ...DEFAULT_SPECIAL_SETTINGS, followChild: 'ratio-month' })).toEqual([]);
  });

  it('가종을 보류로 본다 (RV-010): 甲 일간 乙丑 甲申 甲申 辛未', () => {
    const four = chart('乙丑', '甲申', '甲申', '辛未');
    const kinds = specialStructuresOf(four, analyzeStrength(four)).map((item) => item.rule.id);
    expect(kinds).toEqual(['follow-weak-false']);
  });
});
