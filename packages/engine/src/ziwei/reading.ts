/**
 * 자미두수 문장 (T14.3, FR-ZW-04~06): 별, 사화, 안내의 카드를 고른다.
 * 카드는 '@yeoksul/knowledge/ziwei'에서 받아 넘긴다 (엔진은 카드 문장을 싣지 않는다).
 */
import type {
  RuleCard,
  ZiweiFacts,
  ZiweiNote,
  ZiweiStar,
  ZiweiTransform,
} from '@yeoksul/knowledge';

import { conditionHolds } from '../chart/rule-match';
import { readingText, remedyText, type InterpretationMode } from '../interpret/assemble';

/** 문장 하나 */
export interface ZiweiPoint {
  readonly cardId: string;
  readonly title: string;
  readonly text: string;
  /** 해 볼 일. 주성에만 있다 */
  readonly remedy: string | null;
}

/** 말하지 않는 사실을 채우는 값. 고를 때는 태그로 한 묶음만 본다 */
const NEUTRAL_FACTS: ZiweiFacts = {
  'ziwei.star': 'jami',
  'ziwei.transform': 'nok',
  'ziwei.note': 'method',
};

/** 사실에 맞는 카드 한 장. 태그는 카드 묶음의 이름이다 */
function pointOf(
  cards: readonly RuleCard[],
  tag: string,
  facts: Partial<ZiweiFacts>,
  mode: InterpretationMode,
): ZiweiPoint {
  const values = { ...NEUTRAL_FACTS, ...facts };
  const card = cards.find(
    (item) => item.then.tags.includes(tag) && conditionHolds(item.when, values),
  );
  if (card === undefined) throw new Error(`자미두수 카드가 없습니다: ${JSON.stringify(facts)}`);
  const remedy = remedyText(card, mode) ?? null;
  return { cardId: card.id, title: card.title, text: readingText(card, mode), remedy };
}

/** 별 하나의 풀이 */
export function readZiweiStar(
  cards: readonly RuleCard[],
  star: ZiweiStar,
  mode: InterpretationMode,
): ZiweiPoint {
  return pointOf(cards, 'star', { 'ziwei.star': star }, mode);
}

/** 사화 하나의 풀이 */
export function readZiweiTransform(
  cards: readonly RuleCard[],
  transform: ZiweiTransform,
  mode: InterpretationMode,
): ZiweiPoint {
  return pointOf(cards, 'transform', { 'ziwei.transform': transform }, mode);
}

/** 별과 상관없는 안내. 안내 카드의 태그는 안내의 이름과 같다 */
export function readZiweiNote(
  cards: readonly RuleCard[],
  note: ZiweiNote,
  mode: InterpretationMode,
): ZiweiPoint {
  return pointOf(cards, note, { 'ziwei.note': note }, mode);
}
