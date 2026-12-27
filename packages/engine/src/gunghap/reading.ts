/**
 * 궁합 읽기 (T10.4, FR-GH-06·07): 비교 결과에 맞은 카드를 '잘 맞는 점'·'맞춰 갈 점'·'참고할 점'으로 나눈다.
 * - 점수·등급·개수는 내지 않는다. 화면도 묶음의 개수를 견주게 보이지 않는다 (T10.3)
 * - 쉬운 모드는 같은 말을 묶고(bundles.ts), 전문가 모드는 맞은 카드를 모두 보인다
 * - 잘 맞는 점이 없으면 '참고할 점'을 먼저 둔다. 맞춰 갈 점이 해 볼 방법으로 끝나게 하는 뜻이다
 * 카드는 '@yeoksul/knowledge/gunghap'에서 받아 넘긴다 (엔진은 카드 문장을 싣지 않는다).
 */
import type { FiveElement, RuleCard } from '@yeoksul/knowledge';

import {
  readingText,
  splitSentences,
  withoutRepeatedLeads,
  type InterpretationMode,
  type SentenceRole,
} from '../interpret/assemble';
import {
  bundleGunghapCards,
  GUNGHAP_DIRECTIONS,
  neededFills,
  sideOfDirection,
  singleGunghapCards,
  type GunghapDirection,
  type GunghapEntry,
} from './bundles';
import type { GunghapComparison, GunghapSide } from './compare';
import { gunghapFacts, matchGunghapCards } from './facts';

/** fit 잘 맞는 점 · adjust 맞춰 갈 점 · note 어느 쪽도 아닌 설명 */
export type GunghapSectionKind = 'fit' | 'adjust' | 'note';

/** 묶음 제목 */
export const GUNGHAP_SECTION_TITLES: Readonly<Record<GunghapSectionKind, string>> = {
  fit: '잘 맞는 점',
  adjust: '맞춰 갈 점',
  note: '참고할 점',
};

/** 묶음 순서. 잘 맞는 점이 없으면 참고할 점(사이 전체를 말하는 문장)이 앞에 온다 */
const SECTION_ORDER: readonly GunghapSectionKind[] = ['fit', 'adjust', 'note'];
const SECTION_ORDER_WITHOUT_FIT: readonly GunghapSectionKind[] = ['note', 'adjust'];

/** 잘 맞는 점 카드의 태그 */
const FIT_TAG = 'good-fit';

/** 궁합 문장. 맞춰 갈 점의 해 볼 방법은 role이 remedy다 */
export interface GunghapSentence {
  readonly text: string;
  readonly role: Extract<SentenceRole, 'reading' | 'remedy'>;
}

/** 방향마다 이 점이 말하는 오행. 카드 문장은 '필요한 기운'이라고만 해서 화면이 이름을 함께 보인다 */
export type GunghapElements = Readonly<Record<GunghapDirection, readonly FiveElement[]>>;

/** 궁합 풀이 한 점 */
export interface GunghapPoint {
  /** 문장을 낸 카드가 첫째고, 뒤는 그 카드에 묶인 카드다 */
  readonly cardIds: readonly string[];
  readonly sourceIds: readonly string[];
  readonly sentences: readonly GunghapSentence[];
  readonly elements: GunghapElements;
}

/** 같은 종류의 점 묶음 */
export interface GunghapSection {
  readonly kind: GunghapSectionKind;
  readonly title: string;
  readonly points: readonly GunghapPoint[];
}

/** 두 사람의 궁합 풀이 */
export interface GunghapReading {
  /** 보일 순서. 점이 없는 묶음은 넣지 않는다 */
  readonly sections: readonly GunghapSection[];
  /** 맞았지만 엇갈려 읽혀서 쉬운 모드에서 뺀 카드 */
  readonly omittedCardIds: readonly string[];
}

/** 카드가 드는 묶음 */
function sectionKindOf({ then }: RuleCard): GunghapSectionKind {
  if (then.caution === true) return 'adjust';
  return then.tags.includes(FIT_TAG) ? 'fit' : 'note';
}

