/**
 * 화면 맨 아래 '참고' 칸의 재료 (T15.5). 본문에는 풀이만 두고, 근거·출처·셈법과 이 서비스가 정한 기준의 단서는
 * 모두 이 칸에 모은다. 다섯 분야(주역 점·날 고르기·자미두수·집·이름)가 함께 쓴다.
 */
import type { RuleCard } from '@yeoksul/knowledge';

import { citationsLabel } from '@/features/saju/yongsin-view';
import { webfontText } from '@/lib/hanja-forms';

/** 참고에 싣는 근거 하나 */
export interface ReferenceCard {
  readonly id: string;
  readonly title: string;
  /** 원문이나 자료의 요점 */
  readonly statement: string;
  readonly citations: string;
}

/** 참고에 싣는 설명 하나 */
export interface ReferenceNote {
  readonly title: string;
  readonly text: string;
}

/** 참고 칸에 낼 것 */
export interface ReferenceContent {
  /** 점수의 단서: 이 서비스가 정한 기준임을 적는다. 점수가 없는 화면은 null */
  readonly basis: string | null;
  /** 점수를 셈한 내역 */
  readonly parts: readonly string[];
  readonly notes: readonly ReferenceNote[];
  readonly cards: readonly ReferenceCard[];
}

/** 카드 ID들의 근거 (처음 나온 차례, 같은 카드는 한 번) */
export function referenceCardsOf(
  cardIds: readonly string[],
  cardById: ReadonlyMap<string, RuleCard>,
): ReferenceCard[] {
  return [...new Set(cardIds)].flatMap((id) => {
    const card = cardById.get(id);
    if (card === undefined) return [];
    return [
      {
        id,
        title: webfontText(card.title),
        statement: webfontText(card.then.statement),
        citations: webfontText(citationsLabel(card.sources)),
      },
    ];
  });
}
