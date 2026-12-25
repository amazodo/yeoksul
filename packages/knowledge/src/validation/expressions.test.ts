import { describe, expect, it } from 'vitest';

import { validateKnowledge } from './validate';

const KNOWN_SOURCE_IDS = new Set(['SJ-P18', 'SJ-P04']);

/** 규칙 하나짜리 표현 정책 (예문·패턴을 바꿔 끼운다) */
function policy(options: { pattern?: string; blocked?: string; allowed?: string } = {}): string {
  const {
    pattern = '단명',
    blocked = '단명할 사주예요.',
    allowed = '몸을 돌보면 좋아요.',
  } = options;
  return `
kind: expressionPolicy
id: sample-policy
title: 예시 정책
references: [SJ-P04]
rules:
  - id: life-death
    category: life
    severity: error
    scope: all
    patterns: ['${pattern}']
    reason: 수명을 단정하지 않는다
    basis: PRD 7.3 생명·사고 단정
    examples:
      blocked: ['${blocked}']
      allowed: ['${allowed}']
  - id: tone-prediction
    category: tone
    severity: warning
    scope: user
    patterns: ['\\s거예요']
    reason: 앞일을 확정하지 않는다
    basis: PRD 7.2 어조
    examples:
      blocked: ['돈이 들어올 거예요.']
      allowed: ['돈이 들어오기 쉬워요.']
`;
}

/** 카드 하나짜리 규칙 카드 문서 (then 칸을 바꿔 끼운다) */
function cards(then: string): string {
  return `
kind: ruleCards
id: sample-rules
title: 예시 규칙
cards:
  - id: strong-wood
    title: 목이 강한 경우
    school: common
    confidence: medium
    when: { fact: chart.dayMaster.element, op: eq, value: wood }
    then:
${then}
      tags: [personality]
    sources: [SJ-P18]
`;
}

const PLAIN_THEN = `      statement: 목 기운이 강한 경향이 있다
      easy: 목 기운이 강한 편이에요.`;

/** 파일을 검증하고 코드·경로만 남긴다 */
function run(files: Record<string, string>, requireExpressionPolicy = false) {
  const sourceFiles = Object.entries(files).map(([path, text]) => ({ path, text }));
  const { issues } = validateKnowledge(sourceFiles, {
    knownSourceIds: KNOWN_SOURCE_IDS,
    requireExpressionPolicy,
  });
  return issues.map((issue) => `${issue.file} ${issue.path} ${issue.code}`);
}

describe('checkExpressions — 사전', () => {
  it('예문이 맞게 걸리고 카드가 통과하면 오류가 없다', () => {
    expect(run({ 'p.yaml': policy(), 'r.yaml': cards(PLAIN_THEN) }, true)).toEqual([]);
  });

  it('걸러야 할 예문이 안 걸리거나 통과할 예문이 걸리면 EXPRESSION_EXAMPLE', () => {
    expect(run({ 'p.yaml': policy({ blocked: '수명이 짧아요.' }) })).toEqual([
      'p.yaml rules[0].examples.blocked[0] EXPRESSION_EXAMPLE',
    ]);
    // 통과할 예문은 다른 규칙(tone-prediction)에도 걸리면 안 된다
    expect(run({ 'p.yaml': policy({ allowed: '건강해질 거예요.' }) })).toEqual([
      'p.yaml rules[0].examples.allowed[0] EXPRESSION_EXAMPLE',
    ]);
  });

  it('컴파일되지 않는 정규식은 스키마 오류', () => {
    expect(run({ 'p.yaml': policy({ pattern: '단명(' }) })).toEqual([
      'p.yaml rules[0].patterns[0] SCHEMA_ERROR',
    ]);
  });

  it('사전이 꼭 있어야 할 때(CLI) 없으면 MISSING_EXPRESSION_POLICY, 아니면 검사를 건너뛴다', () => {
    expect(run({ 'r.yaml': cards(PLAIN_THEN) }, true)).toEqual([
      'data/policy  MISSING_EXPRESSION_POLICY',
    ]);
    expect(run({ 'r.yaml': cards(PLAIN_THEN) })).toEqual([]);
  });
});

describe('checkExpressions — 규칙 카드 문장', () => {
  it('원문 요약의 금지 표현은 EXPRESSION_ERROR, 쉬운 문장의 어조 경고는 EXPRESSION_WARNING', () => {
    const then = `      statement: 목이 지나치면 단명한다
      easy: 목 기운이 강해질 거예요.`;
    expect(run({ 'p.yaml': policy(), 'r.yaml': cards(then) })).toEqual([
      'r.yaml cards[0].then.easy EXPRESSION_WARNING',
      'r.yaml cards[0].then.statement EXPRESSION_ERROR',
    ]);
  });

  it('어조 규칙은 원문 요약(전문가용)에는 적용하지 않는다', () => {
    const then = `      statement: 목 기운이 강해질 거예요
      easy: 목 기운이 강한 편이에요.`;
    expect(run({ 'p.yaml': policy(), 'r.yaml': cards(then) })).toEqual([]);
  });

  it('약점 카드(caution)에 보완 문장이 없으면 MISSING_REMEDY, 보완 문장도 검사한다', () => {
    const missing = `${PLAIN_THEN}
      caution: true`;
    expect(run({ 'p.yaml': policy(), 'r.yaml': cards(missing) })).toEqual([
      'r.yaml cards[0].then.remedy MISSING_REMEDY',
    ]);
    const badRemedy = `${missing}
      remedy: 재성을 만나면 나아질 거예요.`;
    expect(run({ 'p.yaml': policy(), 'r.yaml': cards(badRemedy) })).toEqual([
      'r.yaml cards[0].then.remedy EXPRESSION_WARNING',
    ]);
  });
});
