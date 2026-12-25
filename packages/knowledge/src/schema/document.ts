import { z } from 'zod';

import { expressionPolicyDocumentSchema, type ExpressionPolicyDocument } from './expression-policy';
import { glossaryDocumentSchema, type GlossaryDocument } from './glossary';
import { ruleCardDocumentSchema, type RuleCardDocument } from './rule-card';
import { schoolProfileDocumentSchema, type SchoolProfileDocument } from './school-profile';
import { tableDocumentSchema, type TableDocument } from './table';

/** 지식 데이터 YAML 한 파일 = 문서 하나. kind로 종류를 구분한다 */
export const knowledgeDocumentSchema = z.discriminatedUnion('kind', [
  glossaryDocumentSchema,
  tableDocumentSchema,
  ruleCardDocumentSchema,
  schoolProfileDocumentSchema,
  expressionPolicyDocumentSchema,
]);

export type KnowledgeDocument = z.output<typeof knowledgeDocumentSchema>;

/** 검증을 통과한 전체 지식 데이터 묶음 (생성 파일의 형태) */
export interface KnowledgeBundle {
  glossaries: GlossaryDocument[];
  tables: TableDocument[];
  ruleCards: RuleCardDocument[];
  schoolProfiles: SchoolProfileDocument[];
  expressionPolicies: ExpressionPolicyDocument[];
}

/** 용어집·규칙 카드·표현 정책을 뺀 묶음: 계산에 쓰는 표·학파 프로파일 (generated/knowledge.ts의 형태) */
export type KnowledgeCore = Omit<
  KnowledgeBundle,
  'glossaries' | 'ruleCards' | 'expressionPolicies'
>;
