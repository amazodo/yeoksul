/**
 * 이름의 소리 오행 (T11.2, FR-NM-01~05): 한글 글자의 첫소리를 오행으로 바꾸고, 이웃한 소리의 관계와
 * 내게 필요한 기운이 들어 있는지를 본다. 점수와 길흉은 내지 않는다.
 * 배속은 학파마다 달라 표(initial-sound-elements)의 변형을 받아 쓴다. 이름은 돌려주기만 하고 남기지 않는다.
 */
import {
  DEFAULT_SOUND_ELEMENT_VARIANT,
  getTableRows,
  INITIAL_SOUNDS,
  type FiveElement,
  type InitialSound,
  type InitialSoundElementRow,
  type SoundClass,
  type SoundElementVariant,
} from '@yeoksul/knowledge';

import { generatedElement } from '../ganji/attributes';

/** 한글 음절의 첫 글자(가)와 끝 글자(힣) */
const FIRST_SYLLABLE = '가'.charCodeAt(0);
const LAST_SYLLABLE = '힣'.charCodeAt(0);
/** 첫소리 하나에 드는 음절 수 (가운뎃소리 21 × 끝소리 28) */
const SYLLABLES_PER_INITIAL = 588;

/** 이름 한 글자의 소리 */
export interface NameSound {
  readonly syllable: string;
  readonly initial: InitialSound;
  readonly soundClass: SoundClass;
  readonly element: FiveElement;
}

/** 이웃한 두 소리: 한쪽이 다른 쪽을 낳음 / 한쪽이 다른 쪽을 누름 / 같은 오행 */
export type SoundRelation = 'generating' | 'controlling' | 'same';

/** 한글 음절의 첫소리. 완성된 한글 한 글자가 아니면 null */
export function initialSoundOf(syllable: string): InitialSound | null {
  const code = syllable.charCodeAt(0);
  if (syllable.length !== 1 || !(code >= FIRST_SYLLABLE && code <= LAST_SYLLABLE)) return null;
  return INITIAL_SOUNDS[Math.floor((code - FIRST_SYLLABLE) / SYLLABLES_PER_INITIAL)] ?? null;
}

/** 첫소리의 갈래와 오행 */
function soundRowOf(initial: InitialSound, variant: SoundElementVariant): InitialSoundElementRow {
  const row = getTableRows('initial-sound-elements', variant).find((r) => r.initial === initial);
  if (row === undefined) throw new Error(`첫소리 오행 표에 없는 소리입니다: ${initial}`);
  return row;
}

/** 첫소리 → 오행 */
export function elementOfInitial(initial: InitialSound, variant: SoundElementVariant): FiveElement {
  return soundRowOf(initial, variant).element;
}

/** 이름의 글자마다 소리와 오행. 한글이 아닌 글자가 하나라도 있으면 null */
export function nameSoundsOf(
  name: string,
  variant: SoundElementVariant = DEFAULT_SOUND_ELEMENT_VARIANT,
): NameSound[] | null {
  const sounds = Array.from(name.normalize('NFC'), (syllable) => {
    const initial = initialSoundOf(syllable);
    if (initial === null) return null;
    const { soundClass, element } = soundRowOf(initial, variant);
    return { syllable, initial, soundClass, element };
  });
  const known = sounds.filter((sound) => sound !== null);
  return known.length === sounds.length && known.length > 0 ? known : null;
}

/** 두 오행의 관계 (순서와 상관없다) */
export function soundRelationOf(first: FiveElement, second: FiveElement): SoundRelation {
  if (first === second) return 'same';
  const generates = generatedElement(first) === second || generatedElement(second) === first;
  return generates ? 'generating' : 'controlling';
}

/** 이웃한 소리들의 관계 (글자 수보다 하나 적다) */
export function soundRelationsOf(sounds: readonly NameSound[]): SoundRelation[] {
  return sounds
    .slice(1)
    .map((sound, index) => soundRelationOf(sounds[index]?.element ?? sound.element, sound.element));
}

/** 어느 오행의 첫소리들 (된소리도 든다) */
export function initialsOfElement(
  element: FiveElement,
  variant: SoundElementVariant = DEFAULT_SOUND_ELEMENT_VARIANT,
): InitialSound[] {
  return getTableRows('initial-sound-elements', variant)
    .filter((row) => row.element === element)
    .map((row) => row.initial);
}
