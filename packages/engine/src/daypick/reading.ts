/**
 * 날 고르기의 참고 카드 (T13.3, T13.5에서 참고 칸으로 옮김): 까닭의 이름과 고르는 방법의 설명을 찾는다.
 * 카드는 '@yeoksul/knowledge/daypick'에서 받아 넘긴다 (엔진은 카드 문장을 싣지 않는다).
 */
import type { DayItem, DayNote, DaypickFacts, RuleCard } from '@yeoksul/knowledge';

import { conditionHolds } from '../chart/rule-match';
import { readingText } from '../interpret/assemble';

/** 문장 하나 */
export interface DaypickPoint {
  readonly cardId: string;
  readonly title: string;
  readonly text: string;
}

/** 카드 묶음의 태그 */
type DaypickTag = 'item' | 'note';

/** 말하지 않는 사실을 채우는 값. 고를 때는 태그로 한 묶음만 본다 */
const NEUTRAL_FACTS: DaypickFacts = { 'day.item': 'geon', 'day.note': 'weigh' };

/** 태그와 사실에 맞는 카드 한 장 */
function pointOf(
  cards: readonly RuleCard[],
  tag: DaypickTag,
  facts: Partial<DaypickFacts>,
): DaypickPoint {
  const values = { ...NEUTRAL_FACTS, ...facts };
  const card = cards.find(
    (item) => item.then.tags.includes(tag) && conditionHolds(item.when, values),
  );
  if (card === undefined) throw new Error(`날 고르기 카드가 없습니다: ${JSON.stringify(facts)}`);
  return { cardId: card.id, title: card.title, text: readingText(card, 'easy') };
}

/** 까닭 하나의 이름과 뜻 */
export function readDayItem(cards: readonly RuleCard[], item: DayItem): DaypickPoint {
  return pointOf(cards, 'item', { 'day.item': item });
}

/** 날을 고르는 방법의 설명 */
export function readDayNote(cards: readonly RuleCard[], note: DayNote): DaypickPoint {
  return pointOf(cards, 'note', { 'day.note': note });
}
