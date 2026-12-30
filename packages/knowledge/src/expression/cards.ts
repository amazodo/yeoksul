import type { RuleCard } from '../schema/rule-card';
import {
  checkExpression,
  type CompiledExpressionRule,
  type ExpressionAudience,
  type ExpressionFinding,
} from './check';

/** 규칙 카드에서 검사할 문장 칸 */
export type CardTextField =
  | 'then.statement'
  | 'then.easy'
  | 'then.easyNext'
  | 'then.detail'
  | 'then.remedy'
  | 'then.remedyDetail';

/** 카드 문장 하나와 읽는 사람 */
export interface CardText {
  readonly field: CardTextField;
  readonly audience: ExpressionAudience;
  readonly text: string;
}

/** 카드 문장 칸 하나의 검사 결과 */
export interface CardTextFindings extends CardText {
  readonly findings: readonly ExpressionFinding[];
}

/** 카드의 문장 칸을 모은다: 원문 요약은 전문가용, 쉬운 문장·보완 문장과 그 자세한 문장은 사용자용 */
export function ruleCardTexts(card: RuleCard): CardText[] {
  const { statement, easy, easyNext, detail, remedy, remedyDetail } = card.then;
  const texts: CardText[] = [{ field: 'then.statement', audience: 'expert', text: statement }];
  const add = (field: CardTextField, text: string | undefined): void => {
    if (text !== undefined) texts.push({ field, audience: 'user', text });
  };
  add('then.easy', easy);
  add('then.easyNext', easyNext);
  add('then.detail', detail);
  add('then.remedy', remedy);
  add('then.remedyDetail', remedyDetail);
  return texts;
}

/** 카드 하나의 문장 칸을 모두 검사해, 걸린 칸만 돌려준다 */
export function checkRuleCardExpressions(
  card: RuleCard,
  rules: readonly CompiledExpressionRule[],
): CardTextFindings[] {
  return ruleCardTexts(card).flatMap((text) => {
    const findings = checkExpression(text.text, text.audience, rules);
    return findings.length === 0 ? [] : [{ ...text, findings }];
  });
}

/** 약점을 말하는 카드(caution)에 보완 문장이 빠졌는지 (FR-INT-06) */
export function isMissingRemedy(card: RuleCard): boolean {
  return card.then.caution === true && card.then.remedy === undefined;
}
