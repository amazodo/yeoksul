/**
 * 주역 점 읽기 (T12.3, FR-IC-03~05): 얻은 괘에 맞는 카드를 고른다. 길흉 점수는 내지 않는다.
 * 카드는 '@yeoksul/knowledge/iching'에서 받아 넘긴다 (엔진은 카드 문장을 싣지 않는다).
 */
import { LINE_POSITIONS, type IchingFacts, type RuleCard } from '@yeoksul/knowledge';

import { conditionHolds } from '../chart/rule-match';
import { readingText, type InterpretationMode } from '../interpret/assemble';
import type { Cast, IchingFocus } from './cast';

/** 풀이 한 점 */
export interface IchingPoint {
  readonly cardId: string;
  readonly title: string;
  readonly text: string;
  /** 해 볼 일 (괘 풀이에만 있다) */
  readonly remedy: string | null;
}

/** 얻은 괘의 풀이 */
export interface IchingReading {
  readonly focus: IchingFocus;
  /** 몇 자리가 변했는지에 따라 읽는 법 */
  readonly method: readonly IchingPoint[];
  readonly original: readonly IchingPoint[];
  /** 변하는 자리의 뜻 (아래 효부터) */
  readonly lines: readonly IchingPoint[];
  /** 바뀐 괘. 변하는 효가 없으면 빈 배열 */
  readonly changed: readonly IchingPoint[];
}

/** 카드 묶음의 태그 */
type IchingTag = 'method' | 'line' | 'hexagram';

/** 얻은 괘 → 주역 카드 사실. hexagram은 풀이할 괘다 (본괘나 지괘) */
export function ichingFacts(cast: Cast, hexagram: number): IchingFacts {
  const changing = Object.fromEntries(
    LINE_POSITIONS.map((position, index) => [
      `iching.changing.${position}`,
      cast.lines[index]?.changing === true,
    ]),
  );
  return {
    'iching.hexagram': hexagram,
    'iching.changes': cast.changes,
    ...changing,
  } as IchingFacts;
}

/** 얻은 괘의 풀이 */
export function readIching(
  cards: readonly RuleCard[],
  cast: Cast,
  mode: InterpretationMode,
): IchingReading {
  const pick = (tag: IchingTag, hexagram: number): IchingPoint[] => {
    const facts = ichingFacts(cast, hexagram);
    return cards
      .filter((card) => card.then.tags.includes(tag) && conditionHolds(card.when, facts))
      .map((card) => ({
        cardId: card.id,
        title: card.title,
        text: readingText(card, mode),
        remedy: card.then.remedy ?? null,
      }));
  };
  const { original, changed } = cast;
  return {
    focus: cast.focus,
    method: pick('method', original.number),
    original: pick('hexagram', original.number),
    lines: pick('line', original.number),
    changed: changed === null ? [] : pick('hexagram', changed.number),
  };
}
