import { z } from 'zod';

import { kebabIdSchema, provenanceShape } from './common';

/** 조건 비교 연산자 */
export const CONDITION_OPERATORS = ['eq', 'neq', 'in', 'gte', 'lte'] as const;
export type ConditionOperator = (typeof CONDITION_OPERATORS)[number];

export type ConditionValue = string | number | boolean | string[];

/**
 * 규칙 카드의 조건. all·any·not으로 묶고, 말단은 엔진 결과의 사실(fact)과 값을 비교한다.
 * fact 이름(예: chart.dayMaster.element)의 유효성은 엔진 결과 구조가 정해지는 Phase 2에서 검사한다.
 */
export type Condition =
  | { all: Condition[] }
  | { any: Condition[] }
  | { not: Condition }
  | { fact: string; op: ConditionOperator; value: ConditionValue };

const conditionValueSchema = z.union([z.string(), z.number(), z.boolean(), z.array(z.string())]);

export const conditionSchema: z.ZodType<Condition> = z.lazy(() =>
  z.union([
    z.strictObject({ all: z.array(conditionSchema).min(1) }),
    z.strictObject({ any: z.array(conditionSchema).min(1) }),
    z.strictObject({ not: conditionSchema }),
    z.strictObject({
      fact: z.string().min(1),
      op: z.enum(CONDITION_OPERATORS),
      value: conditionValueSchema,
    }),
  ]),
);

/** 판단 신뢰도 */
export const CONFIDENCE_LEVELS = ['high', 'medium', 'low'] as const;

/** 모든 학파에 공통으로 적용되는 규칙의 school 값 */
export const COMMON_SCHOOL = 'common';

/** 규칙 카드: 조건 → 결과(해석 문장). 학파와 출처를 가진다 */
export const ruleCardSchema = z.strictObject({
  id: kebabIdSchema,
  title: z.string().min(1),
  school: kebabIdSchema,
  confidence: z.enum(CONFIDENCE_LEVELS),
  when: conditionSchema,
  then: z.strictObject({
    statement: z.string().min(1),
    easy: z.string().min(1).optional(),
    /** 같은 주제에서 다른 카드 뒤에 이어질 때의 쉬운 문장: 뜻은 easy와 같고 앞을 받는 말로 시작한다. 없으면 easy를 쓴다 (T20.3) */
    easyNext: z.string().min(1).optional(),
    /** 전문가 모드의 풀이: 쉬운 문장과 뜻은 같고 역학 낱말을 살려 쓴다. 없으면 easy를 쓴다 (T20.1) */
    detail: z.string().min(1).optional(),
    /** 약점·조심할 점을 말하는 카드 (FR-INT-06). true면 remedy가 있어야 한다 (검증기가 검사) */
    caution: z.boolean().optional(),
    /** 보완 방향: 사용자에게 보이는 쉬운 문장. 쉬운 문장 뒤에 붙여 보여 준다 */
    remedy: z.string().min(1).optional(),
    /** 전문가 모드의 보완 문장. 없으면 remedy를 쓴다 (T20.1) */
    remedyDetail: z.string().min(1).optional(),
    tags: z.array(kebabIdSchema).default([]),
  }),
  ...provenanceShape,
});

/** 규칙 카드 문서 */
export const ruleCardDocumentSchema = z.strictObject({
  kind: z.literal('ruleCards'),
  id: kebabIdSchema,
  title: z.string().min(1),
  cards: z.array(ruleCardSchema).min(1),
});

export type RuleCard = z.output<typeof ruleCardSchema>;
export type RuleCardDocument = z.output<typeof ruleCardDocumentSchema>;
