import { z } from 'zod';

import { FIVE_ELEMENTS, STEMS } from '../constants';
import {
  QIMEN_DOORS,
  QIMEN_HOURS,
  QIMEN_PAIRS,
  QIMEN_PURPOSES,
  QIMEN_SPIRITS,
  QIMEN_STARS,
  QIMEN_WONDERS,
} from '../qimen-facts';
import { defineRowSchema } from '../table';

/** 낙서의 아홉 자리 */
const PALACE_COUNT = 9;
const MAX_SCORE = 100;
const palaceSchema = z.number().int().min(1).max(PALACE_COUNT);
const textSchema = z.string().min(1);

/** 절기마다의 국수 (qimen-terms) */
export const qimenTermRowSchema = defineRowSchema({
  /** solar-terms 표의 절기 */
  id: textSchema,
  korean: textSchema,
  /** 양둔인지 */
  forward: z.boolean(),
  upper: palaceSchema,
  middle: palaceSchema,
  lower: palaceSchema,
});

/** 여덟 문 (qimen-doors) */
export const qimenDoorRowSchema = defineRowSchema({
  id: z.enum(QIMEN_DOORS),
  korean: textSchema,
  hanja: textSchema,
  palace: palaceSchema,
  element: z.enum(FIVE_ELEMENTS),
  /** 쉬운 이름 */
  plain: textSchema,
  /** 세 길문인지 */
  good: z.boolean(),
  score: z.number().int().min(0).max(MAX_SCORE),
  text: textSchema,
});

/** 아홉 별 (qimen-stars) */
export const qimenStarRowSchema = defineRowSchema({
  id: z.enum(QIMEN_STARS),
  korean: textSchema,
  hanja: textSchema,
  palace: palaceSchema,
  score: z.number().int(),
});

/** 여덟 신 (qimen-spirits) */
export const qimenSpiritRowSchema = defineRowSchema({
  id: z.enum(QIMEN_SPIRITS),
  korean: textSchema,
  hanja: textSchema,
  score: z.number().int(),
  text: textSchema,
});

/** 세 기 (qimen-wonders) */
export const qimenWonderRowSchema = defineRowSchema({
  id: z.enum(QIMEN_WONDERS),
  stem: z.enum(['乙', '丙', '丁']),
  korean: textSchema,
  hanja: textSchema,
  /** 힘을 쓰지 못하는 자리 */
  tombs: z.array(palaceSchema).min(1),
  score: z.number().int(),
  text: textSchema,
});

/** 겹친 천간의 모양 (qimen-pairs) */
export const qimenPairRowSchema = defineRowSchema({
  id: z.enum(QIMEN_PAIRS),
  sky: z.enum(STEMS),
  ground: z.array(z.enum(STEMS)).min(1),
  korean: textSchema,
  hanja: textSchema,
  score: z.number().int(),
  text: textSchema,
});

/** 때 전체에 걸리는 것 (qimen-hours) */
export const qimenHourRowSchema = defineRowSchema({
  id: z.enum(QIMEN_HOURS),
  korean: textSchema,
  hanja: textSchema,
  score: z.number().int(),
  title: textSchema,
  text: textSchema,
});

/** 할 일마다 찾는 문 (qimen-purposes) */
export const qimenPurposeRowSchema = defineRowSchema({
  id: z.enum(QIMEN_PURPOSES),
  label: textSchema,
  door: z.enum(QIMEN_DOORS),
  text: textSchema,
  /** 해 볼 일 */
  tip: textSchema,
});

export type QimenTermRow = z.output<typeof qimenTermRowSchema>;
export type QimenDoorRow = z.output<typeof qimenDoorRowSchema>;
export type QimenStarRow = z.output<typeof qimenStarRowSchema>;
export type QimenSpiritRow = z.output<typeof qimenSpiritRowSchema>;
export type QimenWonderRow = z.output<typeof qimenWonderRowSchema>;
export type QimenPairRow = z.output<typeof qimenPairRowSchema>;
export type QimenHourRow = z.output<typeof qimenHourRowSchema>;
export type QimenPurposeRow = z.output<typeof qimenPurposeRowSchema>;
