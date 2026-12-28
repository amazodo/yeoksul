/**
 * 날 고르기 문장 (T13.3, FR-DP-03~05): 갈래, 까닭, 손 없는 날의 카드를 고른다.
 * 카드는 '@yeoksul/knowledge/daypick'에서 받아 넘긴다 (엔진은 카드 문장을 싣지 않는다).
 */
import type { DayGroup, DayItem, DaypickFacts, RuleCard } from '@yeoksul/knowledge';

import { conditionHolds } from '../chart/rule-match';
import { readingText, type InterpretationMode } from '../interpret/assemble';

/** 문장 하나 */
export interface DaypickPoint {
  readonly cardId: string;
  readonly title: string;
  readonly text: string;
}

/** 카드 묶음의 태그 */
type DaypickTag = 'group' | 'item' | 'sonless';

/** 말하지 않는 사실을 채우는 값. 고를 때는 태그로 한 묶음만 본다 */
const NEUTRAL_FACTS: DaypickFacts = {
  'day.item': 'geon',
  'day.group': 'plain',
  'day.sonless': false,
};

/** 태그와 사실에 맞는 카드 한 장 */
function pointOf(
  cards: readonly RuleCard[],
  tag: DaypickTag,
  facts: Partial<DaypickFacts>,
  mode: InterpretationMode,
): DaypickPoint {
  const values = { ...NEUTRAL_FACTS, ...facts };
  const card = cards.find(
    (item) => item.then.tags.includes(tag) && conditionHolds(item.when, values),
  );
  if (card === undefined) throw new Error(`날 고르기 카드가 없습니다: ${JSON.stringify(facts)}`);
  return { cardId: card.id, title: card.title, text: readingText(card, mode) };
}

/** 갈래의 뜻 */
export function readDayGroup(
  cards: readonly RuleCard[],
  group: DayGroup,
  mode: InterpretationMode,
): DaypickPoint {
  return pointOf(cards, 'group', { 'day.group': group }, mode);
}

/** 까닭 하나의 뜻 */
export function readDayItem(
  cards: readonly RuleCard[],
  item: DayItem,
  mode: InterpretationMode,
): DaypickPoint {
  return pointOf(cards, 'item', { 'day.item': item }, mode);
}

/** 손 없는 날의 뜻 */
export function readSonless(cards: readonly RuleCard[], mode: InterpretationMode): DaypickPoint {
  return pointOf(cards, 'sonless', { 'day.sonless': true }, mode);
}
