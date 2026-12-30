import { z } from 'zod';

import { FIVE_ELEMENTS } from '../constants';
import {
  HOUSE_DIRECTIONS,
  HOUSE_KINDS,
  HOUSE_MOUNTAINS,
  HOUSE_SIDES,
  HOUSE_STAR_SHAPES,
  HOUSE_STAR_TIMES,
  HOUSE_STARS,
} from '../house-facts';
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

/** 아홉 별의 수 */
const STAR_COUNT = 9;
const starSchema = z.number().int().min(1).max(STAR_COUNT);
const directionSchema = z.enum(HOUSE_DIRECTIONS);

/** 24방위 (house-mountains, T15.4) */
export const houseMountainRowSchema = defineRowSchema({
  id: z.enum(HOUSE_MOUNTAINS),
  korean: textSchema,
  direction: directionSchema,
  /** 한 궁의 세 자리: 지원·천원·인원 */
  dragon: z.enum(['earth', 'sky', 'person']),
  /** 이 자리로 셈할 때 별이 나아가는지 */
  forward: z.boolean(),
  /** 자리의 가운데를 벗어났을 때 쓰는 별 */
  substitute: starSchema,
  /** 양의 집에서의 이름 */
  spirit: textSchema,
  spiritHanja: textSchema,
});

/** 이사 온 쪽으로 정하는 집의 음양 (house-kinds, T15.4) */
export const houseKindRowSchema = defineRowSchema({
  id: z.enum(HOUSE_KINDS),
  korean: textSchema,
  hanja: textSchema,
  /** 전에 살던 집이 있는 쪽 */
  from: z.array(directionSchema).min(1),
  strong: textSchema,
  title: textSchema,
  text: textSchema,
});

/** 여덟 쪽의 쓰임 (house-sides, T15.4) */
export const houseSideRowSchema = defineRowSchema({
  id: z.enum(HOUSE_SIDES),
  yang: directionSchema.optional(),
  yin: directionSchema.optional(),
  score: scoreSchema,
  title: textSchema,
  text: textSchema,
  tip: textSchema.optional(),
});

/** 별이 맞은 때 (house-star-times, T15.4) */
export const houseStarTimeRowSchema = defineRowSchema({
  id: z.enum(HOUSE_STAR_TIMES),
  korean: textSchema,
  /** 별에서 지금의 운을 뺀 수를 아홉으로 나눈 나머지 */
  offsets: z
    .array(
      z
        .number()
        .int()
        .min(0)
        .max(STAR_COUNT - 1),
    )
    .min(1),
  score: scoreSchema,
  door: textSchema,
  doorText: textSchema,
  doorTip: textSchema.optional(),
  bedroom: textSchema,
  bedroomText: textSchema,
  bedroomTip: textSchema.optional(),
});

/** 앞뒤의 지세: 낮고 트임, 높고 든든함 */
const landSchema = z.enum(['open', 'high']);

/** 집의 모양 (house-star-shapes, T15.4) */
export const houseStarShapeRowSchema = defineRowSchema({
  id: z.enum(HOUSE_STAR_SHAPES),
  korean: textSchema,
  hanja: textSchema,
  front: landSchema.optional(),
  back: landSchema.optional(),
  score: scoreSchema,
  title: textSchema,
  text: textSchema,
  use: textSchema,
});

/** 해의 아홉 별 (house-year-stars, T15.4) */
export const houseYearStarRowSchema = defineRowSchema({
  id: textSchema,
  star: starSchema,
  korean: textSchema,
  hanja: textSchema,
  kind: z.enum(['good', 'quiet', 'plain']),
  text: textSchema.optional(),
});

export type HouseMountainRow = z.output<typeof houseMountainRowSchema>;
export type HouseKindRow = z.output<typeof houseKindRowSchema>;
export type HouseSideRow = z.output<typeof houseSideRowSchema>;
export type HouseStarTimeRow = z.output<typeof houseStarTimeRowSchema>;
export type HouseStarShapeRow = z.output<typeof houseStarShapeRowSchema>;
export type HouseYearStarRow = z.output<typeof houseYearStarRowSchema>;
export type HouseDirectionRow = z.output<typeof houseDirectionRowSchema>;
export type HouseStarRow = z.output<typeof houseStarRowSchema>;
