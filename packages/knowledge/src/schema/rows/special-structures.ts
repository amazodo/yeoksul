import { z } from 'zod';

import { kebabIdSchema } from '../common';
import { BRANCHES, FIVE_ELEMENTS, SPECIAL_STRUCTURE_RULES, STEMS } from '../constants';
import { defineRowSchema } from '../table';

/** 0~1 비율 */
const ratioSchema = z.number().min(0).max(1);

/**
 * 특수 구조 (special-structures, T3.7): 일반 억부로 보기 어려운 구조를 찾는 규칙.
 * v1은 찾아서 '판단 보류'와 이유만 낸다. 규칙(rule)마다 엔진이 보는 조건이 다르고, 적힌 값이 그 조건의 문턱이다.
 */
export const specialStructureRowSchema = defineRowSchema({
  id: kebabIdSchema,
  rule: z.enum(SPECIAL_STRUCTURE_RULES),
  /** 원문 이름 (从财·曲直·甲己化土 …) */
  name: z.string().min(1),
  /** 일행득기의 일간 오행, 화기의 화신 오행 */
  element: z.enum(FIVE_ELEMENTS).optional(),
  /** 화기: 서로 합하는 두 천간 (일간이 둘 중 하나) */
  stems: z.tuple([z.enum(STEMS), z.enum(STEMS)]).optional(),
  /** 화기: 화신이 득령하는 월지 */
  months: z.array(z.enum(BRANCHES)).min(1).optional(),
  /** 화기: 이 천간 가운데 하나가 투간하면 월지와 상관없이 화한다 */
  revealedAny: z.array(z.enum(STEMS)).min(1).optional(),
  /** 일행득기: 방·국 대신 이 지지가 모두 있어야 한다 (稼穑의 四库) */
  allBranches: z.array(z.enum(BRANCHES)).min(1).optional(),
  /** 일간을 돕는 힘의 비율 (강약 supportRatio) 하한·상한 */
  minSupportRatio: ratioSchema.optional(),
  maxSupportRatio: ratioSchema.optional(),
  /** 빼는 힘 가운데 가장 센 십신 묶음의 몫 하한 */
  minDominantShare: ratioSchema.optional(),
  /** 신강이면 성립하지 않는다 */
  notStrong: z.literal(true).optional(),
  /** 가종(假从): 프로파일 settings.special.falseFollow가 켜졌을 때만 쓴다 (T4.4) */
  falseFollow: z.literal(true).optional(),
  /** 원문 구절 */
  quote: z.string().min(1),
  /** 한 줄 설명 (보류 이유 문장 바탕) */
  description: z.string().min(1),
});

export type SpecialStructureRow = z.output<typeof specialStructureRowSchema>;
