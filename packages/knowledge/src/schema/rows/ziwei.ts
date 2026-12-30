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
  /** 쉬운 모드에서 별 이름 대신 부르는 말. '○○의 별'로 쓴다 (T20.2) */
  plain: z.string().min(1),
  keyword: z.string().min(1),
});

/** 연간마다의 녹존과 사화 (ziwei-year-stems, T14.1) */
export const ziweiYearStemRowSchema = defineRowSchema({
  stem: z.enum(STEMS),
  nokjon: z.enum(BRANCHES),
  /** 천괴와 천월의 자리 (T14.6) */
  goe: z.enum(BRANCHES),
  wol: z.enum(BRANCHES),
  /** 화록·화권·화과·화기 차례 */
  transforms: z.tuple([starSchema, starSchema, starSchema, starSchema]),
});

/** 연지마다의 화성·영성과 소한의 첫 자리 (ziwei-year-branches, T14.6) */
export const ziweiYearBranchRowSchema = defineRowSchema({
  branch: z.enum(BRANCHES),
  /** 子시의 화성과 영성 */
  fire: z.enum(BRANCHES),
  bell: z.enum(BRANCHES),
  /** 한 살의 소한 */
  minor: z.enum(BRANCHES),
});

/** 큰 별의 밝기와 열 해마다의 말 (ziwei-lights, T14.6) */
export const ziweiLightRowSchema = defineRowSchema({
  id: starSchema,
  /** 子부터 亥까지: 묘·왕·득·이·평·불·함 */
  grades: z.string().regex(/^[묘왕득이평불함]{12}$/u),
  /** 열 해 가운데 더 또렷한 쪽 */
  half: z.enum(['first', 'second']).optional(),
  bright: z.string().min(1),
  /** 그늘진 자리가 없는 별에는 없다 */
  dim: z.string().min(1).optional(),
  decade: z.string().min(1),
});

/** 궁마다의 열 해와 한 해의 말 (ziwei-limits, T14.6) */
export const ziweiLimitRowSchema = defineRowSchema({
  palace: z.enum(ZIWEI_PALACES),
  title: z.string().min(1),
  text: z.string().min(1),
  good: z.string().min(1),
  care: z.string().min(1),
  year: z.string().min(1),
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
export type ZiweiYearBranchRow = z.output<typeof ziweiYearBranchRowSchema>;
export type ZiweiLightRow = z.output<typeof ziweiLightRowSchema>;
export type ZiweiLimitRow = z.output<typeof ziweiLimitRowSchema>;
export type NayinRow = z.output<typeof nayinRowSchema>;
