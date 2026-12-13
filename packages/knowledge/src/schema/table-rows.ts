import type { z } from 'zod';

/**
 * 테이블 ID → 행 스키마 등록부.
 * 등록되지 않은 테이블 문서는 검증에서 실패한다(UNREGISTERED_TABLE).
 * T0.4~T0.10에서 테이블을 추가할 때 defineRowSchema()로 만든 스키마를 여기에 등록한다.
 */
export const TABLE_ROW_SCHEMAS: Readonly<Record<string, z.ZodType>> = {};
