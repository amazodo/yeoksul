/**
 * 집 살펴보기 문장 (T15.2, FR-HS-02~04): 고른 점과 안내의 카드를 고른다.
 * 카드는 '@yeoksul/knowledge/house'에서 받아 넘긴다 (엔진은 카드 문장을 싣지 않는다).
 */
import type { HouseFacts, HouseItem, HouseNote, RuleCard } from '@yeoksul/knowledge';

import { conditionHolds } from '../chart/rule-match';
import { readingText, type InterpretationMode } from '../interpret/assemble';

/** 문장 하나 */
export interface HousePoint {
  readonly cardId: string;
  readonly title: string;
  readonly text: string;
  /** 해 볼 일. 빈 점에만 있다 */
  readonly remedy: string | null;
}

/** 말하지 않는 사실을 채우는 값. 고를 때는 태그로 한 묶음만 본다 */
const NEUTRAL_FACTS: HouseFacts = { 'house.item': 'size-empty', 'house.note': 'repair' };

/** 사실에 맞는 카드 한 장. 태그는 카드 묶음의 이름이다 */
function pointOf(
  cards: readonly RuleCard[],
  tag: string,
  facts: Partial<HouseFacts>,
  mode: InterpretationMode,
): HousePoint {
  const values = { ...NEUTRAL_FACTS, ...facts };
  const card = cards.find(
    (item) => item.then.tags.includes(tag) && conditionHolds(item.when, values),
  );
  if (card === undefined) throw new Error(`집 카드가 없습니다: ${JSON.stringify(facts)}`);
  const remedy = card.then.remedy ?? null;
  return { cardId: card.id, title: card.title, text: readingText(card, mode), remedy };
}

/** 빈 점이나 찬 점 하나의 풀이 */
export function readHouseItem(
  cards: readonly RuleCard[],
  item: HouseItem,
  mode: InterpretationMode,
): HousePoint {
  return pointOf(cards, 'item', { 'house.item': item }, mode);
}

/** 늘 함께 보이는 안내. 안내 카드의 태그는 안내의 이름과 같다 */
export function readHouseNote(
  cards: readonly RuleCard[],
  note: HouseNote,
  mode: InterpretationMode,
): HousePoint {
  return pointOf(cards, note, { 'house.note': note }, mode);
}
