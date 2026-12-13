import { z } from 'zod';

import {
  BRANCHES,
  CLOCK_TIME_PATTERN,
  FIVE_ELEMENTS,
  FULL_CIRCLE_DEGREES,
  SOLAR_TERM_COUNT,
  SOLAR_TERM_INTERVAL_DEGREES,
  SOLAR_TERM_KINDS,
  STEMS,
  YIN_YANG,
} from '../constants';
import { kebabIdSchema } from '../common';
import { defineRowSchema } from '../table';

/** 한 글자 문자열 (한글 읽기·한자) */
const singleCharacter = z.string().length(1);

/** 1부터 시작하는 순서 번호 */
function orderSchema(count: number) {
  return z.number().int().min(1).max(count);
}

/** 'HH:MM' 시각 */
const clockTime = z
  .string()
  .regex(CLOCK_TIME_PATTERN, { error: "시각은 'HH:MM' 형식이어야 합니다" });

/** 천간 (heavenly-stems) */
export const heavenlyStemRowSchema = defineRowSchema({
  order: orderSchema(STEMS.length),
  stem: z.enum(STEMS),
  korean: singleCharacter,
  yinYang: z.enum(YIN_YANG),
  element: z.enum(FIVE_ELEMENTS),
});

/** 지지 (earthly-branches) */
export const earthlyBranchRowSchema = defineRowSchema({
  order: orderSchema(BRANCHES.length),
  branch: z.enum(BRANCHES),
  korean: singleCharacter,
  /** 띠 동물 */
  animal: z.string().min(1),
  yinYang: z.enum(YIN_YANG),
  element: z.enum(FIVE_ELEMENTS),
  /** 시진 시작·끝 시각 (子는 23:00~01:00처럼 자정을 넘는다) */
  hourStart: clockTime,
  hourEnd: clockTime,
  /** 월 순서: 절기 기준으로 寅월이 1, 丑월이 12 */
  monthOrder: orderSchema(BRANCHES.length),
  /** 그 달을 여는 절기(節)의 ID (solar-terms 테이블) */
  monthStartTerm: kebabIdSchema,
});

/** 오행 (five-elements) */
export const fiveElementRowSchema = defineRowSchema({
  element: z.enum(FIVE_ELEMENTS),
  korean: singleCharacter,
  hanja: singleCharacter,
  /** 상생: 이 오행이 낳는 오행 */
  generates: z.enum(FIVE_ELEMENTS),
  /** 상극: 이 오행이 이기는(누르는) 오행 */
  controls: z.enum(FIVE_ELEMENTS),
});

/** 24절기 (solar-terms) */
export const solarTermRowSchema = defineRowSchema({
  /** 입춘을 1로 하는 순서 */
  order: orderSchema(SOLAR_TERM_COUNT),
  id: kebabIdSchema,
  korean: z.string().min(1),
  hanja: z.string().min(1),
  /** 태양황경 (도) */
  longitude: z
    .number()
    .int()
    .min(0)
    .lt(FULL_CIRCLE_DEGREES)
    .multipleOf(SOLAR_TERM_INTERVAL_DEGREES),
  kind: z.enum(SOLAR_TERM_KINDS),
  /** 이 절기가 속한 달의 지지 */
  monthBranch: z.enum(BRANCHES),
});

export type HeavenlyStemRow = z.output<typeof heavenlyStemRowSchema>;
export type EarthlyBranchRow = z.output<typeof earthlyBranchRowSchema>;
export type FiveElementRow = z.output<typeof fiveElementRowSchema>;
export type SolarTermRow = z.output<typeof solarTermRowSchema>;
