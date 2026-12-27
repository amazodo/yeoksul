/**
 * 쉬운 모드 문단의 낱말 풀이 (T8.5 RV-027·054): 카드 쉬운 문장의 낱말이 모두 용어집 항목으로 이어지는지 본다.
 */
import { listGunghapCards } from '@yeoksul/knowledge/gunghap';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import { paragraphTermsOf } from './paragraph-terms';

describe('문단 낱말 풀이', () => {
  it('처음 나온 순서로, 같은 항목은 한 번 (관성·관살, 인성·인수는 한 항목)', () => {
    const text =
      '사주의 큰 짜임(격국)이 인수격(인성격이라고도 해요)이에요. 나를 다잡는 기운(관살)과 관성이 함께 있어요.';
    expect(paragraphTermsOf(text).map((entry) => entry.id)).toEqual([
      'gyeokguk',
      'inseong',
      'gwanseong',
    ]);
  });

  it("'공을 세운다' 같은 말은 낱말로 잇지 않는다", () => {
    expect(paragraphTermsOf('옛 책은 이 짜임이 큰 공을 세운다고 봐요.')).toEqual([]);
  });

  it('모든 카드 쉬운 문장의 낱말이 용어집에 있다 (없는 ID면 던진다)', () => {
    const cards = [...listRuleCards(), ...listGunghapCards()];
    const texts = cards.flatMap((card) => [card.then.easy ?? '', card.then.remedy ?? '']);
    const ids = new Set(texts.flatMap((text) => paragraphTermsOf(text).map((entry) => entry.id)));
    expect(ids.size).toBeGreaterThan(10);
    for (const entry of texts.flatMap((text) => paragraphTermsOf(text))) {
      expect(entry.easy.length).toBeGreaterThan(0);
    }
  });
});
