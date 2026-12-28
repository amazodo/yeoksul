/**
 * 이름 읽기 (T11.3, FR-NM-03~06): 견준 결과에 맞는 카드를 고른다. 점수와 81수리 길흉은 내지 않는다.
 * 카드는 '@yeoksul/knowledge/naming'에서 받아 넘긴다 (엔진은 카드 문장을 싣지 않는다).
 */
import {
  NEEDED_ELEMENT_GRADES,
  SOUND_ELEMENT_VARIANTS,
  type NameFlow,
  type NameNeededValue,
  type NamingFacts,
  type RuleCard,
} from '@yeoksul/knowledge';

import { conditionHolds } from '../chart/rule-match';
import { readingText, type InterpretationMode } from '../interpret/assemble';
import type { NameComparison } from './compare';
import { elementOfInitial, type NameSound, type SoundRelation } from './sounds';

/** 이름 풀이 한 점 */
export interface NamePoint {
  readonly cardId: string;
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
    'name.needed.tentative': comparison.provisional && needed !== 'none',
    'name.method.differs': sounds.some(differsByMethod),
    'name.method.unstated':
      variant === 'haerye' && sounds.some((sound) => sound.soundClass === 'half-tongue'),
  };
}

/** 이름 풀이. 글자가 하나뿐이면 이웃한 소리가 없어 읽지 않는다 */
export function readName(
  cards: readonly RuleCard[],
  comparison: NameComparison,
  mode: InterpretationMode,
): NamePoint[] {
  if (comparison.relations.length === 0) return [];
  const facts = nameFacts(comparison);
  return cards
    .filter((card) => conditionHolds(card.when, facts))
    .map((card) => ({
      cardId: card.id,
      text: readingText(card, mode),
      remedy: card.then.remedy ?? null,
    }));
}
