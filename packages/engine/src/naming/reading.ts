/**
 * 이름의 근거 카드 (T11.3, FR-NM-03~06): 견준 결과에 맞는 카드를 고른다. 화면의 풀이는 표의 말로 하고 카드는 참고 칸에 쓴다 (T11.5).
 * 카드는 '@yeoksul/knowledge/naming'에서 받아 넘긴다 (엔진은 카드 문장을 싣지 않는다).
 */
import {
  NEEDED_ELEMENT_GRADES,
  SOUND_ELEMENT_VARIANTS,
  type NameFlow,
  type NameNote,
  type NameNeededValue,
  type NamingFacts,
  type RuleCard,
} from '@yeoksul/knowledge';

import { conditionHolds } from '../chart/rule-match';
import { readingText } from '../interpret/assemble';
import type { NameComparison } from './compare';
import { elementOfInitial, type NameSound, type SoundRelation } from './sounds';

/** 이름 풀이 한 점 */
export interface NamePoint {
  readonly cardId: string;
  readonly title: string;
  readonly text: string;
  /** 해 볼 방법 (맞춰 볼 점에만 있다) */
  readonly remedy: string | null;
}

/** 이웃한 소리들의 사이를 한마디로 */
function flowOf(relations: readonly SoundRelation[]): NameFlow {
  const helps = relations.includes('generating');
  if (relations.includes('controlling')) return helps ? 'mixed' : 'controlling';
  return helps ? 'generating' : 'same';
}

/** 글자 가운데 가장 좋은 등급 */
function neededOf({ grades }: NameComparison): NameNeededValue {
  return NEEDED_ELEMENT_GRADES.find((grade) => grades.includes(grade)) ?? 'unread';
}

/** 배속마다 오행이 다른 소리인지 */
function differsByMethod({ initial }: NameSound): boolean {
  return new Set(SOUND_ELEMENT_VARIANTS.map((item) => elementOfInitial(initial, item))).size > 1;
}

/** 견준 결과 → 이름 카드 사실 */
export function nameFacts(comparison: NameComparison): NamingFacts {
  const needed = neededOf(comparison);
  const { sounds, relations, variant } = comparison;
  return {
    'name.flow': flowOf(relations),
    'name.needed': needed,
    'name.note': 'none',
    'name.needed.tentative': comparison.provisional && needed !== 'none',
    'name.method.differs': sounds.some(differsByMethod),
    'name.method.unstated':
      variant === 'haerye' && sounds.some((sound) => sound.soundClass === 'half-tongue'),
  };
}

/** 카드 한 장 → 풀이 한 점 */
function pointOf(card: RuleCard): NamePoint {
  return {
    cardId: card.id,
    title: card.title,
    text: readingText(card, 'easy'),
    remedy: card.then.remedy ?? null,
  };
}

/** 이름에 맞는 카드. 글자가 하나뿐이면 이웃한 소리가 없어 읽지 않는다 */
export function readName(cards: readonly RuleCard[], comparison: NameComparison): NamePoint[] {
  if (comparison.relations.length === 0) return [];
  const facts = nameFacts(comparison);
  return cards.filter((card) => conditionHolds(card.when, facts)).map(pointOf);
}

/** 참고 칸에 적는 설명 한 장 (T11.5) */
export function readNameNote(cards: readonly RuleCard[], note: NameNote): NamePoint {
  const card = cards.find((item) => item.id === `naming-note-${note}`);
  if (card === undefined) throw new Error(`이름 설명 카드가 없습니다: ${note}`);
  return pointOf(card);
}
