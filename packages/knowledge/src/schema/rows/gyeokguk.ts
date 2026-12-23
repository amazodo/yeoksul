import { z } from 'zod';

import { REGULAR_GYEOKGUK } from '../chart-judgments';
import { kebabIdSchema } from '../common';
import {
  FIVE_ELEMENTS,
  GYEOKGUK_OUTCOME_KINDS,
  GYEOKGUK_SELECTION_STEPS,
  TEN_GOD_GROUPS,
  TEN_GODS,
} from '../constants';
import { GYEOKGUK_BASES } from '../school-profile';
import { defineRowSchema } from '../table';

/**
 * 격국 취격 단계 (gyeokguk-selection, T3.6). 기준(투간·사령)이 같은 행을 위에서부터 보고,
 * 처음으로 격을 낸 단계를 쓴다. 단계마다 무엇을 보는지는 엔진(chart/gyeokguk.ts)이 단계 이름으로 정한다.
 */
export const gyeokgukSelectionRowSchema = defineRowSchema({
  basis: z.enum(GYEOKGUK_BASES),
  step: z.enum(GYEOKGUK_SELECTION_STEPS),
  /** 단계 설명 (전문가 모드 이유 문장 바탕) */
  description: z.string().min(1),
});

/** 일간보다 다른 묶음이 더 무거운지 (강약 기여 점수 비교) */
const lighterSchema = z.strictObject({
  group: z.enum(TEN_GOD_GROUPS),
  than: z.enum(TEN_GOD_GROUPS),
});

/**
 * 격의 성패 (gyeokguk-outcomes, T3.6): 『子平真诠』 「论用神成败救应」에서 투간과 강약만으로 따질 수 있는 조건.
 * 적은 조건은 모두 맞아야 한다. 투간은 연·월·시 천간(일간 제외)에 드러난 것이다.
 */
export const gyeokgukOutcomeRowSchema = defineRowSchema({
  id: kebabIdSchema,
  gyeokguk: z.array(z.enum(REGULAR_GYEOKGUK)).min(1),
  kind: z.enum(GYEOKGUK_OUTCOME_KINDS),
  /** kind가 rescue이면 구하는 패격 행 id */
  rescues: kebabIdSchema.optional(),
  /** 묶음마다 그 안의 십신 하나 이상이 투간해야 한다 */
  revealedAll: z
    .array(z.array(z.enum(TEN_GODS)).min(1))
    .min(1)
    .optional(),
  /** 하나도 투간하지 않아야 하는 십신 */
  revealedNone: z.array(z.enum(TEN_GODS)).min(1).optional(),
  /** 일간 강약 (balanced는 어느 쪽도 아니다) */
  strength: z.enum(['strong', 'weak']).optional(),
  /** group의 강약 기여 점수가 than보다 작아야 한다 */
  lighter: lighterSchema.optional(),
  /** 일간 오행이 이 가운데 하나가 아니어야 한다 */
  dayElementNot: z.array(z.enum(FIVE_ELEMENTS)).min(1).optional(),
  /** 원문 구절 */
  quote: z.string().min(1),
  /** 한 줄 설명 */
  description: z.string().min(1),
});

export type GyeokgukSelectionRow = z.output<typeof gyeokgukSelectionRowSchema>;
export type GyeokgukOutcomeRow = z.output<typeof gyeokgukOutcomeRowSchema>;
