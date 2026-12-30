import { z } from 'zod';

import { REGULAR_GYEOKGUK } from '../chart-judgments';
import {
  FIVE_ELEMENTS,
  SINSAL_IDS,
  STEMS,
  STRENGTH_LEVELS,
  TEN_GOD_GROUPS,
  TEN_GODS,
} from '../constants';
import { defineRowSchema } from '../table';
import { CAREER_CUES, HEALTH_PATTERNS, SELF_POWERS, WEALTH_AMOUNTS } from '../topic-facts';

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
  /** 빈 기운이 둘 이상일 때 둘째부터 쓰는 문장 (T20.3) */
  next: z.string().min(1),
});

/** 태어난 날의 글자를 빗댄 한마디 (topic-self-stems, T18.5) */
export const topicSelfStemRowSchema = defineRowSchema({
  stem: z.enum(STEMS),
  /** 쉬운 모드의 여덟 글자 표에 적는 짧은 이름 (T20.1) */
  image: z.string().min(1),
  headline: z.string().min(1),
});

/** 쉬운 모드의 타고난 별: 신살 1군의 한마디와 풀이 (topic-stars, T20.1) */
export const topicStarRowSchema = defineRowSchema({
  sinsal: z.enum(SINSAL_IDS),
  name: z.string().min(1),
  headline: z.string().min(1),
  text: z.string().min(1),
});

/** 내 힘이 잘 쓰이는 때 (topic-self-powers, T18.5) */
export const topicSelfPowerRowSchema = defineRowSchema({
  power: z.enum(SELF_POWERS),
  text: z.string().min(1),
});

/** 일하는 사람으로서의 한마디와 맞는 일, 지치는 일 (topic-career, T18.6) */
export const topicCareerRowSchema = defineRowSchema({
  gyeokguk: z.enum(REGULAR_GYEOKGUK),
  headline: z.string().min(1),
  fit: z.string().min(1),
  tiring: z.string().min(1),
  tip: z.string().min(1),
});

/** 내 힘에 맞는 일하는 방식과 옮기기 전에 볼 것 (topic-career-ways, T18.6) */
export const topicCareerWayRowSchema = defineRowSchema({
  power: z.enum(SELF_POWERS),
  text: z.string().min(1),
  before: z.string().min(1),
});

/** 자리를 옮기기 좋은 해. {year}에 해를 넣는다 (topic-career-moves, T18.6) */
export const topicCareerMoveRowSchema = defineRowSchema({
  cue: z.enum(CAREER_CUES),
  text: z.string().min(1),
});

/** 옮기는 해에 잘 맞는 자리 (topic-career-turns, T18.6) */
export const topicCareerTurnRowSchema = defineRowSchema({
  group: z.enum(TEN_GOD_GROUPS),
  text: z.string().min(1),
});
