/**
 * 이름 풀이 화면의 재료 (T11.4): 이름의 소리와 내 사주를 견주고(엔진) 화면에 낼 이름표와 문장을 만든다.
 * 이름은 브라우저에서만 쓰고 어디에도 남기지 않는다 (FR-NM-07). 이름 카드는 이 화면을 열 때만 받는다.
 */
import {
  compareName,
  harmoniousElements,
  initialsOfElement,
  nameSoundsOf,
  readName,
  soundOrdersFor,
  stemAttributes,
  type CalculationResult,
  type InterpretationMode,
  type NameComparison,
  type NameOwner,
  type NameSound,
  type SoundRelation,
} from '@yeoksul/engine';
import type { FiveElement, InitialSound, SoundElementVariant } from '@yeoksul/knowledge';
import { listNamingCards } from '@yeoksul/knowledge/naming';

import { eokbuOf } from '@/features/saju/eokbu';
import { evidenceCardsOf, type EvidenceCard } from '@/features/saju/interpretation-view';
import { elementLabel } from '@/features/saju/labels';
import { webfontText } from '@/lib/hanja-forms';

import type { NameEntry } from './schema';

const CARDS = listNamingCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

/** 화면 머리의 안내 */
export const NAMING_CAUTION =
  '이름의 첫소리에서 오행을 읽어요. 재미와 참고로 봐 주세요. 이름은 뜻과 부르기 좋은지, 가족의 마음이 먼저예요.';

/** 고를 수 있는 보는 방식 (FR-NM-02) */
export const SOUND_METHODS: readonly { value: SoundElementVariant; label: string }[] = [
  { value: 'haerye', label: '훈민정음 해례본' },
  { value: 'modern-naming', label: '요즘 작명소' },
];

/** 이웃한 두 소리 사이의 말 */
export const RELATION_WORDS: Readonly<Record<SoundRelation, string>> = {
  generating: '서로 도와요',
  controlling: '서로 눌러요',
  same: '같은 기운',
};

/** 첫소리마다 이름에 쓰는 글자 예. 된소리와 ㅋ은 이름에 드물어 뺐다 */
const LETTER_EXAMPLES: Readonly<Partial<Record<InitialSound, string>>> = {
  ㄱ: '가 건 경 규',
  ㄴ: '나 남 노 누',
  ㄷ: '다 대 도 동',
  ㄹ: '라 란 리 린',
  ㅁ: '마 문 미 민',
  ㅂ: '방 범 병 보',
  ㅅ: '서 선 성 수',
  ㅇ: '아 연 영 우',
  ㅈ: '재 정 주 지',
  ㅊ: '찬 채 철 초',
  ㅌ: '태 탁',
  ㅍ: '표 평 필',
  ㅎ: '하 한 현 희',
};

/** 이름을 견줄 내 사주 */
export function nameOwnerOf(result: CalculationResult): NameOwner {
  const dayElement = stemAttributes(result.pillars.day.stem).element;
  return { dayElement, eokbu: eokbuOf(result) };
}

/** 성과 이름을 이어 견준다. 이름을 비웠으면 null */
export function nameComparisonOf(
  { surname, givenName }: NameEntry,
  owner: NameOwner,
  method: SoundElementVariant,
): NameComparison | null {
  return givenName === '' ? null : compareName(`${surname}${givenName}`, owner, method);
}

/** 화면에 낼 풀이 한 점 */
export interface NamePointView {
  readonly cardId: string;
  /** 문장이 말하는 필요한 기운의 이름. 다른 풀이면 null */
  readonly note: string | null;
  readonly text: string;
  readonly remedy: string | null;
}

/** 필요한 기운을 읽은 카드의 ID 머리 */
const NEEDED_CARD_PREFIX = 'naming-needed-';

/** 이름 풀이 문장. 카드 문장은 '필요한 기운'이라고만 해서 오행 이름을 함께 보인다 */
export function namePointsOf(
  comparison: NameComparison,
  mode: InterpretationMode,
): NamePointView[] {
  const { needed } = comparison;
  const neededNote = needed === null ? null : `내게 필요한 기운: ${elementLabel(needed)}`;
  return readName(CARDS, comparison, mode).map((point) => ({
    ...point,
    note: point.cardId.startsWith(NEEDED_CARD_PREFIX) ? neededNote : null,
    text: webfontText(point.text),
  }));
}

/** 이름 카드 ID들의 근거 카드 */
export function namingEvidenceOf(cardIds: readonly string[]): EvidenceCard[] {
  return evidenceCardsOf(cardIds, CARD_BY_ID);
}

/** 어느 오행의 첫소리와 글자 예 */
export interface ElementSounds {
  readonly element: FiveElement;
  readonly label: string;
  readonly sounds: readonly { readonly initial: InitialSound; readonly examples: string }[];
}

/** 어느 오행의 첫소리와 글자 예 (예가 없는 첫소리는 뺀다) */
function elementSoundsOf(element: FiveElement, method: SoundElementVariant): ElementSounds {
  const sounds = initialsOfElement(element, method).flatMap((initial) => {
    const examples = LETTER_EXAMPLES[initial];
    return examples === undefined ? [] : [{ initial, examples }];
  });
  return { element, label: elementLabel(element), sounds };
}

/** 어울리는 첫소리 */
export interface SoundSuggestion {
  /** 필요한 기운 이름. 정하지 않은 사주면 null */
  readonly needed: string | null;
  /** 경계(중화) 사주라 가볍게 볼 것인지 */
  readonly provisional: boolean;
  /** 성의 마지막 글자와 그 오행 */
  readonly surname: string;
  /** 보여 줄 첫소리: 필요한 기운의 소리, 정하지 않았으면 성과 부딪치지 않는 소리 */
  readonly elements: readonly ElementSounds[];
  /** 이름 두 글자의 소리 차례 (필요한 기운을 정했을 때만) */
  readonly orders: readonly string[];
}

/** 오행 이름과 첫소리들 ('화(火) ㄴㄷㄹㅌ') */
function orderStep({ label, sounds }: ElementSounds): string {
  return `${label} ${sounds.map((sound) => sound.initial).join('')}`;
}

/** 필요한 기운을 정한 사주의 소리 차례 */
function ordersOf(surname: NameSound, needed: FiveElement, method: SoundElementVariant): string[] {
  return soundOrdersFor(surname.element, needed).map((order) =>
    order.map((element) => orderStep(elementSoundsOf(element, method))).join(' → '),
  );
}

/** 성과 내 사주에 어울리는 첫소리 (FR-NM-05). 완성된 이름은 내지 않는다 */
export function suggestionOf(
  { surname }: NameEntry,
  owner: NameOwner,
  method: SoundElementVariant,
): SoundSuggestion | null {
  const last = nameSoundsOf(surname, method)?.at(-1);
  const comparison = compareName(surname, owner, method);
  if (last === undefined || comparison === null) return null;
  const { needed, provisional } = comparison;
  const elements = needed === null ? harmoniousElements(last.element) : [needed];
  return {
    needed: needed === null ? null : elementLabel(needed),
    provisional,
    surname: `${last.syllable}(${last.initial}) ${elementLabel(last.element)}`,
    elements: elements.map((element) => elementSoundsOf(element, method)),
    orders: needed === null ? [] : ordersOf(last, needed, method),
  };
}
