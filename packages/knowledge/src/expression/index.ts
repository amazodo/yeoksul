import { EXPRESSION_POLICIES } from '../generated/expression-policy';
import {
  checkExpression,
  compileExpressionRules,
  type ExpressionAudience,
  type ExpressionFinding,
} from './check';

/**
 * 해석 문장 검사기 진입점 '@yeoksul/knowledge/expression' (T5.2).
 * 금지 표현(PRD 7.3)·어조(7.2)·근거(7.1) 검사. 사전은 data/policy/에서 생성한 EXPRESSION_POLICIES를 쓴다.
 * AI 출력(T5.7)과 카드 작성(T5.3~T5.5)에 같은 함수를 쓴다
 */
export * from './cards';
export * from './check';
export * from './evidence';
export * from './hard-words';
export { EXPRESSION_POLICIES };

/** 생성된 사전 전체를 정규식으로 바꿔 둔 규칙 (모듈을 처음 불러올 때 한 번) */
export const EXPRESSION_RULES = compileExpressionRules(
  EXPRESSION_POLICIES.flatMap((policy) => policy.rules),
);

/** 기본 사전으로 문장 하나를 검사한다 (기본: 사용자에게 보이는 문장) */
export function checkSentence(
  text: string,
  audience: ExpressionAudience = 'user',
): ExpressionFinding[] {
  return checkExpression(text, audience, EXPRESSION_RULES);
}
