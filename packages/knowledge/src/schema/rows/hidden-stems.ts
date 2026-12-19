import { z } from 'zod';

import { BRANCHES, HIDDEN_STEM_ROLES, STEMS } from '../constants';
import { defineRowSchema } from '../table';

/** 지장간 하나: 천간, 역할, 사령 일수 */
const hiddenStemSchema = z.strictObject({
  stem: z.enum(STEMS),
  role: z.enum(HIDDEN_STEM_ROLES),
  days: z.number().int().positive(),
});

/**
 * 지장간 (hidden-stems): 지지 하나가 품은 천간들을 사령 순서대로 적는다.
 * 순서대로 앞 천간부터 days일씩 사령하며, 마지막(정기)이 남은 기간을 맡는다.
 */
export const hiddenStemRowSchema = defineRowSchema({
  branch: z.enum(BRANCHES),
  stems: z.array(hiddenStemSchema).min(1),
});

export type HiddenStem = z.output<typeof hiddenStemSchema>;
export type HiddenStemRow = z.output<typeof hiddenStemRowSchema>;
