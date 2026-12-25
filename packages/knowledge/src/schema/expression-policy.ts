import { z } from 'zod';

import { kebabIdSchema, provenanceShape } from './common';

/**
 * 표현 규칙 분류: PRD 7.3 금지 표현 여섯 + 7.2 어조.
 * life 생명·사고 단정, relationship 관계 단정, medical 의료 판단, finance 재무 권유,
 * fear 공포 조장, exaggeration 과장 광고, tone 어조
 */
export const EXPRESSION_CATEGORIES = [
  'life',
  'relationship',
  'medical',
  'finance',
  'fear',
  'exaggeration',
  'tone',
] as const;
export type ExpressionCategory = (typeof EXPRESSION_CATEGORIES)[number];

/** 심각도: error는 표시하지 않는다(AI 출력은 규칙 원문으로 바꾼다), warning은 표시하되 기록하고 고친다 */
export const EXPRESSION_SEVERITIES = ['error', 'warning'] as const;
export type ExpressionSeverity = (typeof EXPRESSION_SEVERITIES)[number];

/** 검사 범위: all은 모든 문장(원문 요약 포함), user는 사용자에게 바로 보이는 쉬운 문장·보완 문장·AI 출력 */
export const EXPRESSION_SCOPES = ['all', 'user'] as const;
export type ExpressionScope = (typeof EXPRESSION_SCOPES)[number];

/** 정규식 플래그: 유니코드 (한글·한자 범위를 바르게 다루려고) */
export const EXPRESSION_REGEX_FLAGS = 'u';

/** 문자열이 정규식으로 컴파일되는지 */
function isValidPattern(pattern: string): boolean {
  try {
    new RegExp(pattern, EXPRESSION_REGEX_FLAGS);
    return true;
  } catch {
    return false;
  }
}

const patternSchema = z
  .string()
  .min(1)
  .refine(isValidPattern, { error: '정규식으로 컴파일되지 않습니다' });

/** 표현 규칙 하나: 패턴 중 하나라도 맞으면 걸린다. 예문은 검증기가 실제로 돌려 본다 */
export const expressionRuleSchema = z.strictObject({
  id: kebabIdSchema,
  category: z.enum(EXPRESSION_CATEGORIES),
  severity: z.enum(EXPRESSION_SEVERITIES),
  scope: z.enum(EXPRESSION_SCOPES),
  patterns: z.array(patternSchema).min(1),
  /** 막는 이유 */
  reason: z.string().min(1),
  /** 규칙의 근거가 된 정책 문서 위치 (예: 'PRD 7.3 생명·사고 단정') */
  basis: z.string().min(1),
  /** 고쳐 쓰는 방향 */
  rewrite: z.string().min(1).optional(),
  examples: z.strictObject({
    /** 이 규칙에 걸려야 할 문장 */
    blocked: z.array(z.string().min(1)).min(1),
    /** 사전 전체를 통과해야 할 문장 */
    allowed: z.array(z.string().min(1)).min(1),
  }),
});

/** 표현 정책 문서 (data/policy/) */
export const expressionPolicyDocumentSchema = z.strictObject({
  kind: z.literal('expressionPolicy'),
  id: kebabIdSchema,
  title: z.string().min(1),
  rules: z.array(expressionRuleSchema).min(1),
  ...provenanceShape,
});

export type ExpressionRule = z.output<typeof expressionRuleSchema>;
export type ExpressionPolicyDocument = z.output<typeof expressionPolicyDocumentSchema>;
