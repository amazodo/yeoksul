import { z } from 'zod';

import { kebabIdSchema, provenanceShape } from './common';

/** 용어집 항목: 쉬운 모드용 설명과 전문가 모드용 설명을 함께 둔다 */
export const glossaryEntrySchema = z.strictObject({
  id: kebabIdSchema,
  term: z.string().min(1),
  hanja: z.string().min(1).optional(),
  easy: z.string().min(1),
  expert: z.string().min(1),
  related: z.array(kebabIdSchema).default([]),
  ...provenanceShape,
});

/** 용어집 문서 */
export const glossaryDocumentSchema = z.strictObject({
  kind: z.literal('glossary'),
  id: kebabIdSchema,
  title: z.string().min(1),
  entries: z.array(glossaryEntrySchema).min(1),
});

export type GlossaryEntry = z.output<typeof glossaryEntrySchema>;
export type GlossaryDocument = z.output<typeof glossaryDocumentSchema>;
