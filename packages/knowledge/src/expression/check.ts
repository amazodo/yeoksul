import {
  EXPRESSION_REGEX_FLAGS,
  type ExpressionCategory,
  type ExpressionRule,
  type ExpressionScope,
  type ExpressionSeverity,
} from '../schema/expression-policy';

/**
 * 문장을 읽는 사람.
 * user: 쉬운 문장·보완 문장·AI 출력처럼 사용자에게 바로 보이는 문장 (모든 규칙을 적용)
 * expert: 규칙 카드 원문 요약(전문가 모드) — 고전 내용을 '~다'로 옮긴 문장이라 어조 규칙(scope user)은 빼고 본다
 */
export type ExpressionAudience = 'user' | 'expert';

/** 정규식으로 바꿔 둔 표현 규칙 */
export interface CompiledExpressionRule {
  readonly id: string;
  readonly category: ExpressionCategory;
  readonly severity: ExpressionSeverity;
  readonly scope: ExpressionScope;
  readonly reason: string;
  readonly regexes: readonly RegExp[];
}

/** 문장 하나에서 걸린 규칙 하나 (규칙마다 처음 걸린 곳만) */
export interface ExpressionFinding {
  readonly ruleId: string;
  readonly category: ExpressionCategory;
  readonly severity: ExpressionSeverity;
  /** 걸린 부분 (정규화한 문장 기준) */
  readonly match: string;
  readonly reason: string;
}

/** 분류 이름 (오류 메시지·기록용) */
export const EXPRESSION_CATEGORY_LABELS: Readonly<Record<ExpressionCategory, string>> = {
  life: '생명·사고 단정',
  relationship: '관계 단정',
  medical: '의료 판단',
  finance: '재무 권유',
  fear: '공포 조장',
  exaggeration: '과장 광고',
  tone: '어조',
};

/** 사전 규칙을 정규식으로 바꾼다 (패턴 형식은 스키마가 미리 검사한다) */
export function compileExpressionRules(rules: readonly ExpressionRule[]): CompiledExpressionRule[] {
  return rules.map((rule) => ({
    id: rule.id,
    category: rule.category,
    severity: rule.severity,
    scope: rule.scope,
    reason: rule.reason,
    regexes: rule.patterns.map((pattern) => new RegExp(pattern, EXPRESSION_REGEX_FLAGS)),
  }));
}

/** 전각 숫자·기호('１００％')나 겹친 공백으로 패턴을 피하지 못하게 정규화한다 */
export function normalizeExpression(text: string): string {
  return text.normalize('NFKC').replace(/\s+/gu, ' ').trim();
}

/** 이 규칙을 이 독자의 문장에 적용하는지 */
function appliesTo(rule: CompiledExpressionRule, audience: ExpressionAudience): boolean {
  return rule.scope === 'all' || audience === 'user';
}

/** 규칙 하나를 문장에 대 본다: 처음 맞은 패턴의 맞은 부분, 없으면 undefined */
function firstMatch(rule: CompiledExpressionRule, text: string): string | undefined {
  for (const regex of rule.regexes) {
    const found = regex.exec(text);
    if (found !== null) return found[0];
  }
  return undefined;
}

/**
 * 문장 하나를 표현 사전으로 검사한다 (순수 함수).
 * 결과가 비면 통과, severity error가 하나라도 있으면 표시하지 않는다 (hasExpressionError)
 */
export function checkExpression(
  text: string,
  audience: ExpressionAudience,
  rules: readonly CompiledExpressionRule[],
): ExpressionFinding[] {
  const normalized = normalizeExpression(text);
  return rules.flatMap((rule) => {
    if (!appliesTo(rule, audience)) return [];
    const match = firstMatch(rule, normalized);
    if (match === undefined) return [];
    const { id: ruleId, category, severity, reason } = rule;
    return [{ ruleId, category, severity, match, reason }];
  });
}

/** 표시를 막는 결과(error)가 있는지 */
export function hasExpressionError(findings: readonly ExpressionFinding[]): boolean {
  return findings.some((finding) => finding.severity === 'error');
}

/** 결과 한 건을 사람이 읽는 한 줄로 ('[의료 판단] '간암' — 이유') */
export function describeFinding(finding: ExpressionFinding): string {
  const label = EXPRESSION_CATEGORY_LABELS[finding.category];
  return `[${label}] '${finding.match}' (${finding.ruleId}) — ${finding.reason}`;
}
