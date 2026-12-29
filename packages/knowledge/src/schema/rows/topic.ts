import { z } from 'zod';

import { FIVE_ELEMENTS, STEMS, STRENGTH_LEVELS, TEN_GODS } from '../constants';
import { defineRowSchema } from '../table';
import { HEALTH_PATTERNS, SELF_POWERS, WEALTH_AMOUNTS } from '../topic-facts';

/** 기본 풀이 한 묶음: 한마디, 모습, 조심할 점, 해 볼 일 */
const BASE_TEXTS = {
  headline: z.string().min(1),
  text: z.string().min(1),
  caution: z.string().min(1),
  tip: z.string().min(1),
};

/** 재물의 많고 적음과 내 힘 (topic-wealth, T17.5) */
export const topicWealthRowSchema = defineRowSchema({
  amount: z.enum(WEALTH_AMOUNTS),
  strength: z.enum(STRENGTH_LEVELS),
  ...BASE_TEXTS,
});

/** 배우자 자리에 앉은 십신 (topic-spouse, T17.5) */
export const topicSpouseRowSchema = defineRowSchema({
  god: z.enum(TEN_GODS),
  ...BASE_TEXTS,
});

/** 두드러진 오행과 생활 습관 (topic-health, T17.5) */
export const topicHealthRowSchema = defineRowSchema({
  pattern: z.enum(HEALTH_PATTERNS),
  ...BASE_TEXTS,
});

/** 비어 있는 오행의 한 문장 (topic-health-missing, T17.5) */
export const topicHealthMissingRowSchema = defineRowSchema({
  element: z.enum(FIVE_ELEMENTS),
  text: z.string().min(1),
});

/** 태어난 날의 글자를 빗댄 한마디 (topic-self-stems, T18.5) */
export const topicSelfStemRowSchema = defineRowSchema({
  stem: z.enum(STEMS),
  headline: z.string().min(1),
});

/** 내 힘이 잘 쓰이는 때 (topic-self-powers, T18.5) */
export const topicSelfPowerRowSchema = defineRowSchema({
  power: z.enum(SELF_POWERS),
  text: z.string().min(1),
});