/** 카드 한 장이 한 방향에서 말하는 오행 */
function cardElements(cardId: string, side: GunghapSide): FiveElement[] {
  if (cardId.startsWith('gunghap-filled-needed-')) return neededFills(side);
  if (cardId.startsWith('gunghap-filled-')) return side.filledElements.map((i) => i.element);
  const offers = side.neededElement?.abundant ?? [];
  return offers
    .filter((item) => cardId.startsWith(`gunghap-needed-${item.grade}-`))
    .map((item) => item.element);
}

/** 한 점이 말하는 오행. 사이 전체를 말하는 카드는 오행을 말하지 않는다 */
function elementsOf({ card, absorbed }: GunghapEntry, comparison: GunghapComparison) {
  const isElementCard = /^gunghap-(needed|filled)-/u.test(card.id);
  const ids = isElementCard ? [card, ...absorbed].map((item) => item.id) : [];
  const of = (direction: GunghapDirection) => {
    const side = sideOfDirection(comparison, direction);
    const own = ids.filter((id) => id.endsWith(`-${direction}`));
    return [...new Set(own.flatMap((id) => cardElements(id, side)))];
  };
  const [mine, partner] = GUNGHAP_DIRECTIONS.map(of);
  return { mine: mine ?? [], partner: partner ?? [] };
}

/** 카드의 풀이 문장과 해 볼 방법 */
function sentencesOf(card: RuleCard, mode: InterpretationMode): GunghapSentence[] {
  const texts = (text: string, role: GunghapSentence['role']) =>
    splitSentences(text).map((sentence) => ({ text: sentence, role }));
  return [...texts(readingText(card, mode), 'reading'), ...texts(card.then.remedy ?? '', 'remedy')];
}

/** 카드 묶음 → 점 */
function pointOf(
  entry: GunghapEntry,
  comparison: GunghapComparison,
  mode: InterpretationMode,
): GunghapPoint {
  const cards = [entry.card, ...entry.absorbed];
  const sourceIds = cards.flatMap((card) => card.sources.map((source) => source.id));
  return {
    cardIds: cards.map((card) => card.id),
    sourceIds: [...new Set(sourceIds)],
    sentences: sentencesOf(entry.card, mode),
    elements: elementsOf(entry, comparison),
  };
}

/** 쉬운 모드는 한 묶음에서 '옛 책은'을 한 번만 쓴다 (개인 풀이와 같은 규칙) */
function softenLeads(points: readonly GunghapPoint[]): GunghapPoint[] {
  const flat = points.flatMap((point, index) =>
    point.sentences.map((sentence) => ({ ...sentence, index })),
  );
  const softened = withoutRepeatedLeads(flat);
  return points.map((point, index) => ({
    ...point,
    sentences: softened
      .filter((sentence) => sentence.index === index)
      .map(({ text, role }) => ({ text, role })),
  }));
}

/** 비교 결과와 궁합 카드로 풀이를 만든다. 첫째 사람이 '나'다 */
export function readGunghap(
  cards: readonly RuleCard[],
  comparison: GunghapComparison,
  mode: InterpretationMode,
): GunghapReading {
  const matched = matchGunghapCards(cards, gunghapFacts(comparison));
  const { entries, omittedCardIds } =
    mode === 'easy' ? bundleGunghapCards(matched, comparison) : singleGunghapCards(matched);
  const hasFit = entries.some((entry) => sectionKindOf(entry.card) === 'fit');
  const sections = (hasFit ? SECTION_ORDER : SECTION_ORDER_WITHOUT_FIT).map((kind) => {
    const points = entries
      .filter((entry) => sectionKindOf(entry.card) === kind)
      .map((entry) => pointOf(entry, comparison, mode));
    const title = GUNGHAP_SECTION_TITLES[kind];
    return { kind, title, points: mode === 'easy' ? softenLeads(points) : points };
  });
  return { sections: sections.filter(({ points }) => points.length > 0), omittedCardIds };
}
