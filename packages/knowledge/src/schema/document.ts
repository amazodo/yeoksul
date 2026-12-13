import { z } from 'zod';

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
]);

export type KnowledgeDocument = z.output<typeof knowledgeDocumentSchema>;

/** 검증을 통과한 전체 지식 데이터 묶음 (생성 파일의 형태) */
export interface KnowledgeBundle {
  glossaries: GlossaryDocument[];
  tables: TableDocument[];
  ruleCards: RuleCardDocument[];
  schoolProfiles: SchoolProfileDocument[];
}
