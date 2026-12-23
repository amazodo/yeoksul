import { z } from 'zod';

import { kebabIdSchema } from '../common';
import {
  BRANCHES,
  EXTENDED_SINSAL_IDS,
  FIVE_ELEMENTS,
  SINSAL_BASIS_POSITIONS,
  SINSAL_GROUPS,
  SINSAL_IDS,
  SINSAL_NATURES,
  STEMS,
} from '../constants';
import { defineRowSchema } from '../table';

const branchSchema = z.enum(BRANCHES);

/** 신살 정의 (sinsal): 이름, 군(1군 기본 표시·2군 전문가 모드), 길흉 분류, 찾는 기준, 산출표 */
export const sinsalRowSchema = defineRowSchema({
  id: z.enum([...SINSAL_IDS, ...EXTENDED_SINSAL_IDS]),
  /** Q6: 1군은 기본 표시, 2군은 전문가 모드 '전체 신살'에서만 (T2.3) */
  group: z.literal(SINSAL_GROUPS),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  nature: z.enum(SINSAL_NATURES),
  /** 기본 기준 (Q6: 일간·일지 기본) */
  basis: z.enum(SINSAL_BASIS_POSITIONS),
  /** 전문가 모드에서 함께 보여 줄 기준 (Q6: 연간·연지 병기) */
  alternateBasis: z.enum(SINSAL_BASIS_POSITIONS).optional(),
  /** 산출표 테이블 ID (예: sinsal-cheoneul-gwiin, branch-wonjin) */
  table: kebabIdSchema,
  /** 산출표 근거 자료가 한 곳뿐이다. 화면에 그 사실을 함께 적는다 (T2.3) */
  singleSource: z.literal(true).optional(),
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

/**
 * 천간·지지 한 쌍 (sinsal-yangin·sinsal-munchang·sinsal-geumyeo: 천간 → 지지 /
 * sinsal-goegang·sinsal-baekho·sinsal-eumchak-yangcha·sinsal-sibak-daepae: 해당 간지)
 */
export const stemBranchRowSchema = defineRowSchema({
  stem: z.enum(STEMS),
  branch: branchSchema,
});

/** 12신살 (sinsal-twelve-spirits): 기준 지지가 속한 삼합 국의 오행별 열두 자리 (겁살부터 화개까지 차례로 한 칸씩) */
export const twelveSpiritsRowSchema = defineRowSchema({
  element: z.enum(FIVE_ELEMENTS),
  geopsal: branchSchema,
  jaesal: branchSchema,
  cheonsal: branchSchema,
  jisal: branchSchema,
  /** 년살: 도화(함지)와 같은 자리 */
  nyeonsal: branchSchema,
  wolsal: branchSchema,
  mangsin: branchSchema,
  jangseong: branchSchema,
  banan: branchSchema,
  yeokma: branchSchema,
  yukhae: branchSchema,
  hwagae: branchSchema,
});

/** 고진·과숙 (sinsal-gojin-gwasuk): 기준 지지가 속한 방합의 오행별 두 지지 */
export const gojinGwasukRowSchema = defineRowSchema({
  element: z.enum(FIVE_ELEMENTS),
  gojin: branchSchema,
  gwasuk: branchSchema,
});

/** 천덕귀인 (sinsal-cheondeok): 월지별 천간, 子卯午酉월은 지지 (둘 중 하나만) */
export const cheondeokRowSchema = defineRowSchema({
  monthBranch: branchSchema,
  stem: z.enum(STEMS).optional(),
  branch: branchSchema.optional(),
});

/** 월덕귀인 (sinsal-woldeok): 월지가 속한 삼합 국의 오행별 천간 */
export const woldeokRowSchema = defineRowSchema({
  element: z.enum(FIVE_ELEMENTS),
  stem: z.enum(STEMS),
});

export type SinsalRow = z.output<typeof sinsalRowSchema>;
export type CheoneulGwiinRow = z.output<typeof cheoneulGwiinRowSchema>;
export type ThreeCombinationSinsalRow = z.output<typeof threeCombinationSinsalRowSchema>;
export type StemBranchRow = z.output<typeof stemBranchRowSchema>;
export type TwelveSpiritsRow = z.output<typeof twelveSpiritsRowSchema>;
export type GojinGwasukRow = z.output<typeof gojinGwasukRowSchema>;
export type CheondeokRow = z.output<typeof cheondeokRowSchema>;
export type WoldeokRow = z.output<typeof woldeokRowSchema>;
