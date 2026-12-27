/**
 * 궁합 카드 묶기 (T10.4): 쉬운 모드에서 같은 말을 되풀이하지 않고, 엇갈려 읽히는 말을 빼는 표와 함수.
 * 무작위 4,000쌍에서 함께 맞는 카드를 세어 같은 뜻인 것만 골랐다 (docs/tasks/T10.4-gunghap-reading.md).
 * 전문가 모드는 묶지 않는다: 등급·기준·원문 자리가 카드마다 달라 낱장을 그대로 보인다.
 */
import type { FiveElement, RuleCard } from '@yeoksul/knowledge';

import type { GunghapComparison, GunghapSide } from './compare';
import { NEEDED_FILL_GRADES } from './facts';

/** 두 카드가 같은 말일 때 대신 쓰는 카드 */
export interface GunghapBundle {
  readonly card: string;
  readonly parts: readonly string[];
}

/** 필요한 기운이 뚜렷하지 않다는 카드 */
const NONE_CARDS = ['gunghap-needed-none-mine', 'gunghap-needed-none-partner'] as const;

/** 사이 전체를 말하는 카드. '채워 주는 점이 뚜렷하지 않다'가 이미 들어 있어 그 카드를 대신한다 */
export const GUNGHAP_OVERVIEWS: readonly GunghapBundle[] = [
  { card: 'gunghap-plain', parts: NONE_CARDS },
  { card: 'gunghap-adjust-only', parts: NONE_CARDS },
];

/** 두 방향이 같은 말이거나(서로) 일간·일지가 모두 같을 때 한 장으로 말하는 카드. 전문가 모드에는 쓰지 않는다 */
export const GUNGHAP_BUNDLES: readonly GunghapBundle[] = [
  {
    card: 'gunghap-needed-mutual',
    parts: [
      'gunghap-needed-fills-mine',
      'gunghap-needed-supports-mine',
      'gunghap-needed-fills-partner',
      'gunghap-needed-supports-partner',
    ],
  },
  {
    card: 'gunghap-needed-assists-mutual',
    parts: ['gunghap-needed-assists-mine', 'gunghap-needed-assists-partner'],
  },
  { card: 'gunghap-needed-none-mutual', parts: NONE_CARDS },
  {
    card: 'gunghap-filled-needed-mutual',
    parts: ['gunghap-filled-needed-mine', 'gunghap-filled-needed-partner'],
  },
  {
    card: 'gunghap-filled-different-mutual',
    parts: ['gunghap-filled-different-mine', 'gunghap-filled-different-partner'],
  },
  {
    card: 'gunghap-day-pillar-same',
    parts: ['gunghap-day-stem-same', 'gunghap-day-branch-same'],
  },
];

/** 방향: mine은 내가 상대에게서 받는 것, partner는 상대가 나에게서 받는 것 (카드 ID의 끝말) */
export type GunghapDirection = 'mine' | 'partner';
export const GUNGHAP_DIRECTIONS: readonly GunghapDirection[] = ['mine', 'partner'];

/** 한 방향의 비교 */
export function sideOfDirection(
  { forFirst, forSecond }: GunghapComparison,
  direction: GunghapDirection,
): GunghapSide {
  return direction === 'mine' ? forFirst : forSecond;
}

/** 문장을 낼 카드 한 장과 그 카드가 대신하는 카드들 */
export interface GunghapEntry {
  readonly card: RuleCard;
  readonly absorbed: readonly RuleCard[];
}

/** 쉬운 모드에서 고른 결과 */
export interface BundledCards {
  readonly entries: readonly GunghapEntry[];
  /** 같은 말이어서가 아니라 엇갈려 읽혀서 뺀 카드 */
  readonly omittedCardIds: readonly string[];
}

/** 카드가 말하는 채워 주는 오행: 상대에게 많고 필요한 쪽인 것 */
function neededOffers({ neededElement }: GunghapSide): FiveElement[] {
  const offers = neededElement?.abundant ?? [];
  return offers.filter((item) => NEEDED_FILL_GRADES.includes(item.grade)).map((i) => i.element);
}

/** 나에게 없고 필요한 쪽인 오행 */
export function neededFills({ filledElements }: GunghapSide): FiveElement[] {
  return filledElements
    .filter((item) => NEEDED_FILL_GRADES.includes(item.grade))
    .map((item) => item.element);
}

