import { z } from 'zod';

import { BRANCHES, FIVE_ELEMENTS, STEMS } from '../constants';
import { defineRowSchema } from '../table';
import { ZIWEI_BASES, ZIWEI_PALACES, ZIWEI_STARS } from '../ziwei-facts';

const starSchema = z.enum(ZIWEI_STARS);
const ganjiSchema = z
  .string()
  .regex(new RegExp(`^[${STEMS.join('')}][${BRANCHES.join('')}]$`, 'u'));

/** 자미두수 12궁 (ziwei-palaces, T14.1) */
export const ziweiPalaceRowSchema = defineRowSchema({
  id: z.enum(ZIWEI_PALACES),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  /** 쉬운 말로 무엇을 보는 자리인지 */
  theme: z.string().min(1),
});

/** 자미두수 별과 놓는 규칙 (ziwei-stars, T14.1) */
export const ziweiStarRowSchema = defineRowSchema({
  id: starSchema,
  korean: z.string().min(1),
  hanja: z.string().min(1),
  kind: z.enum(['major', 'minor']),
  base: z.enum(ZIWEI_BASES),
  /** base가 hour·month일 때 子시나 정월을 놓는 지지 */
  start: z.enum(BRANCHES).optional(),
  /** base에서 옮기는 칸 수. hour·month이면 세는 방향(1, -1) */
  offset: z.number().int(),
  /** 핵심 말 */
  keyword: z.string().min(1),
});

/** 연간마다의 녹존과 사화 (ziwei-year-stems, T14.1) */
export const ziweiYearStemRowSchema = defineRowSchema({
  stem: z.enum(STEMS),
  nokjon: z.enum(BRANCHES),
  /** 화록·화권·화과·화기 차례 */
  transforms: z.tuple([starSchema, starSchema, starSchema, starSchema]),
});

/** 납음오행 (nayin, T14.1) */
export const nayinRowSchema = defineRowSchema({
  pair: z.tuple([ganjiSchema, ganjiSchema]),
  hanja: z.string().min(1),
  element: z.enum(FIVE_ELEMENTS),
});

export type ZiweiPalaceRow = z.output<typeof ziweiPalaceRowSchema>;
export type ZiweiStarRow = z.output<typeof ziweiStarRowSchema>;
export type ZiweiYearStemRow = z.output<typeof ziweiYearStemRowSchema>;
export type NayinRow = z.output<typeof nayinRowSchema>;
