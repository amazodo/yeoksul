import { z } from 'zod';

import { BRANCHES, STEMS } from '../constants';
import {
  DAY_ACTIVITIES,
  DAY_DIRECTIONS,
  DAY_GODS,
  DAY_HOURS,
  DAY_ITEMS,
  DAY_OFFICERS,
  DAY_STARS,
} from '../daypick-facts';
import { HOUSE_DIRECTIONS } from '../house-facts';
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
  /** 그 일을 흔히 하는 시각의 테두리와 부르는 말. 시각을 고르지 않는 일에는 없다 (T13.6) */
  hours: z
    .object({ from: z.enum(BRANCHES), to: z.enum(BRANCHES), label: z.string().min(1) })
    .optional(),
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
  /** 시에 들 때의 말. 황도에만 있다 (T13.6) */
  hourText: z.string().min(1).optional(),
});

/** 甲子순부터 여섯 열흘 */
const DECADE_COUNT = 6;
/** 시의 지지를 이어 적은 칸 */
const hourCells = (count: number) =>
  z.array(z.string().regex(new RegExp(`^${BRANCH_PATTERN}+$`, 'u'))).length(count);

/** 시각의 까닭 (day-hours, T13.6): 천간·지지·열흘 가운데 하나로 찾는다 */
export const dayHourRowSchema = defineRowSchema({
  id: z.enum(DAY_HOURS),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  good: z.boolean(),
  /** 이 할 일에서만 본다 */
  only: z.array(z.enum(DAY_ACTIVITIES)).min(1).optional(),
  stems: hourCells(STEMS.length).optional(),
  branches: hourCells(BRANCHES.length).optional(),
  decades: hourCells(DECADE_COUNT).optional(),
  text: z.string().min(1),
});

/** 손이 방향을 옮기는 열흘 */
const GUEST_CYCLE_DAYS = 10;
const directionCells = (count: number) => z.array(z.array(z.enum(HOUSE_DIRECTIONS))).length(count);

/** 해와 날의 방향 (day-directions, T13.6) */
export const dayDirectionRowSchema = defineRowSchema({
  id: z.enum(DAY_DIRECTIONS),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  good: z.boolean(),
  years: directionCells(BRANCHES.length).optional(),
  lunarDays: directionCells(GUEST_CYCLE_DAYS).optional(),
  stems: directionCells(STEMS.length).optional(),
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
export type DayHourRow = z.output<typeof dayHourRowSchema>;
export type DayDirectionRow = z.output<typeof dayDirectionRowSchema>;
export type DayWordRow = z.output<typeof dayWordRowSchema>;
export type DayWishRow = z.output<typeof dayWishRowSchema>;
