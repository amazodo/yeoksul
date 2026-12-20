import { z } from 'zod';

import { kebabIdSchema } from '../common';
import {
  BRANCHES,
  FIVE_ELEMENTS,
  SINSAL_BASIS_POSITIONS,
  SINSAL_IDS,
  SINSAL_NATURES,
  STEMS,
} from '../constants';
import { defineRowSchema } from '../table';

const branchSchema = z.enum(BRANCHES);

/** 신살 정의 (sinsal): 이름, 길흉 분류, 찾는 기준, 산출표 */
export const sinsalRowSchema = defineRowSchema({
  id: z.enum(SINSAL_IDS),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  nature: z.enum(SINSAL_NATURES),
  /** 기본 기준 (Q6: 일간·일지 기본) */
  basis: z.enum(SINSAL_BASIS_POSITIONS),
  /** 전문가 모드에서 함께 보여 줄 기준 (Q6: 연간·연지 병기) */
  alternateBasis: z.enum(SINSAL_BASIS_POSITIONS).optional(),
  /** 산출표 테이블 ID (예: sinsal-cheoneul-gwiin, branch-wonjin) */
  table: kebabIdSchema,
});

/** 천을귀인 (sinsal-cheoneul-gwiin): 천간별 양귀·음귀 지지 */
export const cheoneulGwiinRowSchema = defineRowSchema({
  stem: z.enum(STEMS),
  /** 양귀(陽貴) — 『삼명통회』: 先天坤의 子에서 시작 */
  yangBranch: branchSchema,
  /** 음귀(陰貴) — 『삼명통회』: 後天坤의 申에서 시작 */
  yinBranch: branchSchema,
});

/** 삼합 기준 신살 (sinsal-by-three-combination): 삼합 국의 오행별 역마·도화·화개 지지 */
export const threeCombinationSinsalRowSchema = defineRowSchema({
  element: z.enum(FIVE_ELEMENTS),
  yeokma: branchSchema,
  dohwa: branchSchema,
  hwagae: branchSchema,
});

/** 천간·지지 한 쌍 (sinsal-yangin: 천간 → 양인 지지 / sinsal-goegang·sinsal-baekho: 해당 간지) */
export const stemBranchRowSchema = defineRowSchema({
  stem: z.enum(STEMS),
  branch: branchSchema,
});

export type SinsalRow = z.output<typeof sinsalRowSchema>;
export type CheoneulGwiinRow = z.output<typeof cheoneulGwiinRowSchema>;
export type ThreeCombinationSinsalRow = z.output<typeof threeCombinationSinsalRowSchema>;
export type StemBranchRow = z.output<typeof stemBranchRowSchema>;
