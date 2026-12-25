import type { Citation } from '../schema/common';
import type { RuleCard } from '../schema/rule-card';

/** 근거를 검사할 문장 하나: 문장과 그 문장이 기대는 규칙 카드 ID (FR-INT-02) */
export interface EvidenceSentence {
  readonly text: string;
  readonly cardIds: readonly string[];
}

/**
 * 근거 검사 결과 코드.
 * NO_CARD 카드 ID가 없는 문장, UNKNOWN_CARD 없는 카드 ID, CARD_WITHOUT_SOURCE 자료 ID가 없는 카드
 */
export type EvidenceCode = 'NO_CARD' | 'UNKNOWN_CARD' | 'CARD_WITHOUT_SOURCE';

/** 근거 검사 결과 한 건 */
export interface EvidenceFinding {
  /** 문장 순번 (0부터) */
  readonly sentence: number;
  readonly code: EvidenceCode;
  readonly cardId?: string;
}

/** 근거 검사에 필요한 카드 정보: 출처 자료 ID 목록 */
export type EvidenceCard = Pick<RuleCard, 'id'> & { readonly sources: readonly Citation[] };

/** 카드 목록을 ID로 찾는 표로 만든다 */
export function indexRuleCards(cards: readonly EvidenceCard[]): ReadonlyMap<string, EvidenceCard> {
  return new Map(cards.map((card) => [card.id, card]));
}

/** 문장 하나의 카드 ID를 검사한다 */
function sentenceFindings(
  sentence: EvidenceSentence,
  index: number,
  cards: ReadonlyMap<string, EvidenceCard>,
): EvidenceFinding[] {
  if (sentence.cardIds.length === 0) return [{ sentence: index, code: 'NO_CARD' }];
  return sentence.cardIds.flatMap((cardId): EvidenceFinding[] => {
    const card = cards.get(cardId);
    if (card === undefined) return [{ sentence: index, code: 'UNKNOWN_CARD', cardId }];
    if (card.sources.length === 0)
      return [{ sentence: index, code: 'CARD_WITHOUT_SOURCE', cardId }];
    return [];
  });
}

/**
 * 해석 문장마다 근거를 검사한다 (PRD 7.1: 근거가 없는 문장은 표시하지 않는다).
 * 문장마다 카드 ID 하나 이상, 카드는 있어야 하고 자료 ID 하나 이상을 가져야 한다.
 * 자료 ID가 자료 목록(resource)에 있는지는 knowledge:check가 카드를 만들 때 이미 검사한다
 */
export function checkEvidence(
  sentences: readonly EvidenceSentence[],
  cards: ReadonlyMap<string, EvidenceCard>,
): EvidenceFinding[] {
  return sentences.flatMap((sentence, index) => sentenceFindings(sentence, index, cards));
}
