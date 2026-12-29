import { describe, expect, it } from 'vitest';

import { checkExpression, checkRuleCardExpressions, EXPRESSION_RULES } from './expression';
import { checkSentence } from './expression';
import { getGunghapRows, listGunghapCards } from './gunghap';
import { listRuleCards } from './rules';
import { GUNGHAP_BONDS, GUNGHAP_FACTS, GUNGHAP_GIVES } from './schema/gunghap-facts';
import type { Condition, RuleCard } from './schema/rule-card';

const CARDS = listGunghapCards();

/** 조건에 나온 사실 이름을 모두 모은다 */
function factsOf(condition: Condition): string[] {
  if ('all' in condition) return condition.all.flatMap(factsOf);
  if ('any' in condition) return condition.any.flatMap(factsOf);
  if ('not' in condition) return factsOf(condition.not);
  return [condition.fact];
}

/** 이 태그가 붙은 카드 */
function tagged(tag: string): RuleCard[] {
  return CARDS.filter((card) => card.then.tags.includes(tag));
}

/** 문장이 걸린 규칙 ID (사용자에게 보이는 문장으로 검사) */
function blockedBy(text: string): string[] {
  return checkExpression(text, 'user', EXPRESSION_RULES).map((finding) => finding.ruleId);
}

describe('궁합 카드 (T10.3, T10.4)', () => {
  it('33장: 필요한 기운 14, 오행 보완 6, 일지 7, 일간 3, 일주 1, 사이 전체 2', () => {
    expect(CARDS).toHaveLength(33);
    const tags = [
      'needed-element',
      'element-fill',
      'day-branch',
      'day-stem',
      'day-pillar',
      'plain',
    ];
    expect(tags.map((tag) => tagged(tag).length)).toEqual([14, 6, 7, 3, 1, 2]);
  });

  it('개인 풀이 카드와 섞이지 않는다', () => {
    const personal = new Set(listRuleCards().map((card) => card.id));
    expect(CARDS.filter((card) => personal.has(card.id))).toEqual([]);
    expect(listRuleCards().filter((card) => card.then.tags.includes('gunghap'))).toEqual([]);
  });

  it('모든 문장에 근거 자료 ID가 있고 확신은 낮음이다 (FR-GH-07)', () => {
    for (const card of CARDS) {
      expect(card.sources.length, card.id).toBeGreaterThan(0);
      expect(card.confidence, card.id).toBe('low');
      expect(card.then.easy, card.id).toBeDefined();
    }
  });

  it('금지 표현이 없다', () => {
    expect(CARDS.flatMap((card) => checkRuleCardExpressions(card, EXPRESSION_RULES))).toEqual([]);
  });

  it('맞춰 갈 점에는 해 볼 방법이 있고, 잘 맞는 점과 겹치지 않는다 (FR-GH-06·07)', () => {
    const cautions = CARDS.filter((card) => card.then.caution === true);
    expect(cautions.map((card) => card.id)).toEqual([
      'gunghap-day-branch-combination-punishment',
      'gunghap-day-branch-clash',
      'gunghap-day-branch-punishment',
      'gunghap-day-branch-same-punishment',
      'gunghap-day-stem-clash',
    ]);
    for (const card of CARDS) {
      expect(card.then.remedy !== undefined, card.id).toBe(card.then.caution === true);
    }
    expect(cautions.filter((card) => card.then.tags.includes('good-fit'))).toEqual([]);
  });

  it('채워 주는 점이 뚜렷하지 않은 것은 맞춰 갈 점도 잘 맞는 점도 아니다 (T10.1)', () => {
    for (const id of [
      'gunghap-needed-none-mine',
      'gunghap-needed-none-partner',
      'gunghap-needed-none-mutual',
      'gunghap-plain',
      'gunghap-adjust-only',
    ]) {
      const card = CARDS.find((item) => item.id === id);
      expect(card?.then.caution, id).toBeUndefined();
      expect(card?.then.tags, id).not.toContain('good-fit');
    }
  });

  it('용신에 기대는 카드는 학파 차이를, 일지·일간 카드는 요즘 방식이거나 옛 글이 없음을 밝힌다', () => {
    for (const card of tagged('needed-element')) expect(card.then.statement).toContain('학파');
    for (const card of ['day-branch', 'day-stem', 'day-pillar'].flatMap(tagged)) {
      expect(card.then.statement, card.id).toMatch(/요즘 방식|옛 글은 찾지 못했다/);
    }
  });

  it('등록한 사실을 모두 쓴다', () => {
    const used = new Set(CARDS.flatMap((card) => factsOf(card.when)));
    expect([...used].sort()).toEqual(Object.keys(GUNGHAP_FACTS).sort());
  });
});

describe('두 사람용 금지 표현 (T10.3)', () => {
  it.each([
    ['두 사람은 상극이에요.', 'gunghap-verdict'],
    ['속궁합이 좋은 편이에요.', 'gunghap-verdict'],
    ['두 분의 궁합 등급은 A예요.', 'gunghap-verdict'],
    ['이 만남은 피하는 게 좋아요.', 'gunghap-decision'],
    ['올해 안에 결혼하세요.', 'gunghap-decision'],
    ['언젠가 갈라설 수 있어요.', 'gunghap-decision'],
    ['아내가 내 복을 빼앗는 짝이에요.', 'gunghap-blame'],
    ['상대 때문에 힘든 사이예요.', 'gunghap-blame'],
  ])('막는다: %s', (text, ruleId) => {
    expect(blockedBy(text)).toContain(ruleId);
  });

  it.each([
    '서로 닮은 점을 찾기 쉬운 사이로 읽어요.',
    '함께 정할 일은 충분히 이야기한 뒤에 정하면 좋아요.',
    '좋은 점 3가지와 맞춰 갈 점 1가지를 골랐어요.',
    '결혼과 관계의 결정은 두 사람의 대화가 먼저예요.',
    '상대에게 많은 기운이 내게 필요한 기운을 북돋워 줘요.',
  ])('막지 않는다: %s', (text) => {
    expect(blockedBy(text)).toEqual([]);
  });
});

describe('두 사람 사이를 부르는 한 줄 (T18.7)', () => {
  const lines = getGunghapRows('gunghap-lines');
  const bonds = getGunghapRows('gunghap-bonds');

  it('만나는 모습 다섯과 주고받는 넷의 짝이 빠짐없이 하나씩, 해 볼 일이 모습마다 하나씩 있다', () => {
    const pairs = GUNGHAP_BONDS.flatMap((bond) => GUNGHAP_GIVES.map((give) => `${bond} ${give}`));
    expect(lines.map((row) => `${row.bond} ${row.give}`)).toEqual(pairs);
    expect(bonds.map((row) => row.bond)).toEqual([...GUNGHAP_BONDS]);
  });

  it('모두 다른 말이고 사이로 끝나며, 점수·성별·금지 표현이 없다', () => {
    expect(new Set(lines.map((row) => row.headline)).size).toBe(lines.length);
    expect(lines.filter((row) => !row.headline.endsWith(' 사이'))).toEqual([]);
    for (const text of [...lines.map((row) => row.headline), ...bonds.map((row) => row.tip)]) {
      expect(text).not.toMatch(
        /\d|점수|등급|남편|아내|부부|연인|결혼|이혼|남자|여자|[\u4e00-\u9fff]/u,
      );
      expect(checkSentence(text, 'user'), text).toEqual([]);
    }
  });
});
