import { z } from 'zod';

import { BRANCHES, STEMS } from '../constants';
import { DAY_ACTIVITIES, DAY_ITEMS, DAY_OFFICERS, DAY_STARS } from '../daypick-facts';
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
});

export type DayOfficerRow = z.output<typeof dayOfficerRowSchema>;
export type DayStarRow = z.output<typeof dayStarRowSchema>;
export type DayActivityRow = z.output<typeof dayActivityRowSchema>;
