/**
 * 개인 풀이와 따로 나오는 카드 묶음 (T11.3). 문서마다 생성 파일과 쓸 수 있는 사실이 다르다.
 * 새 분야의 카드는 여기에 한 줄을 더하고, '@yeoksul/knowledge/<분야>' 진입점을 만든다.
 */
import { DAYPICK_DOCUMENT_ID, DAYPICK_FACTS } from './daypick-facts';
import { GUNGHAP_DOCUMENT_ID, GUNGHAP_FACTS } from './gunghap-facts';
import { HOUSE_DOCUMENT_ID, HOUSE_FACTS } from './house-facts';
import { ICHING_DOCUMENT_ID, ICHING_FACTS } from './iching-facts';
import { NAMING_DOCUMENT_ID, NAMING_FACTS } from './naming-facts';
import type { RuleFactSpec } from './rule-facts';
import { ZIWEI_DOCUMENT_ID, ZIWEI_FACTS } from './ziwei-facts';

/** 따로 나오는 카드 묶음 하나 */
export interface SeparateCardSet {
  readonly documentId: string;
  /** 생성 파일 이름과 그 안의 상수 이름 */
  readonly file: string;
  readonly constant: string;
  /** 조건에 쓸 수 있는 사실과 그 등록부 이름 (오류 안내에 쓴다) */
  readonly factsName: string;
  readonly facts: Readonly<Record<string, RuleFactSpec>>;
}

export const SEPARATE_CARD_SETS: readonly SeparateCardSet[] = [
  {
    documentId: GUNGHAP_DOCUMENT_ID,
    file: 'gunghap-cards.ts',
    constant: 'GUNGHAP_CARDS',
    factsName: 'schema/gunghap-facts.ts의 GUNGHAP_FACTS',
    facts: GUNGHAP_FACTS,
  },
  {
    documentId: NAMING_DOCUMENT_ID,
    file: 'naming-cards.ts',
    constant: 'NAMING_CARDS',
    factsName: 'schema/naming-facts.ts의 NAMING_FACTS',
    facts: NAMING_FACTS,
  },
  {
    documentId: ICHING_DOCUMENT_ID,
    file: 'iching-cards.ts',
    constant: 'ICHING_CARDS',
    factsName: 'schema/iching-facts.ts의 ICHING_FACTS',
    facts: ICHING_FACTS,
  },
  {
    documentId: DAYPICK_DOCUMENT_ID,
    file: 'daypick-cards.ts',
    constant: 'DAYPICK_CARDS',
    factsName: 'schema/daypick-facts.ts의 DAYPICK_FACTS',
    facts: DAYPICK_FACTS,
  },
  {
    documentId: ZIWEI_DOCUMENT_ID,
    file: 'ziwei-cards.ts',
    constant: 'ZIWEI_CARDS',
    factsName: 'schema/ziwei-facts.ts의 ZIWEI_FACTS',
    facts: ZIWEI_FACTS,
  },
  {
    documentId: HOUSE_DOCUMENT_ID,
    file: 'house-cards.ts',
    constant: 'HOUSE_CARDS',
    factsName: 'schema/house-facts.ts의 HOUSE_FACTS',
    facts: HOUSE_FACTS,
  },
];

/** 따로 나오는 카드 문서면 그 묶음, 개인 풀이 카드면 undefined */
export function separateCardSetOf(documentId: string): SeparateCardSet | undefined {
  return SEPARATE_CARD_SETS.find((set) => set.documentId === documentId);
}
