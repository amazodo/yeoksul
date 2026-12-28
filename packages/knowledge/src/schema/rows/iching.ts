import { z } from 'zod';

import { TRIGRAMS } from '../constants';
import {
  HEXAGRAM_COUNT,
  ICHING_PLACES,
  ICHING_SIGN_KINDS,
  ICHING_SIGN_WORDS,
} from '../iching-facts';
import { defineRowSchema } from '../table';

/** 한 효: 1 양, 0 음 */
const lineSchema = z.union([z.literal(0), z.literal(1)]);

/** 팔괘 (trigrams, T12.1). 줄은 아래에서 위로 */
export const trigramRowSchema = defineRowSchema({
  id: z.enum(TRIGRAMS),
  korean: z.string().min(1),
  hanja: z.string().length(1),
  /** 괘 이름을 부를 때 쓰는 말 ('수뢰둔'의 수·뢰) */
  imageKorean: z.string().min(1),
  imageHanja: z.string().length(1),
  /** 쉬운 말 ('물', '우레') */
  image: z.string().min(1),
  lines: z.tuple([lineSchema, lineSchema, lineSchema]),
});

/** 64괘 (hexagrams, T12.1) */
export const hexagramRowSchema = defineRowSchema({
  number: z.number().int().min(1).max(HEXAGRAM_COUNT),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  /** 아래 괘(내괘)와 위 괘(외괘) */
  lower: z.enum(TRIGRAMS),
  upper: z.enum(TRIGRAMS),
  /** 한마디 뜻 */
  meaning: z.string().min(1),
});

/** 길흉의 말 (iching-signs, T12.5) */
export const ichingSignRowSchema = defineRowSchema({
  word: z.enum(ICHING_SIGN_WORDS),
  korean: z.string().min(1),
  meaning: z.string().min(1),
  kind: z.enum(ICHING_SIGN_KINDS),
});

/** 괘사와 효사 (iching-texts, T12.5) */
export const ichingTextRowSchema = defineRowSchema({
  hexagram: z.number().int().min(1).max(HEXAGRAM_COUNT),
  place: z.enum(ICHING_PLACES),
  /** 원문의 한 대목 (15자까지). 웹폰트에 없는 글자가 든 대목은 피한다 */
  quote: z.string().min(1),
  /** 글에 나온 길흉의 말, 나온 차례 */
  signs: z.array(z.enum(ICHING_SIGN_WORDS)),
  /** 길흉의 말이 없는 글에 우리가 뜻을 보고 붙인 갈래 */
  tone: z.enum(ICHING_SIGN_KINDS).optional(),
  /** 쉬운 풀이. 괘사의 풀이는 카드에 있다 */
  easy: z.string().min(1).optional(),
});

export type TrigramRow = z.output<typeof trigramRowSchema>;
export type HexagramRow = z.output<typeof hexagramRowSchema>;
export type IchingSignRow = z.output<typeof ichingSignRowSchema>;
export type IchingTextRow = z.output<typeof ichingTextRowSchema>;
