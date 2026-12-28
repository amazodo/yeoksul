import { z } from 'zod';

import { TRIGRAMS } from '../constants';
import { HEXAGRAM_COUNT } from '../iching-facts';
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

export type TrigramRow = z.output<typeof trigramRowSchema>;
export type HexagramRow = z.output<typeof hexagramRowSchema>;
