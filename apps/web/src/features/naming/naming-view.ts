/**
 * 이름 풀이 화면의 재료 (T11.4): 견줄 내 사주와 새 이름에 어울리는 첫소리. 종합 풀이는 name-report.ts에 있다.
 * 이름은 브라우저에서만 쓰고 어디에도 남기지 않는다 (FR-NM-07).
 */
import {
  compareName,
  elementDistribution,
  harmoniousElements,
  initialsOfElement,
  nameSoundsOf,
  soundOrdersFor,
  stemAttributes,
  type CalculationResult,
  type NameOwner,
  type NameSound,
  type SoundRelation,
  type InterpretationMode,
} from '@yeoksul/engine';
import type { FiveElement, InitialSound, SoundElementVariant } from '@yeoksul/knowledge';

import { eokbuOf } from '@/features/saju/eokbu';
import { elementNameIn } from '@/features/saju/labels';

import type { NameEntry } from './schema';

/** 화면 머리의 안내 */
export const NAMING_CAUTION =
  '이름의 소리와 뜻, 획수를 함께 풀어 드려요. 재미와 참고로 봐 주세요. 부르는 사람의 마음이 가장 큰 뜻이에요.';

/** 사주를 하나도 넣지 않았을 때의 안내 (FR-NM-12) */
export const NO_SAJU_NOTE =
  '이름만 넣어도 볼 수 있어요. 이름 주인이나 부모님의 사주를 더하면 이름과 함께 묶어서 풀어 드려요.';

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

/** 이름과 견줄 사주: 나를 나타내는 기운, 오행마다의 글자 수, 필요한 기운 */
export function nameOwnerOf(result: CalculationResult): NameOwner {
  const { pillars } = result;
  const counts = Object.fromEntries(
    elementDistribution(pillars).map(({ element, surface }) => [element, surface]),
  ) as Record<FiveElement, number>;
  return {
    dayElement: stemAttributes(pillars.day.stem).element,
    counts,
    eokbu: eokbuOf(result),
  };
}

/** 첫소리를 보여 주는 법: 오행을 정하는 방식과 화면 모드 */
interface SuggestionView {
  readonly method: SoundElementVariant;
  readonly mode: InterpretationMode;
}

/** 어느 오행의 첫소리와 글자 예 */
export interface ElementSounds {
  readonly element: FiveElement;
  readonly label: string;
  readonly sounds: readonly { readonly initial: InitialSound; readonly examples: string }[];
}

/** 어느 오행의 첫소리와 글자 예 (예가 없는 첫소리는 뺀다) */
function elementSoundsOf(element: FiveElement, { method, mode }: SuggestionView): ElementSounds {
  const sounds = initialsOfElement(element, method).flatMap((initial) => {
    const examples = LETTER_EXAMPLES[initial];
    return examples === undefined ? [] : [{ initial, examples }];
  });
  return { element, label: elementNameIn(mode, element), sounds };
}

/** 어울리는 첫소리 */
export interface SoundSuggestion {
  /** 견줄 사주가 있는지 */
  readonly hasOwner: boolean;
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
function ordersOf(surname: NameSound, needed: FiveElement, view: SuggestionView): string[] {
  return soundOrdersFor(surname.element, needed).map((order) =>
    order.map((element) => orderStep(elementSoundsOf(element, view))).join(' → '),
  );
}

/** 성과 이름 주인의 사주에 어울리는 첫소리 (FR-NM-05) */
export function suggestionOf(
  { surname }: NameEntry,
  owner: NameOwner | null,
  view: SuggestionView,
): SoundSuggestion | null {
  const { method, mode } = view;
  const last = nameSoundsOf(surname, method)?.at(-1);
  const comparison = compareName(surname, owner, method);
  if (last === undefined || comparison === null) return null;
  const { needed, provisional } = comparison;
  const elements = needed === null ? harmoniousElements(last.element) : [needed];
  return {
    hasOwner: owner !== null,
    needed: needed === null ? null : elementNameIn(mode, needed),
    provisional,
    surname: `${last.syllable}(${last.initial}) ${elementNameIn(mode, last.element)}`,
    elements: elements.map((element) => elementSoundsOf(element, view)),
    orders: needed === null ? [] : ordersOf(last, needed, view),
  };
}
