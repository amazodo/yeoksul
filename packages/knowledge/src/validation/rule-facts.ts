import type { Condition, ConditionOperator, ConditionValue } from '../schema/rule-card';
import { GUNGHAP_DOCUMENT_ID, GUNGHAP_FACTS } from '../schema/gunghap-facts';
import { RULE_FACTS, type RuleFactSpec } from '../schema/rule-facts';
import { joinPath, type ValidationIssue } from './issues';
import type { ParsedDocument } from './parse';

/** 사실 비교 조건 하나 */
type FactCondition = Extract<Condition, { fact: string }>;

/** 문서가 쓸 수 있는 사실 등록부와 그 이름 (오류 안내에 쓴다) */
interface FactRegistry {
  readonly name: string;
  readonly specs: Readonly<Record<string, RuleFactSpec>>;
}

/** 궁합 문서는 두 사람 사실만, 나머지는 원국·운 사실만 쓴다 (T10.3) */
function registryOf(documentId: string): FactRegistry {
  return documentId === GUNGHAP_DOCUMENT_ID
    ? { name: 'schema/gunghap-facts.ts의 GUNGHAP_FACTS', specs: GUNGHAP_FACTS }
    : { name: 'schema/rule-facts.ts의 RULE_FACTS', specs: RULE_FACTS };
}

/** 값 종류마다 쓸 수 있는 연산자 */
const OPERATORS_BY_KIND: Readonly<Record<RuleFactSpec['kind'], readonly ConditionOperator[]>> = {
  boolean: ['eq', 'neq'],
  integer: ['eq', 'neq', 'gte', 'lte'],
  enum: ['eq', 'neq', 'in'],
};

/** 정수 사실의 값이 범위 안의 정수인지 */
function integerValueOk(spec: { min: number; max: number }, value: ConditionValue): boolean {
  return (
    typeof value === 'number' && Number.isInteger(value) && value >= spec.min && value <= spec.max
  );
}

/** 낱말 사실의 값: 'in'이면 목록, 아니면 낱말 하나가 정해진 값 안에 있어야 한다 */
function enumValueOk(values: readonly string[], op: ConditionOperator, value: ConditionValue) {
  if (op === 'in')
    return Array.isArray(value) && value.length > 0 && value.every((item) => values.includes(item));
  return typeof value === 'string' && values.includes(value);
}

/** 조건의 연산자·값이 사실의 값 종류와 맞는지 */
function valueMatchesSpec(spec: RuleFactSpec, condition: FactCondition): boolean {
  if (!OPERATORS_BY_KIND[spec.kind].includes(condition.op)) return false;
  switch (spec.kind) {
    case 'boolean':
      return typeof condition.value === 'boolean';
    case 'integer':
      return integerValueOk(spec, condition.value);
    case 'enum':
      return enumValueOk(spec.values, condition.op, condition.value);
  }
}

/** 검사하는 카드의 파일과 쓸 수 있는 사실 */
interface FactContext {
  readonly file: string;
  readonly registry: FactRegistry;
}

/** 사실 비교 조건 하나를 검사한다 */
function factIssues(
  { file, registry }: FactContext,
  path: string,
  condition: FactCondition,
): ValidationIssue[] {
  const spec = Object.hasOwn(registry.specs, condition.fact)
    ? registry.specs[condition.fact]
    : undefined;
  if (spec === undefined) {
    const message = `등록되지 않은 사실입니다: '${condition.fact}' (${registry.name})`;
    return [{ file, path: joinPath(path, 'fact'), code: 'UNKNOWN_RULE_FACT', message }];
  }
  if (valueMatchesSpec(spec, condition)) return [];
  const message = `'${condition.fact}'(${spec.kind})에 맞지 않는 조건입니다: ${condition.op} ${JSON.stringify(condition.value)}`;
  return [{ file, path, code: 'RULE_FACT_VALUE', message }];
}

/** 조건 나무를 따라 내려가며 사실 비교 조건을 검사한다 */
function conditionIssues(
  context: FactContext,
  path: string,
  condition: Condition,
): ValidationIssue[] {
  if ('all' in condition) {
    return condition.all.flatMap((child, index) =>
      conditionIssues(context, joinPath(path, `all[${String(index)}]`), child),
    );
  }
  if ('any' in condition) {
    return condition.any.flatMap((child, index) =>
      conditionIssues(context, joinPath(path, `any[${String(index)}]`), child),
    );
  }
  if ('not' in condition) return conditionIssues(context, joinPath(path, 'not'), condition.not);
  return factIssues(context, path, condition);
}

/** 규칙 카드 조건의 사실 이름과 값 종류를 검사한다 (T2.8, T0.2에서 미룬 검사) */
export function checkRuleFacts(parsed: ParsedDocument): ValidationIssue[] {
  const { file, document } = parsed;
  if (document.kind !== 'ruleCards') return [];
  const context = { file, registry: registryOf(document.id) };
  return document.cards.flatMap((card, index) =>
    conditionIssues(context, `cards[${String(index)}].when`, card.when),
  );
}
