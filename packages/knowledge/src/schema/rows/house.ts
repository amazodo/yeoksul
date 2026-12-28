import { z } from 'zod';

import { FIVE_ELEMENTS } from '../constants';
import { HOUSE_DIRECTIONS, HOUSE_STARS } from '../house-facts';
import { defineRowSchema } from '../table';

/** 괘의 줄 하나: 1이 양, 0이 음 (짝에서는 1이 다름, 0이 같음) */
const lineSchema = z.union([z.literal(0), z.literal(1)]);
/** 괘의 세 줄, 아래에서 위로 */
const linesSchema = z.tuple([lineSchema, lineSchema, lineSchema]);
const MAX_SCORE = 100;
const scoreSchema = z.number().int().min(0).max(MAX_SCORE);
const textSchema = z.string().min(1);

/** 집의 여덟 방향 (house-directions, T15.5) */
export const houseDirectionRowSchema = defineRowSchema({
  id: z.enum(HOUSE_DIRECTIONS),
  korean: textSchema,
  gua: textSchema,
  hanja: z.string().length(1),
  element: z.enum(FIVE_ELEMENTS),
  /** 동사택(east)과 서사택(west) */
  group: z.enum(['east', 'west']),
  lines: linesSchema,
  /** 거실의 큰 창이 이쪽을 볼 때의 풀이 */
  facingTitle: textSchema,
  facingScore: scoreSchema,
  facing: textSchema,
  facingTip: textSchema,
  /** 머리를 이쪽에 두고 잘 때의 풀이 */
  headScore: scoreSchema,
  head: textSchema,
  /** 본명괘가 이 괘인 사람 */
  person: textSchema,
});

/** 팔택의 여덟 가지 짝 (house-stars, T15.5) */
export const houseStarRowSchema = defineRowSchema({
  id: z.enum(HOUSE_STARS),
  korean: textSchema,
  hanja: textSchema,
  flips: linesSchema,
  score: scoreSchema,
  meaning: textSchema,
  /** 현관과 안방의 짝일 때 */
  bedroom: textSchema,
  bedroomTip: textSchema.optional(),
  /** 현관과 부엌의 짝일 때 */
  kitchen: textSchema,
  kitchenTip: textSchema.optional(),
  /** 나의 괘에서 본 방향일 때 */
  person: textSchema,
  /** 그 방향을 쓰는 법 */
  use: textSchema,
});

export type HouseDirectionRow = z.output<typeof houseDirectionRowSchema>;
export type HouseStarRow = z.output<typeof houseStarRowSchema>;
