/**
 * 집 살펴보기 문장 (T15.2, FR-HS-02~04): 고른 점과 참고 설명의 카드를 고른다.
 * 카드는 '@yeoksul/knowledge/house'에서 받아 넘긴다 (엔진은 카드 문장을 싣지 않는다).
 */
import {
  HOUSE_AREAS,
  type HouseArea,
  type HouseFacts,
  type HouseItem,
  type HouseNote,
  type RuleCard,
} from '@yeoksul/knowledge';

import { conditionHolds } from '../chart/rule-match';
import { readingText } from '../interpret/assemble';

/** 문장 하나 */
export interface HousePoint {
  readonly cardId: string;
  readonly title: string;
  readonly text: string;
}

/** 공간마다의 점 하나 */
export interface HouseItemPoint extends HousePoint {
  readonly area: HouseArea;
  readonly isGood: boolean;
  /** 해 볼 일 */
  readonly remedy: string | null;
}

/** 말하지 않는 사실을 채우는 값. 고를 때는 태그로 한 묶음만 본다 */
const NEUTRAL_FACTS: HouseFacts = { 'house.item': 'view-wall', 'house.note': 'repair' };

/** 사실에 맞는 카드 한 장. 태그는 카드 묶음의 이름이다 */
function cardOf(cards: readonly RuleCard[], tag: string, facts: Partial<HouseFacts>): RuleCard {
  const values = { ...NEUTRAL_FACTS, ...facts };
  const card = cards.find(
    (item) => item.then.tags.includes(tag) && conditionHolds(item.when, values),
  );
  if (card === undefined) throw new Error(`집 카드가 없습니다: ${JSON.stringify(facts)}`);
  return card;
}

/** 공간마다의 점 하나의 풀이 */
export function readHouseItem(cards: readonly RuleCard[], item: HouseItem): HouseItemPoint {
  const card = cardOf(cards, 'item', { 'house.item': item });
  const { tags, remedy } = card.then;
  const area = HOUSE_AREAS.find((id) => tags.includes(id));
  if (area === undefined) throw new Error(`공간 태그가 없습니다: ${card.id}`);
  return {
    cardId: card.id,
    title: card.title,
    text: readingText(card, 'easy'),
    area,
    isGood: tags.includes('good'),
    remedy: remedy ?? null,
  };
}

/** 참고에 싣는 설명 */
export function readHouseNote(cards: readonly RuleCard[], note: HouseNote): HousePoint {
  const card = cardOf(cards, `note-${note}`, { 'house.note': note });
  return { cardId: card.id, title: card.title, text: readingText(card, 'easy') };
}
