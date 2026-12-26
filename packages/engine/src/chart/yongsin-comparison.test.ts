/**
 * 억부·조후 용신 비교 (T3.8): 관계 분류, 관계마다 설명 카드 하나, 조후의 보름 나누기, 고전 명조 대조.
 */

import { YONGSIN_RELATIONS } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import { monthHalfOf, solarTermsOfYear } from '../calendar/solar-terms';
import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { analyzeChart } from './analyze';
import { loadClassicalCharts } from './classical-charts.fixture';
import { chartFacts } from './facts';
import { johuYongsin } from './johu-yongsin';
import { PRE_REVIEW_BORDER, PRE_REVIEW_COMPARISON } from './pre-review-options.fixture';
import { matchRuleCards } from './rule-match';
import { analyzeStrength } from './strength';
import { elementOfJudgment, isSpecialGyeokguk } from './structure-match';
import { compareYongsin } from './yongsin-comparison';

/** 간지 두 글자 → 간지 */
function g(text: string): Ganji {
  const index = ganjiIndex(text.charAt(0) as Ganji['stem'], text.charAt(1) as Ganji['branch']);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** '甲子 丙寅 戊午 庚申' → 네 기둥 (시주가 '-'이거나 비면 모름) */
function chart(text: string): FourPillars {
  const [year = '', month = '', day = '', hour = '-'] = text.split(' ');
  const unknown = hour === '-' || hour === '';
  return { year: g(year), month: g(month), day: g(day), hour: unknown ? null : g(hour) };
}

/** T7.4 이전 기본값의 강약 (사례는 이 기본값으로 골랐다) */
function preReviewStrength(pillars: FourPillars) {
  return analyzeStrength(pillars, { border: PRE_REVIEW_BORDER });
}

/** T7.4 이전 기본 설정으로 비교 */
function compare(text: string, monthHalf?: 'early' | 'late') {
  const pillars = chart(text);
  const options = monthHalf === undefined ? {} : { monthHalf };
  return compareYongsin(pillars, preReviewStrength(pillars), {
    ...PRE_REVIEW_COMPARISON,
    ...options,
  });
}

/** 조후 주·보조 천간 문자열 */
function johuStems(text: string, monthHalf?: 'early' | 'late'): [string, string] {
  const johu = johuYongsin(chart(text), undefined, monthHalf);
  return [
    johu.primary.map((item) => item.stem).join(''),
    johu.auxiliary.map((item) => item.stem).join(''),
  ];
}

/** 관계마다 예시 명조 (T3.2 테스트셋에서 고름) */
const EXAMPLES: Readonly<Record<(typeof YONGSIN_RELATIONS)[number], string>> = {
  // 乙 亥월 신강: 억부 화, 조후 丙
  same: '丙子 己亥 乙丑 壬午',
  // 丁 丑월 신강: 억부 토, 조후 甲 / 庚癸戊
  'johu-auxiliary': '丁巳 癸丑 丁卯 丙午',
  // 甲 酉월 신약: 억부 수, 조후 丁(화는 기신)
  conflict: '壬午 己酉 甲申 甲子',
  // 戊 子월 신약: 억부 토, 조후 丙(화는 희신)
  'johu-favorable': '癸酉 甲子 戊子 戊午',
  // 甲 戌월 신약: 억부 목, 조후 丁(화는 한신)
  different: '丁亥 庚戌 甲辰 壬申',
  // 종재 (T3.7)
  'eokbu-held': '壬寅 壬寅 庚寅 戊寅',
  // 중화
  'eokbu-undecided': '己亥 丁卯 庚申 庚辰',
};

describe('억부·조후 관계', () => {
  it.each(Object.entries(EXAMPLES))('%s: %s', (relation, text) => {
    expect(compare(text).relation).toBe(relation);
  });

  it('부딪히는 명조는 억부 용신과 조후 용신을 모두 낸다', () => {
    const result = compare(EXAMPLES.conflict);
    expect(result.eokbu.status).toBe('decided');
    if (result.eokbu.status !== 'decided') return;
    expect(result.eokbu.roles.find((item) => item.role === 'yongsin')?.element).toBe('water');
    expect(result.johu.primary.map((item) => item.stem)).toEqual(['丁']);
    expect(result.eokbu.roles.find((item) => item.element === 'fire')?.role).toBe('gisin');
  });
});

describe('설명 규칙 카드 (yongsin-comparison)', () => {
  const cards = listRuleCards().filter((card) => card.id.startsWith('yongsin-relation-'));

  it('관계마다 카드가 하나씩 있고, 카드마다 근거 자료 ID가 있다', () => {
    expect(cards).toHaveLength(YONGSIN_RELATIONS.length);
    for (const card of cards) expect(card.sources.length).toBeGreaterThan(0);
  });

  it.each(Object.entries(EXAMPLES))(
    '%s 명조에는 그 관계의 카드 하나만 걸린다',
    (relation, text) => {
      const pillars = chart(text);
      const strength = preReviewStrength(pillars);
      const yongsin = compareYongsin(pillars, strength, PRE_REVIEW_COMPARISON);
      const facts = chartFacts(pillars, analyzeChart(pillars), strength, yongsin);
      expect(matchRuleCards(cards, facts).map((card) => card.id)).toEqual([
        `yongsin-relation-${relation}`,
      ]);
    },
  );
});

describe('조후 보름 나누기 — 그달 중기 앞/뒤', () => {
  it('乙 午월: 앞 보름 癸, 뒤 보름(夏至 뒤) 丙癸. 보름을 모르면 앞 보름 위주로 합친 값', () => {
    expect(johuStems('甲子 庚午 乙卯 甲申')).toEqual(['癸', '丙庚辛']);
    expect(johuStems('甲子 庚午 乙卯 甲申', 'early')).toEqual(['癸', '丙庚辛']);
    expect(johuStems('甲子 庚午 乙卯 甲申', 'late')).toEqual(['丙癸', '庚辛']);
  });

  it('乙 酉월 (秋分 뒤 丙 먼저), 癸 辰월 (穀雨 뒤 辛甲 보조)', () => {
    expect(johuStems('甲寅 癸酉 乙卯 丙子', 'early')).toEqual(['癸', '']);
    expect(johuStems('甲寅 癸酉 乙卯 丙子', 'late')).toEqual(['丙', '癸']);
    expect(johuStems('甲辰 戊辰 癸亥 壬子', 'early')).toEqual(['丙', '']);
    expect(johuStems('甲辰 戊辰 癸亥 壬子', 'late')).toEqual(['丙', '辛甲']);
  });

  it('나뉘지 않은 칸은 보름을 줘도 그대로이고 half는 null', () => {
    const johu = johuYongsin(chart('丙子 己亥 乙丑 壬午'), undefined, 'late');
    expect(johu.half).toBeNull();
    expect(johu.primary.map((item) => item.stem)).toEqual(['丙']);
  });

  it('보름에 따라 관계가 바뀔 수 있다: 乙 酉월 신강(억부 금)은 앞 보름 한신(癸), 뒤 보름 구신(丙)', () => {
    expect(compare('甲寅 癸酉 乙卯 丙子', 'early').relation).toBe('different');
    expect(compare('甲寅 癸酉 乙卯 丙子', 'late').relation).toBe('conflict');
  });

  it('monthHalfOf: 절입부터 중기 전까지 앞 보름, 중기 순간부터 뒤 보름', () => {
    const terms = solarTermsOfYear(2024);
    const at = (id: string) => terms.find((moment) => moment.term.id === id)?.instant;
    const haji = at('haji');
    const mangjong = at('mangjong');
    if (haji === undefined || mangjong === undefined) throw new Error('절기 없음');
    expect(monthHalfOf(mangjong)).toBe('early');
    expect(monthHalfOf({ epochMilliseconds: haji.epochMilliseconds - 60_000 })).toBe('early');
    expect(monthHalfOf(haji)).toBe('late');
  });
});

describe('고전 명조 대조 (T3.2 테스트셋, 특수격 제외 용신 137건)', () => {
  const { charts, judgments } = loadClassicalCharts();
  const special = new Set(
    judgments
      .filter((row) => row.item === 'gyeokguk' && isSpecialGyeokguk(row.value))
      .map((row) => row.caseId),
  );
  const outcomes = judgments
    .filter((row) => row.item === 'yongsin' && row.value !== 'undecided')
    .filter((row) => !special.has(row.caseId))
    .map((row) => {
      const pillars = charts.get(row.caseId);
      if (pillars === undefined) throw new Error(`명조 없음: ${row.caseId}`);
      const expected = elementOfJudgment(row.value);
      const result = compareYongsin(pillars, preReviewStrength(pillars), PRE_REVIEW_COMPARISON);
      const eokbu =
        result.eokbu.status === 'decided'
          ? result.eokbu.roles.find((item) => item.role === 'yongsin')?.element
          : undefined;
      return {
        relation: result.relation,
        eokbu: eokbu === expected,
        johu: result.johu.primary.some((item) => item.element === expected),
      };
    });

  it('억부 40건·조후 주용신 48건·어느 한쪽 69건 이상 일치 (T3.8 기록 시점, 억부는 특수 구조 보류 뒤)', () => {
    expect(outcomes).toHaveLength(137);
    expect(outcomes.filter((item) => item.eokbu).length).toBeGreaterThanOrEqual(40);
    expect(outcomes.filter((item) => item.johu).length).toBeGreaterThanOrEqual(48);
    expect(outcomes.filter((item) => item.eokbu || item.johu).length).toBeGreaterThanOrEqual(69);
  });

  it('부딪히는 30건에서 원문은 억부 쪽과 15건, 조후 쪽과 5건 맞는다', () => {
    const conflict = outcomes.filter((item) => item.relation === 'conflict');
    expect(conflict).toHaveLength(30);
    expect(conflict.filter((item) => item.eokbu)).toHaveLength(15);
    expect(conflict.filter((item) => item.johu)).toHaveLength(5);
  });
});

describe('조후 급 표시 (T4.4, 규칙표 3-②)', () => {
  it('한여름 巳午未월에 水가 일간 밖의 천간·지장간에 하나도 없으면 조후 급', () => {
    expect(compare('丁卯 乙巳 丁卯 乙巳').johuUrgent).toBe(true);
    expect(compare('己巳 庚午 丙午 甲午').johuUrgent).toBe(true);
  });

  it('한겨울 亥子丑월은 火를 본다. 일간 자신의 火는 세지 않는다', () => {
    expect(compare('癸亥 甲子 丙子 庚子').johuUrgent).toBe(true);
    expect(compare('丙子 己亥 乙丑 壬午').johuUrgent).toBe(false); // 연간 丙, 午의 丁
  });

  it('극단 계절이 아니면 조후 급이 아니다', () => {
    expect(compare('甲戌 丙寅 戊寅 丙辰').johuUrgent).toBe(false);
  });
});
