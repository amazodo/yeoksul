import { z } from 'zod';

import { BRANCHES, STAGE_DIRECTIONS, STEMS, TWELVE_STAGES } from '../constants';
import { defineRowSchema } from '../table';

/** 12운성 단계 이름 (twelve-stage-names) */
export const twelveStageNameRowSchema = defineRowSchema({
  order: z.number().int().min(1).max(TWELVE_STAGES.length),
  id: z.enum(TWELVE_STAGES),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  /** 다른 이름 (예: 건록 = 임관) */
  aliases: z.array(z.string().min(1)).default([]),
});

/**
 * 천간별 12운성 시작점 (twelve-stages): 장생 지지와 진행 방향.
 * 장생 지지에서 시작해 방향대로 한 칸씩 목욕·관대·…·양으로 나아간다.
 */
export const twelveStageStartRowSchema = defineRowSchema({
  stem: z.enum(STEMS),
  birthBranch: z.enum(BRANCHES),
  direction: z.enum(STAGE_DIRECTIONS),
});

export type TwelveStageNameRow = z.output<typeof twelveStageNameRowSchema>;
export type TwelveStageStartRow = z.output<typeof twelveStageStartRowSchema>;
