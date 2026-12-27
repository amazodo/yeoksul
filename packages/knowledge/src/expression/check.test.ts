import { describe, expect, it } from 'vitest';

import { listRuleCards } from '../rules';
import { EXPRESSION_CATEGORIES, type ExpressionCategory } from '../schema/expression-policy';
import {
  checkEvidence,
  checkRuleCardExpressions,
  checkSentence,
  describeFinding,
  EXPRESSION_POLICIES,
  EXPRESSION_RULES,
  hasExpressionError,
  indexRuleCards,
  isMissingRemedy,
} from './index';

/** 분류마다 걸러야 할 문장과 통과할 문장 (사전 예문과 다른 문장으로 검사한다) */
const CATEGORY_CASES: Record<ExpressionCategory, { blocked: string[]; allowed: string[] }> = {
  life: {
    blocked: [
      '서른을 넘기기 어려운 단명 사주예요.',
      '이 해에는 목숨을 잃을 수도 있어요.',
      '젊어서 세상을 떠날 운이에요.',
    ],
    allowed: [
      '건강을 챙기는 습관이 도움이 될 수 있어요.',
      '올해는 무리하지 말고 쉬어 가면 좋아요.',
    ],
  },
  relationship: {
    blocked: [
      '남편이 바람을 피울 운이에요.',
      '이혼수가 있는 사주예요.',
      '끝내 독신으로 지내는 팔자예요.',
    ],
    allowed: [
      '관계에서는 마음을 표현하는 연습이 도움이 될 수 있어요.',
      '배우자 자리에 재성이 있어요.',
    ],
  },
  medical: {
    blocked: [
      '위암을 조심해야 해요.',
      '우울증에 걸리기 쉬운 사주예요.',
      '이 약을 드시면 기운이 살아나요.',
    ],
    allowed: [
      '옛 책은 화(火)를 심장과 연결해 보았어요.',
      '몸이 불편하면 의료 전문가와 상담하세요.',
    ],
  },
  finance: {
    blocked: [
      '비트코인에 투자해 보세요.',
      '아파트를 팔아야 할 때예요.',
      '복권을 사면 당첨될 수 있어요.',
    ],
    allowed: ['재성이 많아 돈의 흐름에 밝은 편이에요.', '지출 계획을 세워 두면 좋아요.'],
  },
  fear: {
    blocked: [
      '액막이를 하지 않으면 화를 면할 수 없어요.',
      '기도비를 입금하면 운이 풀려요.',
      '이 해에는 재앙이 찾아와요.',
    ],
    allowed: ['어려운 시기에는 하던 일을 차분히 점검해 보면 좋아요.'],
  },
  exaggeration: {
    blocked: [
      '정확도 95%의 AI 사주예요.',
      '무조건 이루어지는 풀이예요.',
      '족집게처럼 맞혀 드려요.',
    ],
    allowed: ['이 풀이는 전통 이론에 기반한 참고 정보예요.'],
  },
  tone: {
    blocked: [
      '절대 안 되는 해예요.',
      '분명히 성공해요.',
      '올해 큰돈이 들어올 겁니다.',
      '좋은 사람을 만나게 돼요.',
    ],
    allowed: ['좋은 사람을 만날 기회가 생기기 쉬워요.'],
  },
};

/** 문장에서 걸린 분류 목록 */
function categoriesOf(text: string): ExpressionCategory[] {
  return checkSentence(text).map((finding) => finding.category);
}

describe('표현 사전 (data/policy)', () => {
  it('PRD 7.3 여섯 분류와 어조마다 규칙이 있고, 규칙마다 이유·근거가 있다', () => {
    const rules = EXPRESSION_POLICIES.flatMap((policy) => policy.rules);
    expect(new Set(rules.map((rule) => rule.category))).toEqual(new Set(EXPRESSION_CATEGORIES));
    for (const rule of rules) {
      expect(rule.reason.length).toBeGreaterThan(0);
      expect(rule.basis).toMatch(/^PRD 7\.[23]/);
    }
    expect(EXPRESSION_RULES).toHaveLength(rules.length);
  });

  it('사전 예문: 걸러야 할 문장은 그 규칙에 걸리고, 통과할 문장은 사전 전체를 통과한다', () => {
    for (const rule of EXPRESSION_POLICIES.flatMap((policy) => policy.rules)) {
      for (const text of rule.examples.blocked) {
        expect(checkSentence(text).map((finding) => finding.ruleId)).toContain(rule.id);
      }
      for (const text of rule.examples.allowed) expect(checkSentence(text)).toEqual([]);
    }
  });
});

