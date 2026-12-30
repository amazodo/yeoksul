/**
 * 해석 주제 설정 (T5.6, FR-INT-01): 주제 순서와 제목, 주제에 드는 카드, 같은 뜻 카드 합치기, 문장 수 상한.
 * 카드 문장은 규칙 카드(data/rules)에 있고, 여기에는 묶는 방법만 둔다.
 */
import type { RuleCard } from '@yeoksul/knowledge';

/** 원국 주제 (FR-INT-01 순서). 올해 운은 해마다 따로 둔다 */
export const NATAL_TOPICS = ['personality', 'career', 'wealth', 'relationship', 'health'] as const;
export type NatalTopic = (typeof NATAL_TOPICS)[number];

/** 해석 주제: 원국 다섯과 올해 운 */
export type InterpretationTopic = NatalTopic | 'year';

/** 주제 제목 */
export const TOPIC_TITLES: Readonly<Record<InterpretationTopic, string>> = {
  personality: '성격',
  career: '적성·직업',
  wealth: '재물',
  relationship: '관계',
  health: '건강 관리',
  year: '올해 운',
};

/** 올해 운 카드 표지 태그 (T5.5): 원국 주제 태그에 이 태그를 더한 카드는 올해 운으로만 쓴다 */
export const YEAR_TAG = 'year';

/**
 * 쉬운 모드 한 주제의 문장 수 상한.
 * 548건(명조 274 × 프로파일 2)에서 성격이 최대 13문장(카드 4장)이었다. 카드 2~3장(약 8문장)까지 싣고,
 * 나머지 카드는 omittedCardIds로 남긴다. 전문가 모드는 빼지 않는다
 */
export const EASY_SENTENCE_LIMIT = 8;

/**
 * 쉬운 모드에서 주제의 맨 뒤에 두는 카드 (T20.3). 풀이가 아니라 풀이를 읽는 법을 알리는 글이라,
 * 앞에 두면 뒤따르는 풀이의 '또'·'~도'가 받을 말이 없다
 */
export const CLOSING_CARD_IDS: readonly string[] = ['year-handover'];

/** 같은 뜻 카드 합치기: 두 카드가 함께 맞으면 absorb 카드를 keep 카드에 합친다 */
export interface CardMerge {
  readonly keep: string;
  readonly absorb: string;
  /**
   * all: absorb 카드 문장은 모두 빼고, keep 카드 풀이 문장에 absorb 카드 ID를 더한다.
   * remedy: absorb 카드 풀이 문장은 keep 풀이 바로 뒤에 두고, 보완 문장은 keep 것 하나로 합친다
   */
  readonly part: 'all' | 'remedy';
  readonly reason: string;
}

/** 배우자 별 카드와 엇갈림 카드를 한 묶음으로 두는 까닭 (T8.5: 쉬운 모드 상한에 엇갈림만 빠져 한쪽 풀이만 남던 일) */
const SPOUSE_STAR_MIXED_REASON =
  '배우자 별 풀이와 그 별이 배우자 자리와 엇갈린다는 안내는 함께 읽어야 한다. 문장 상한에 걸리면 둘을 함께 뺀다 (RV-045)';

/** 합치는 카드 쌍 (548건에서 함께 맞는 쌍을 세어 같은 뜻인 것만 골랐다) */
export const CARD_MERGES: readonly CardMerge[] = [
  {
    keep: 'wealth-output-flow',
    absorb: 'wealth-light-output',
    part: 'all',
    reason:
      '둘 다 식상이 재성을 낳는다는 뜻이다. keep 카드 조건은 일간이 강한 사주라 기운이 새는 걱정(absorb 카드의 보완)은 덜하다 (「看偏正財法」 日干强，则当扶财)',
  },
  {
    keep: 'health-element-crowded',
    absorb: 'health-element-missing',
    part: 'remedy',
    reason: '두 카드의 보완 문장이 같은 생활 습관(잠·식사·쉼)과 의료 전문가 상담 안내다',
  },
  {
    keep: 'relationship-spouse-star-wealth-favorable',
    absorb: 'relationship-spouse-star-mixed',
    part: 'remedy',
    reason: SPOUSE_STAR_MIXED_REASON,
  },
  {
    keep: 'relationship-spouse-star-wealth-unfavorable',
    absorb: 'relationship-spouse-star-mixed',
    part: 'remedy',
    reason: SPOUSE_STAR_MIXED_REASON,
  },
  {
    keep: 'relationship-spouse-star-officer-favorable',
    absorb: 'relationship-spouse-star-mixed',
    part: 'remedy',
    reason: SPOUSE_STAR_MIXED_REASON,
  },
  {
    keep: 'relationship-spouse-star-officer-unfavorable',
    absorb: 'relationship-spouse-star-mixed',
    part: 'remedy',
    reason: SPOUSE_STAR_MIXED_REASON,
  },
];

/** 원국 주제의 카드: 주제 태그가 있고 올해 운 태그가 없는 카드 */
export function natalTopicCards(cards: readonly RuleCard[], topic: NatalTopic): RuleCard[] {
  return cards.filter(
    (card) => card.then.tags.includes(topic) && !card.then.tags.includes(YEAR_TAG),
  );
}

/** 올해 운 카드 (T5.5) */
export function yearTopicCards(cards: readonly RuleCard[]): RuleCard[] {
  return cards.filter((card) => card.then.tags.includes(YEAR_TAG));
}
