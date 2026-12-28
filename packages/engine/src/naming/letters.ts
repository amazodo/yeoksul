/**
 * 이름의 홀소리와 끝소리 (T11.5, FR-NM-08): 밝은 홀소리와 깊은 홀소리의 섞임, 받침으로 첫인상을 읽는다.
 */
import type { NameTone } from '@yeoksul/knowledge';

const FIRST_SYLLABLE = '가'.charCodeAt(0);
/** 가운뎃소리 하나에 드는 음절 수 (끝소리 28) */
const FINAL_COUNT = 28;
/** 첫소리 하나에 드는 가운뎃소리의 수 */
const MEDIAL_COUNT = 21;
/** 가운뎃소리의 차례대로 밝음(b)·깊음(d)·가운데(p): ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ */
const MEDIAL_TONES = 'bbbbddddbbbbbdddddppp';

/** 홀소리의 갈래 */
export type VowelTone = 'bright' | 'dark' | 'plain';
const TONE_BY_LETTER: Readonly<Record<string, VowelTone>> = {
  b: 'bright',
  d: 'dark',
  p: 'plain',
};

/** 한글 한 글자의 홀소리 갈래 */
export function vowelToneOf(syllable: string): VowelTone {
  const offset = syllable.charCodeAt(0) - FIRST_SYLLABLE;
  const medial = Math.floor(offset / FINAL_COUNT) % MEDIAL_COUNT;
  return TONE_BY_LETTER[MEDIAL_TONES.charAt(medial)] ?? 'plain';
}

/** 받침이 있는지 */
export function hasFinalSound(syllable: string): boolean {
  return (syllable.charCodeAt(0) - FIRST_SYLLABLE) % FINAL_COUNT !== 0;
}

/** 이름 전체의 홀소리 느낌: 밝음과 깊음이 함께 있으면 섞임 */
export function nameVowelToneOf(name: string): Extract<NameTone, VowelTone | 'mixed'> {
  const tones = new Set(Array.from(name, vowelToneOf));
  if (tones.has('bright') && tones.has('dark')) return 'mixed';
  if (tones.has('bright')) return 'bright';
  return tones.has('dark') ? 'dark' : 'plain';
}

/** 이름 끝소리의 느낌 */
export function nameEndingToneOf(name: string): Extract<NameTone, 'open' | 'closed'> {
  return hasFinalSound(name.slice(-1)) ? 'closed' : 'open';
}
