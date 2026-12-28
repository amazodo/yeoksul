import { z } from 'zod';

import { FIVE_ELEMENTS, INITIAL_SOUNDS, SOUND_CLASSES } from '../constants';
import {
  NAME_BOND_TARGETS,
  NAME_BONDS,
  NAME_MOODS,
  NAME_NUMBER_MARKS,
  NAME_TONES,
  NAME_TRAITS,
  NAME_VOWEL_TONES,
  NAME_WHO,
} from '../naming-facts';
import { defineRowSchema } from '../table';

/** 첫소리 오행 (initial-sound-elements, T11.1): 된소리는 해례본의 병서처럼 같은 갈래에 둔다 */
export const initialSoundElementRowSchema = defineRowSchema({
  initial: z.enum(INITIAL_SOUNDS),
  soundClass: z.enum(SOUND_CLASSES),
  element: z.enum(FIVE_ELEMENTS),
});

export type InitialSoundElementRow = z.output<typeof initialSoundElementRowSchema>;

/** 81수리의 가장 큰 수 */
const MAX_NAME_NUMBER = 81;
/** 81수의 갈래를 적은 자료의 수 */
const NUMBER_SOURCE_COUNT = 3;

const syllable = z.string().regex(/^[가-힣]$/u);
const hanjaText = z.string().regex(/^\p{Script=Han}+$/u);

/** 81수의 갈래와 짧은 풀이 (name-numbers, T11.5) */
export const nameNumberRowSchema = defineRowSchema({
  number: z.int().min(1).max(MAX_NAME_NUMBER),
  /** 자료 셋이 적은 갈래 */
  marks: z.array(z.enum(NAME_NUMBER_MARKS)).length(NUMBER_SOURCE_COUNT),
  title: z.string().min(1),
  text: z.string().min(1),
});

/** 이웃한 소리 두 개의 울림 (name-flows, T11.5) */
export const nameFlowRowSchema = defineRowSchema({
  pair: z.tuple([z.enum(FIVE_ELEMENTS), z.enum(FIVE_ELEMENTS)]),
  title: z.string().min(1),
  text: z.string().min(1),
});

/** 오행마다 이름에 보태는 힘 (name-elements, T11.5) */
export const nameElementRowSchema = defineRowSchema({
  element: z.enum(FIVE_ELEMENTS),
  /** 우리말 이름 ('나무') */
  plain: z.string().min(1),
  image: z.string().min(1),
  text: z.string().min(1),
  /** 이 기운의 글자 예 */
  letters: z.array(z.tuple([syllable, hanjaText])).min(1),
});

/** 타고난 기운마다의 성향과 많고 적을 때의 말 (name-natures, T11.9) */
export const nameNatureRowSchema = defineRowSchema({
  element: z.enum(FIVE_ELEMENTS),
  mood: z.enum(NAME_MOODS),
  nature: z.string().min(1),
  many: z.string().min(1),
  missing: z.string().min(1),
});

/** 성향과 이름의 울림 (name-echoes, T11.9) */
export const nameEchoRowSchema = defineRowSchema({
  mood: z.enum(NAME_MOODS),
  tone: z.enum(NAME_VOWEL_TONES),
  text: z.string().min(1),
});

/** 부모의 기운과 아이 또는 이름 (name-bonds, T11.10) */
export const nameBondRowSchema = defineRowSchema({
  target: z.enum(NAME_BOND_TARGETS),
  bond: z.enum(NAME_BONDS),
  text: z.string().min(1),
});

/** 첫소리의 느낌 (name-voices, T11.5) */
export const nameVoiceRowSchema = defineRowSchema({
  soundClass: z.enum(SOUND_CLASSES),
  text: z.string().min(1),
});

/** 홀소리와 끝소리의 느낌 (name-tones, T11.5) */
export const nameToneRowSchema = defineRowSchema({
  tone: z.enum(NAME_TONES),
  text: z.string().min(1),
});

/** 이름에 자주 쓰는 글자의 뜻 (name-characters, T11.5) */
export const nameCharacterRowSchema = defineRowSchema({
  reading: syllable,
  hanja: hanjaText,
  gloss: z.string().min(1),
  /** 뜻이 어두워 다른 글자를 권하는 글자 */
  care: z.literal(true).optional(),
});

/** 성씨에 흔히 쓰는 한자 (name-surnames, T11.5) */
export const nameSurnameRowSchema = defineRowSchema({
  surname: z.string().regex(/^[가-힣]{1,2}$/u),
  hanja: hanjaText,
});

/** 이름에 담을 바람 (name-traits, T11.7) */
export const nameTraitRowSchema = defineRowSchema({
  id: z.enum(NAME_TRAITS),
  korean: z.string().min(1),
  text: z.string().min(1),
});

/** 이름 후보 (name-candidates, T11.7) */
export const nameCandidateRowSchema = defineRowSchema({
  trait: z.enum(NAME_TRAITS),
  name: z.string().regex(/^[가-힣]{2}$/u),
  hanja: hanjaText,
  who: z.enum(NAME_WHO),
  /** '~기를 바라는 이름이에요'로 이어지는 말 */
  wish: z.string().regex(/기를$/u),
});

export type NameNumberRow = z.output<typeof nameNumberRowSchema>;
export type NameFlowRow = z.output<typeof nameFlowRowSchema>;
export type NameElementRow = z.output<typeof nameElementRowSchema>;
export type NameNatureRow = z.output<typeof nameNatureRowSchema>;
export type NameEchoRow = z.output<typeof nameEchoRowSchema>;
export type NameBondRow = z.output<typeof nameBondRowSchema>;
export type NameVoiceRow = z.output<typeof nameVoiceRowSchema>;
export type NameToneRow = z.output<typeof nameToneRowSchema>;
export type NameCharacterRow = z.output<typeof nameCharacterRowSchema>;
export type NameSurnameRow = z.output<typeof nameSurnameRowSchema>;
export type NameTraitRow = z.output<typeof nameTraitRowSchema>;
export type NameCandidateRow = z.output<typeof nameCandidateRowSchema>;
