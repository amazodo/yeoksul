import { checkRuleCardExpressions, isMissingRemedy } from '../expression/cards';
import {
  checkExpression,
  compileExpressionRules,
  describeFinding,
  type CompiledExpressionRule,
} from '../expression/check';
import type { ExpressionRule } from '../schema/expression-policy';
import type { RuleCard } from '../schema/rule-card';
import { joinPath, type ValidationIssue } from './issues';
import type { ParsedDocument } from './parse';

/** 사전 예문 하나를 검사한다: 걸러야 할 문장은 그 규칙에 걸리고, 통과할 문장은 사전 전체를 통과해야 한다 */
function exampleIssues(
  file: string,
  path: string,
  rule: ExpressionRule,
  allRules: readonly CompiledExpressionRule[],
): ValidationIssue[] {
  const own = compileExpressionRules([rule]);
  const blocked = rule.examples.blocked.flatMap((text, index) => {
    if (checkExpression(text, 'user', own).length > 0) return [];
    const message = `걸러야 할 예문이 규칙에 걸리지 않습니다: '${text}'`;
    return [{ file, path: `${path}.examples.blocked[${String(index)}]`, message }];
  });
  const allowed = rule.examples.allowed.flatMap((text, index) => {
    const findings = checkExpression(text, 'user', allRules);
    if (findings.length === 0) return [];
    const message = `통과할 예문이 걸립니다: '${text}' ${findings.map(describeFinding).join(' · ')}`;
    return [{ file, path: `${path}.examples.allowed[${String(index)}]`, message }];
  });
  return [...blocked, ...allowed].map((issue) => ({ ...issue, code: 'EXPRESSION_EXAMPLE' }));
}

/** 카드 하나의 문장 칸과 보완 칸을 검사한다 */
function cardIssues(
  file: string,
  path: string,
  card: RuleCard,
  rules: readonly CompiledExpressionRule[],
): ValidationIssue[] {
  const issues: ValidationIssue[] = checkRuleCardExpressions(card, rules).flatMap((text) =>
    text.findings.map((finding) => ({
      file,
      path: joinPath(path, text.field),
      code: finding.severity === 'error' ? 'EXPRESSION_ERROR' : 'EXPRESSION_WARNING',
      message: describeFinding(finding),
    })),
  );
  if (isMissingRemedy(card)) {
    const message = '약점을 말하는 카드(caution)에 보완 문장(remedy)이 없습니다 (FR-INT-06)';
    issues.push({ file, path: joinPath(path, 'then.remedy'), code: 'MISSING_REMEDY', message });
  }
  return issues;
}

/** 사전 문서들의 규칙을 모은다 */
function collectRules(parsedDocuments: readonly ParsedDocument[]) {
  const policies = parsedDocuments.flatMap((parsed) =>
    parsed.document.kind === 'expressionPolicy' ? [{ ...parsed, policy: parsed.document }] : [],
  );
  const rules = compileExpressionRules(policies.flatMap(({ policy }) => policy.rules));
  return { policies, rules };
}

/**
 * 표현 검사 (T5.2): 사전 예문이 맞게 걸리는지, 모든 규칙 카드 문장이 사전을 통과하는지,
 * 약점 카드에 보완 문장이 있는지. 카드 문장은 경고도 통과로 치지 않는다 (작성자가 고칠 수 있으므로).
 * requirePolicy면 사전 문서가 없을 때 오류 (CLI는 켠다, 일부 문서만 넣는 테스트는 끈다)
 */
export function checkExpressions(
  parsedDocuments: readonly ParsedDocument[],
  requirePolicy: boolean,
): ValidationIssue[] {
  const { policies, rules } = collectRules(parsedDocuments);
  if (policies.length === 0) {
    if (!requirePolicy) return [];
    const message = '표현 정책 문서(kind: expressionPolicy)가 없습니다 (data/policy/)';
    return [{ file: 'data/policy', path: '', code: 'MISSING_EXPRESSION_POLICY', message }];
  }
  const issues = policies.flatMap(({ file, policy }) =>
    policy.rules.flatMap((rule, index) =>
      exampleIssues(file, `rules[${String(index)}]`, rule, rules),
    ),
  );
  for (const { file, document } of parsedDocuments) {
    if (document.kind !== 'ruleCards') continue;
    document.cards.forEach((card, index) => {
      issues.push(...cardIssues(file, `cards[${String(index)}]`, card, rules));
    });
  }
  return issues;
}