/** 없는 기운과 많은 기운이 같은 오행이라 같은 말이 되는지 */
function isSameOffer(side: GunghapSide): boolean {
  const offers = neededOffers(side);
  const fills = neededFills(side);
  return fills.length > 0 && fills.every((element) => offers.includes(element));
}

/** entries에서 parts에 드는 카드를 keep 카드에 넣는다. 넣을 카드가 없으면 그대로 */
function absorb(
  entries: readonly GunghapEntry[],
  keep: string,
  parts: readonly string[],
): GunghapEntry[] {
  const taken = entries.filter((entry) => parts.includes(entry.card.id));
  const cards = taken.flatMap((entry) => [entry.card, ...entry.absorbed]);
  return entries
    .filter((entry) => !taken.includes(entry))
    .map((entry) =>
      entry.card.id === keep ? { ...entry, absorbed: [...entry.absorbed, ...cards] } : entry,
    );
}

/** 많은 기운 카드에 같은 오행을 말하는 없는 기운 카드를 넣는다 */
function absorbSameOffers(
  entries: readonly GunghapEntry[],
  comparison: GunghapComparison,
): GunghapEntry[] {
  return GUNGHAP_DIRECTIONS.reduce<GunghapEntry[]>(
    (current, direction) => {
      if (!isSameOffer(sideOfDirection(comparison, direction))) return current;
      const needed = [`gunghap-needed-fills-${direction}`, `gunghap-needed-supports-${direction}`];
      const keep = needed.find((id) => current.some((entry) => entry.card.id === id));
      if (keep === undefined) return current;
      return absorb(current, keep, [`gunghap-filled-needed-${direction}`]);
    },
    [...entries],
  );
}

/** 묶음 카드를 쓴다. 대신할 카드가 이미 다른 데 들어갔으면 묶음 카드를 뺀다 */
function useBundle(
  entries: readonly GunghapEntry[],
  bundle: GunghapBundle,
  matchedIds: ReadonlySet<string>,
): GunghapEntry[] {
  if (!matchedIds.has(bundle.card)) return [...entries];
  const active = new Set(entries.map((entry) => entry.card.id));
  const isWhole = bundle.parts.every((id) => !matchedIds.has(id) || active.has(id));
  return isWhole
    ? absorb(entries, bundle.card, bundle.parts)
    : entries.filter((entry) => entry.card.id !== bundle.card);
}

/**
 * 엇갈려 읽히는 카드: 같은 사람에게 '필요한 기운이 뚜렷하지 않다'와 '없던 필요한 기운을 상대가 가졌다'가 함께 맞을 때 앞의 것.
 * 앞은 상대에게 많은 오행, 뒤는 다른 오행 이야기지만 쉬운 문장으로는 반대말로 읽힌다
 */
function contradictoryIds(matchedIds: ReadonlySet<string>): string[] {
  return GUNGHAP_DIRECTIONS.filter((direction) =>
    matchedIds.has(`gunghap-filled-needed-${direction}`),
  )
    .map((direction) => `gunghap-needed-none-${direction}`)
    .filter((id) => matchedIds.has(id));
}

/** 쉬운 모드: 맞은 카드를 묶고 엇갈리는 카드를 뺀다. 카드 순서는 그대로 둔다 */
export function bundleGunghapCards(
  matched: readonly RuleCard[],
  comparison: GunghapComparison,
): BundledCards {
  const matchedIds = new Set(matched.map((card) => card.id));
  const omittedCardIds = contradictoryIds(matchedIds);
  const singles = matched
    .filter((card) => !omittedCardIds.includes(card.id))
    .map((card) => ({ card, absorbed: [] }));
  const entries = [...GUNGHAP_OVERVIEWS, ...GUNGHAP_BUNDLES].reduce<GunghapEntry[]>(
    (current, bundle) => useBundle(current, bundle, matchedIds),
    absorbSameOffers(singles, comparison),
  );
  return { entries, omittedCardIds };
}

/** 전문가 모드: 묶음 카드를 빼고 낱장을 그대로 쓴다 */
export function singleGunghapCards(matched: readonly RuleCard[]): BundledCards {
  const bundleIds = new Set(GUNGHAP_BUNDLES.map((bundle) => bundle.card));
  const singles = matched.filter((card) => !bundleIds.has(card.id));
  return { entries: singles.map((card) => ({ card, absorbed: [] })), omittedCardIds: [] };
}
