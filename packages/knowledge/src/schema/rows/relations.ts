import { z } from 'zod';

import {
  BRANCHES,
  CARDINAL_DIRECTIONS,
  FIVE_ELEMENTS,
  PUNISHMENT_GROUPS,
  STEMS,
} from '../constants';
import { defineRowSchema } from '../table';

const stemSchema = z.enum(STEMS);
const branchSchema = z.enum(BRANCHES);
const elementSchema = z.enum(FIVE_ELEMENTS);

/** 천간 두 개 (순서 없음) */
const stemPairSchema = z.tuple([stemSchema, stemSchema]);

/** 지지 두 개 (순서 없음) */
const branchPairSchema = z.tuple([branchSchema, branchSchema]);

/** 지지 세 개 */
const branchTrioSchema = z.tuple([branchSchema, branchSchema, branchSchema]);

/** 천간합 (stem-combinations): 합하는 두 천간과 합화 오행 */
export const stemCombinationRowSchema = defineRowSchema({
  pair: stemPairSchema,
  element: elementSchema,
});

/** 천간 사이의 쌍 관계 (stem-clashes) */
export const stemPairRowSchema = defineRowSchema({
  pair: stemPairSchema,
});

/** 지지 육합 (branch-six-combinations): 합하는 두 지지와 합화 오행 */
export const branchCombinationRowSchema = defineRowSchema({
  pair: branchPairSchema,
  element: elementSchema,
});

/** 지지 사이의 쌍 관계 (branch-clashes·branch-destructions·branch-harms·branch-wonjin) */
export const branchPairRowSchema = defineRowSchema({
  pair: branchPairSchema,
});

/** 삼합 (branch-three-combinations): 생지·왕지·묘지 순서의 세 지지와 오행 */
export const branchThreeCombinationRowSchema = defineRowSchema({
  branches: branchTrioSchema,
  element: elementSchema,
});

/** 방합 (branch-directional-combinations): 계절 순서의 세 지지, 오행, 방위 */
export const branchDirectionalCombinationRowSchema = defineRowSchema({
  branches: branchTrioSchema,
  element: elementSchema,
  direction: z.enum(CARDINAL_DIRECTIONS),
});

/** 형 (branch-punishments): from이 to를 형한다. 자형은 from과 to가 같다 */
export const branchPunishmentRowSchema = defineRowSchema({
  from: branchSchema,
  to: branchSchema,
  group: z.enum(PUNISHMENT_GROUPS),
});

export type StemCombinationRow = z.output<typeof stemCombinationRowSchema>;
export type StemPairRow = z.output<typeof stemPairRowSchema>;
export type BranchCombinationRow = z.output<typeof branchCombinationRowSchema>;
export type BranchPairRow = z.output<typeof branchPairRowSchema>;
export type BranchThreeCombinationRow = z.output<typeof branchThreeCombinationRowSchema>;
export type BranchDirectionalCombinationRow = z.output<
  typeof branchDirectionalCombinationRowSchema
>;
export type BranchPunishmentRow = z.output<typeof branchPunishmentRowSchema>;
