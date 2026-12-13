import { z } from 'zod';

/** 문서·항목 ID 형식: 소문자 kebab-case (예: hidden-stems) */
export const KEBAB_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * 자료 ID 본문: 분야(CM·SJ·IC·NM·OT·DV) - 유형(B·P·C·L·D) + 두 자리 번호.
 * 규칙 출처: resource/README.md 1.2 자료 ID 규칙
 */
export const SOURCE_ID_BODY = '(?:CM|SJ|IC|NM|OT|DV)-[BPCLD]\\d{2}';

/** 자료 ID 전체 일치 패턴 (예: SJ-P18) */
export const SOURCE_ID_PATTERN = new RegExp(`^${SOURCE_ID_BODY}$`);

/** 테이블 변형을 지정하지 않았을 때의 이름 */
export const DEFAULT_VARIANT = 'default';

/** 소문자 kebab-case ID */
export const kebabIdSchema = z
  .string()
  .regex(KEBAB_ID_PATTERN, { error: '소문자 kebab-case ID여야 합니다 (예: hidden-stems)' });

/** 출처 인용 객체: 자료 ID + 위치(쪽·표 번호 등) */
const citationObjectSchema = z.strictObject({
  id: z.string().min(1),
  locator: z.string().min(1).optional(),
  note: z.string().min(1).optional(),
});

/**
 * 출처 인용. 'SJ-P18'처럼 ID만 쓰거나 { id, locator }로 위치까지 쓴다.
 * 자료 ID의 형식·존재 여부는 스키마가 아니라 검증기(provenance)가 검사한다.
 */
export const citationSchema = z.union([
  z
    .string()
    .min(1)
    .transform((id) => ({ id })),
  citationObjectSchema,
]);

export type Citation = z.output<typeof citationSchema>;

/**
 * 문서·항목 단위 출처 필드 (PLAN 3.3).
 * sources: 내용을 실제로 확인한 자료 / references: 관련 있지만 확인하지 못한 자료
 */
export const provenanceShape = {
  sources: z.array(citationSchema).default([]),
  references: z.array(citationSchema).default([]),
  note: z.string().min(1).optional(),
};

/** 테이블 행 단위 출처 필드. 비어 있으면 테이블의 출처를 물려받는다 */
export const rowProvenanceShape = {
  sources: z.array(citationSchema).optional(),
  references: z.array(citationSchema).optional(),
  note: z.string().min(1).optional(),
};
