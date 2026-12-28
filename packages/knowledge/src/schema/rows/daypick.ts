import { z } from 'zod';

import { BRANCHES, STEMS } from '../constants';
import { DAY_ACTIVITIES, DAY_GODS, DAY_ITEMS, DAY_OFFICERS, DAY_STARS } from '../daypick-facts';
import { defineRowSchema } from '../table';

/** 寅월부터 丑월까지 */
const MONTH_COUNT = 12;

/** 달마다 글자를 이어 적은 열두 칸. 빈 칸은 그달에 없다는 뜻 */
function monthlySchema(pattern: string) {
  return z.array(z.string().regex(new RegExp(`^(?:${pattern})*$`, 'u'))).length(MONTH_COUNT);
}

const STEM_PATTERN = `[${STEMS.join('')}]`;
const BRANCH_PATTERN = `[${BRANCHES.join('')}]`;

/** 건제십이신 (day-officers, T13.1) */
export const dayOfficerRowSchema = defineRowSchema({
  id: z.enum(DAY_OFFICERS),
  korean: z.string().min(1),
  hanja: z.string().length(1),
  /** 할 일의 까닭에 들지 않을 때 쓰는 말 */
  text: z.string().min(1),
});

/** 날의 신살 (day-stars, T13.1): 적힌 조건이 모두 맞는 날 */
export const dayStarRowSchema = defineRowSchema({
  id: z.enum(DAY_STARS),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  stems: monthlySchema(STEM_PATTERN).optional(),
  branches: monthlySchema(BRANCH_PATTERN).optional(),
  ganji: monthlySchema(`${STEM_PATTERN}${BRANCH_PATTERN}`).optional(),
});

/** 할 일마다의 까닭 (day-activities, T13.1) */
export const dayActivityRowSchema = defineRowSchema({
  id: z.enum(DAY_ACTIVITIES),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  good: z.array(z.enum(DAY_ITEMS)).min(1),
  avoid: z.array(z.enum(DAY_ITEMS)).min(1),
  /** 꺼리는 까닭이 있을 때 해 볼 일 */
  careTip: z.string().min(1),
  /** 손 없는 날을 함께 보는 일에만 있다 */
  sonless: z.string().min(1).optional(),
  /** 주말일 때 덧붙이는 말 */
  weekend: z.string().min(1).optional(),
});

/** 황도와 흑도의 열두 신 (day-gods, T13.5) */
export const dayGodRowSchema = defineRowSchema({
  id: z.enum(DAY_GODS),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  /** 황도면 true */
  bright: z.boolean(),
  text: z.string().min(1),
});

/** 까닭을 부르는 말 (day-words, T13.5) */
export const dayWordRowSchema = defineRowSchema({
  item: z.enum(DAY_ITEMS),
  headline: z.string().min(1),
  /** 꺼리는 까닭으로 쓰일 때의 말 */
  caution: z.string().min(1).optional(),
});

/** 할 일마다 좋은 까닭을 풀어 쓴 말 (day-wishes, T13.5) */
export const dayWishRowSchema = defineRowSchema({
  activity: z.enum(DAY_ACTIVITIES),
  item: z.enum(DAY_ITEMS),
  text: z.string().min(1),
});

export type DayOfficerRow = z.output<typeof dayOfficerRowSchema>;
export type DayStarRow = z.output<typeof dayStarRowSchema>;
export type DayActivityRow = z.output<typeof dayActivityRowSchema>;
export type DayGodRow = z.output<typeof dayGodRowSchema>;
export type DayWordRow = z.output<typeof dayWordRowSchema>;
export type DayWishRow = z.output<typeof dayWishRowSchema>;
