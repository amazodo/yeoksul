import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import { analyzeChart } from '../chart/analyze';
import { chartFacts } from '../chart/facts';
import { PRE_REVIEW_BORDER, PRE_REVIEW_COMPARISON } from '../chart/pre-review-options.fixture';
import { matchRuleCards } from '../chart/rule-match';
import { analyzeStrength } from '../chart/strength';
import { compareYongsin } from '../chart/yongsin-comparison';
import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import {
  luckFacts,
  luckInteractionOf,
  luckPairRelationOf,
  type LuckInteraction,
  type LuckPairRelation,
} from './interaction';

/** '甲子' 같은 두 글자 → 간지 */
function ganji(text: string): Ganji {
  const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 연·월·일·시 간지 → 4주 (시가 null이면 시각 모름) */
function chart(year: string, month: string, day: string, hour: string | null): FourPillars {
  return {
    year: ganji(year),
    month: ganji(month),
    day: ganji(day),
    hour: hour === null ? null : ganji(hour),
  };
}

/** T7.4 이전 기본값의 억부·조후 비교 (사례의 역할은 이 기본값으로 적었다) */
function preReviewYongsin(pillars: FourPillars) {
  const strength = analyzeStrength(pillars, { border: PRE_REVIEW_BORDER });
  return { strength, yongsin: compareYongsin(pillars, strength, PRE_REVIEW_COMPARISON) };
}

/** T7.4 이전 기본값의 억부로 운 하나와 원국의 상호작용 */
function interactionOf(pillars: FourPillars, luck: string): LuckInteraction {
  return luckInteractionOf(pillars, ganji(luck), preReviewYongsin(pillars).yongsin.eokbu);
}

/** 관계를 '자리:종류' 글로 */
function relationTexts(items: readonly { position: string; relation: { kind: string } }[]) {
  return items.map((item) => `${item.position}:${item.relation.kind}`);
}

/** 운 카드 가운데 맞는 것의 id */
function luckCardIds(pillars: FourPillars, luck: string, versus: LuckPairRelation | null = null) {
  const { strength, yongsin } = preReviewYongsin(pillars);
  const base = chartFacts(pillars, analyzeChart(pillars), strength, yongsin);
  const facts = luckFacts(base, interactionOf(pillars, luck), versus);
  return matchRuleCards(listRuleCards(), facts)
    .map((card) => card.id)
    .filter((id) => id.startsWith('luck-'));
}

// 甲 일간 신강, 억부 용신 火(식상) · 희신 木 · 기신 金 · 구신 水 · 한신 土
const STRONG_WOOD = chart('辛卯', '庚寅', '甲辰', '丙寅');
// 戊 일간, 억부 용신 火 · 희신 木 · 기신 金 · 구신 水 · 한신 土
const EARTH = chart('甲子', '丙寅', '戊午', '庚申');

describe('운과 원국의 관계 (원국 관계 표 재사용)', () => {
  it('세운 丙午 × 辛卯 庚寅 甲辰 丙寅: 丙辛 합(水), 午卯 파, 寅午 반합 둘, 역할은 천간·지지 모두 용신', () => {
    const result = interactionOf(STRONG_WOOD, '丙午');
    expect(result.stemRelations).toEqual([
      { position: 'year', stem: '辛', relation: { kind: 'combination', element: 'water' } },
    ]);
    expect(relationTexts(result.branchRelations)).toEqual([
      'year:destruction',
      'month:half-combination',
      'hour:half-combination',
    ]);
    expect([result.stemRole, result.branchRole]).toEqual(['yongsin', 'yongsin']);
  });

  it('대운 甲申: 甲庚 충, 寅申 충·형(寅巳申), 卯申 원진, 申辰 반합 — 천간 희신·지지 기신', () => {
    const result = interactionOf(STRONG_WOOD, '甲申');
    expect(relationTexts(result.stemRelations)).toEqual(['month:clash']);
    expect(relationTexts(result.branchRelations)).toEqual([
      'year:wonjin',
      'month:clash',
      'month:punishment',
      'day:half-combination',
      'hour:clash',
      'hour:punishment',
    ]);
    expect([result.stemRole, result.branchRole]).toEqual(['huisin', 'gisin']);
  });

  it('운 지지가 원국 두 지지와 삼합을 갖추면 묶음으로 내고 그 국의 반합은 뺀다: 壬戌 × 寅·午 → 寅午戌 화국', () => {
    const result = interactionOf(EARTH, '壬戌');
    expect(result.groups).toEqual([
      {
        kind: 'three-combination',
        branches: ['寅', '午', '戌'],
        element: 'fire',
        positions: ['month', 'day'],
      },
    ]);
    expect(result.branchRelations).toEqual([]);
    expect(relationTexts(result.stemRelations)).toEqual(['month:clash']);
  });

  it('원국만으로 이미 갖춘 묶음은 운의 묶음으로 치지 않는다: 寅卯辰 방합 원국에 대운 卯', () => {
    const result = interactionOf(STRONG_WOOD, '丁卯');
    expect(result.groups).toEqual([]);
  });

  it('시각 모름이면 시주와의 관계는 없다', () => {
    const noHour = chart('辛卯', '庚寅', '甲辰', null);
    const result = interactionOf(noHour, '甲申');
    expect(result.branchRelations.some((item) => item.position === 'hour')).toBe(false);
    expect(relationTexts(result.stemRelations)).toEqual(['month:clash']);
  });

  it('억부가 용신을 정하지 않으면(경계 보류·특수 구조) 역할은 none', () => {
    const undecided = interactionOf(chart('己亥', '丁卯', '庚申', '庚辰'), '丙午');
    expect([undecided.stemRole, undecided.branchRole]).toEqual(['none', 'none']);
    const held = interactionOf(chart('甲寅', '丁卯', '乙未', '丁亥'), '丙午');
    expect([held.stemRole, held.branchRole]).toEqual(['none', 'none']);
  });
});

describe('세운과 대운 (「歲運論」 運沖歲)', () => {
  it('대운 壬子 · 세운 丙午: 천간 丙壬 충, 지지 子午 충', () => {
    expect(luckPairRelationOf(ganji('壬子'), ganji('丙午'))).toEqual({
      stemRelations: [{ kind: 'clash' }],
      branchRelations: [{ kind: 'clash' }],
    });
  });

  it('대운 庚辰 · 세운 乙酉: 乙庚 합(金), 辰酉 육합(金)', () => {
    const relation = luckPairRelationOf(ganji('庚辰'), ganji('乙酉'));
    expect(relation.stemRelations).toEqual([{ kind: 'combination', element: 'metal' }]);
    expect(relation.branchRelations.map((item) => item.kind)).toContain('six-combination');
  });
});

describe('운 규칙 카드 (luck-interaction)', () => {
  it('카드마다 출처가 있다', () => {
    const cards = listRuleCards().filter((card) => card.id.startsWith('luck-'));
    // T8.5: 일지 충은 일지 역할로 셋, 세운·대운 충은 일간 강약으로 둘
    expect(cards).toHaveLength(15);
    for (const card of cards) expect(card.sources.length).toBeGreaterThan(0);
  });

  it('원국만 볼 때는 운 카드가 하나도 맞지 않는다', () => {
    const facts = chartFacts(EARTH, analyzeChart(EARTH));
    const ids = matchRuleCards(listRuleCards(), facts).map((card) => card.id);
    expect(ids.filter((id) => id.startsWith('luck-'))).toEqual([]);
  });

  it('세운 甲子 × 戊午 일주: 천간 희신·지지 구신이라 갈리고, 子午 일지 충', () => {
    expect(luckCardIds(EARTH, '甲子')).toEqual([
      'luck-role-huisin',
      'luck-role-gusin',
      'luck-role-split',
      'luck-clash-day',
    ]);
  });

  it('대운 甲申 × 寅월: 월지 충과 천간·지지 갈림', () => {
    expect(luckCardIds(STRONG_WOOD, '甲申')).toEqual([
      'luck-role-huisin',
      'luck-role-gisin',
      'luck-role-split',
      'luck-clash-month',
    ]);
  });

  it('운 己巳 × 甲 일간: 甲己 합, 천간 한신·지지 용신', () => {
    expect(luckCardIds(STRONG_WOOD, '己巳')).toEqual([
      'luck-role-yongsin',
      'luck-role-hansin',
      'luck-combination-day-master',
    ]);
  });

  it('운 壬戌: 寅午戌 삼합', () => {
    expect(luckCardIds(EARTH, '壬戌')).toEqual([
      'luck-role-gusin',
      'luck-role-hansin',
      'luck-group',
    ]);
  });

  it('세운 丙午를 대운 壬子와 함께 보면 세운·대운 충 카드가 더해진다 (신강이라 경계 없는 쪽, T8.5)', () => {
    const versus = luckPairRelationOf(ganji('壬子'), ganji('丙午'));
    expect(luckCardIds(STRONG_WOOD, '丙午', versus)).toEqual([
      'luck-role-yongsin',
      'luck-versus-clash-strong',
    ]);
    expect(luckCardIds(STRONG_WOOD, '丙午')).toEqual(['luck-role-yongsin']);
  });
});