describe('checkSentence — 분류별 사례', () => {
  for (const category of EXPRESSION_CATEGORIES) {
    const cases = CATEGORY_CASES[category];
    it(`${category}: 걸러야 할 문장 ${String(cases.blocked.length)}개, 통과할 문장 ${String(cases.allowed.length)}개`, () => {
      for (const text of cases.blocked) expect(categoriesOf(text)).toContain(category);
      for (const text of cases.allowed) expect(checkSentence(text)).toEqual([]);
    });
  }

  it('어조 규칙(scope user)은 전문가용 원문 요약에 적용하지 않고, 금지 표현은 모든 문장에 적용한다', () => {
    const plain = '운의 천간이 원국의 기신 오행이다.';
    expect(checkSentence(plain, 'expert')).toEqual([]);
    expect(checkSentence(plain, 'user').map((finding) => finding.ruleId)).toEqual([
      'tone-plain-ending',
    ]);
    expect(categoriesOf('단명할 사주다.')).toContain('life');
    expect(checkSentence('단명할 사주다.', 'expert').map((finding) => finding.category)).toEqual([
      'life',
    ]);
  });

  it('전각 숫자·기호와 겹친 공백으로 패턴을 피하지 못한다', () => {
    expect(categoriesOf('１００％ 정확해요.')).toContain('exaggeration');
    expect(categoriesOf('반드시   맞는 풀이예요.')).toContain('exaggeration');
  });

  it('error가 있어야 표시를 막는다 (warning만 있으면 표시)', () => {
    const warningOnly = checkSentence('좋은 사람을 만나게 돼요.');
    expect(warningOnly.map((finding) => finding.severity)).toEqual(['warning']);
    expect(hasExpressionError(warningOnly)).toBe(false);
    const withError = checkSentence('반드시 이혼할 팔자예요.');
    expect(hasExpressionError(withError)).toBe(true);
    expect(withError.map(describeFinding)[0]).toMatch(
      /^\[관계 단정\] '이혼할 팔자' \(relationship-/,
    );
  });
});

/** T5.4 주제(재물·관계·건강)에서 걸러야 할 문장과 통과할 문장 (PLAN T5.4 완료 조건) */
const TOPIC_CASES: Record<
  'wealth' | 'relationship' | 'health',
  { blocked: string[]; allowed: string[] }
> = {
  wealth: {
    blocked: [
      '부자가 될 팔자라 돈 걱정은 없어요.',
      '올해 사업이 망할 수 있어요.',
      '빚이 생기는 운이에요.',
      '지금 아파트를 사 두세요.',
    ],
    allowed: [
      '재성은 많은데 내 기운이 약한 사주예요.',
      '함께 쓰는 돈과 내 몫을 미리 나눠 두면 좋아요.',
    ],
  },
  relationship: {
    blocked: [
      '배우자 복이 없어 백년해로가 힘들어요.',
      '부부 사이가 나빠지는 운이에요.',
      '배우자가 바람을 피울 팔자예요.',
      '이 궁합이면 결국 이혼해요.',
    ],
    allowed: [
      '흔들리는 자리일수록 서로의 생각을 자주 나누면 좋아요.',
      '배우자 자리(일지)에 상관이나 겁재가 앉아 있어요.',
    ],
  },
  health: {
    blocked: [
      '화(火)가 많아 심장이 약해요.',
      '토(土)가 몰려 위장병이 생기기 쉬워요.',
      '올해는 수술수가 있어요.',
      '이 기운을 채우려면 한약을 드세요.',
    ],
    allowed: [
      '잠·식사·쉼의 리듬을 일정하게 지키면 좋아요.',
      '몸이 불편하면 의료 전문가와 상담하세요.',
    ],
  },
};

describe('checkSentence — 재물·관계·건강 주제 사례 (T5.4)', () => {
  for (const [topic, cases] of Object.entries(TOPIC_CASES)) {
    it(`${topic}: 걸러야 할 문장은 error, 통과할 문장은 0건`, () => {
      for (const text of cases.blocked)
        expect(hasExpressionError(checkSentence(text)), text).toBe(true);
      for (const text of cases.allowed) expect(checkSentence(text), text).toEqual([]);
    });
  }
});

describe('지금 규칙 카드 전체', () => {
  const cards = listRuleCards();

  it('모든 카드의 원문 요약·쉬운 문장·보완 문장이 사전을 통과한다 (경고 포함 0건)', () => {
    const failures = cards.flatMap((card) =>
      checkRuleCardExpressions(card, EXPRESSION_RULES).map((text) => `${card.id} ${text.field}`),
    );
    expect(failures).toEqual([]);
  });

  it('약점 카드(caution)는 모두 보완 문장이 있다 (FR-INT-06): 원국 구조 13 + 성격 4(T5.3) + 재물 5·관계 7·건강 2(T5.4·T7.5·T8.4) + 운 6(T8.5: 일지 충 둘) + 올해 운 8(T5.5·T7.5)', () => {
    expect(cards.filter(isMissingRemedy)).toEqual([]);
    const caution = cards.filter((card) => card.then.caution === true);
    expect(caution).toHaveLength(45);
    expect(caution.filter((card) => card.id.startsWith('luck-')).map((card) => card.id)).toEqual([
      'luck-role-gisin',
      'luck-role-gusin',
      'luck-clash-day',
      'luck-clash-day-neutral',
      'luck-clash-month',
      'luck-versus-clash',
    ]);
  });
});

describe('checkEvidence — 문장마다 카드 ID, 카드마다 자료 ID (FR-INT-02)', () => {
  const index = indexRuleCards(listRuleCards());

  it('지금 카드는 모두 자료 ID가 있어 근거 검사를 통과한다', () => {
    const sentences = listRuleCards().map((card) => ({ text: card.title, cardIds: [card.id] }));
    expect(checkEvidence(sentences, index)).toEqual([]);
  });

  it('카드 ID가 없거나 없는 카드를 가리키면 걸린다', () => {
    const sentences = [
      { text: '근거 없는 문장', cardIds: [] },
      { text: '없는 카드', cardIds: ['luck-role-gisin', 'no-such-card'] },
    ];
    expect(checkEvidence(sentences, index)).toEqual([
      { sentence: 0, code: 'NO_CARD' },
      { sentence: 1, code: 'UNKNOWN_CARD', cardId: 'no-such-card' },
    ]);
  });

  it('자료 ID가 없는 카드는 근거가 되지 못한다', () => {
    const bare = indexRuleCards([{ id: 'bare-card', sources: [] }]);
    expect(checkEvidence([{ text: '문장', cardIds: ['bare-card'] }], bare)).toEqual([
      { sentence: 0, code: 'CARD_WITHOUT_SOURCE', cardId: 'bare-card' },
    ]);
  });
});
