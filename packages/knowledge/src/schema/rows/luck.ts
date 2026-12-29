import { z } from 'zod';

import { TEN_GOD_GROUPS, TEN_GODS, TWELVE_STAGES } from '../constants';
import {
  LUCK_AREAS,
  LUCK_MEETINGS,
  LUCK_NEXTS,
  LUCK_PAIR_SPANS,
  LUCK_PLACES,
  LUCK_SPANS,
  LUCK_SPLITS,
  LUCK_TONES,
} from '../luck-facts';
import { defineRowSchema } from '../table';

/** 날과 달과 해에 드는 십신의 모습 (luck-gods, T17.2) */
export const luckGodRowSchema = defineRowSchema({
  god: z.enum(TEN_GODS),
  span: z.enum(LUCK_SPANS),
  headline: z.string().min(1),
  text: z.string().min(1),
});

/** 그 기운이 나에게 주는 느낌과 해 볼 일 (luck-tones, T17.2). 하루의 해 볼 일은 luck-day-tips에 있다 */
export const luckToneRowSchema = defineRowSchema({
  group: z.enum(TEN_GOD_GROUPS),
  tone: z.enum(LUCK_TONES),
  span: z.enum(LUCK_SPANS),
  text: z.string().min(1),
  tip: z.string().min(1).optional(),
});

/** 하루의 해 볼 일 (luck-day-tips, T18.9) */
export const luckDayTipRowSchema = defineRowSchema({
  god: z.enum(TEN_GODS),
  tone: z.enum(LUCK_TONES),
  text: z.string().min(1),
});

/** 앞과 뒤의 기운이 갈릴 때의 말 (luck-splits, T17.2) */
export const luckSplitRowSchema = defineRowSchema({
  split: z.enum(LUCK_SPLITS),
  span: z.enum(LUCK_SPANS),
  text: z.string().min(1),
});

/** 대운과 세운의 앞뒤를 묶은 결론 하나 (luck-pairs, T18.3) */
export const luckPairRowSchema = defineRowSchema({
  front: z.enum(LUCK_TONES),
  back: z.enum(LUCK_TONES),
  span: z.enum(LUCK_PAIR_SPANS),
  text: z.string().min(1),
});

/** 10년 운에서 지금 지나는 다섯 해의 한마디 (luck-now, T18.5) */
export const luckNowRowSchema = defineRowSchema({
  now: z.enum(LUCK_TONES),
  next: z.enum(LUCK_NEXTS),
  headline: z.string().min(1),
  text: z.string().min(1),
});

/** 내 힘이 놓이는 자리 (luck-stages, T17.2) */
export const luckStageRowSchema = defineRowSchema({
  stage: z.enum(TWELVE_STAGES),
  /** 이 말을 쓰는 길이: 하루와 한 달은 같은 말, 한 해는 다른 말을 쓴다 (T17.5) */
  spans: z.array(z.enum(LUCK_SPANS)).min(1),
  text: z.string().min(1),
});

/** 원국의 자리와 만나는 모습 (luck-meetings, T17.2) */
export const luckMeetingRowSchema = defineRowSchema({
  meeting: z.enum(LUCK_MEETINGS),
  place: z.enum(LUCK_PLACES),
  spans: z.array(z.enum(LUCK_SPANS)).min(1),
  text: z.string().min(1),
});

/** 한 달과 한 해의 일·돈·사람 (luck-areas, T17.2) */
export const luckAreaRowSchema = defineRowSchema({
  group: z.enum(TEN_GOD_GROUPS),
  area: z.enum(LUCK_AREAS),
  spans: z.array(z.enum(LUCK_SPANS)).min(1),
  text: z.string().min(1),
});
