import { z } from 'zod';

import { kebabIdSchema, provenanceShape } from './common';
import { TABLE_REF_PATTERN } from './table';

/** 자시 처리: 정자시(23시에 일진 변경) / 야자시·조자시 구분(자정에 일진 변경) */
export const JASI_RULES = ['jeongJasi', 'yaJasi'] as const;

/** 진태양시: 경도 보정(지방평균태양시) / 미적용 — 균시차는 반영하지 않음(PRD FR-CAL-03) */
export const TRUE_SOLAR_TIME_MODES = ['longitude', 'off'] as const;

/** 12운성: 음생양사(양순음역) / 음양동생동사 */
export const TWELVE_STAGE_MODES = ['yinReverse', 'sameBirthDeath'] as const;

/** 용신 판단 방법: 억부 / 조후 / 격국 / 병약 / 통관 */
export const YONGSIN_METHODS = ['eokbu', 'johu', 'gyeokguk', 'byeongyak', 'tonggwan'] as const;

/** 격국 취격 기준: 투간 / 사령 */
export const GYEOKGUK_BASES = ['tugan', 'saryeong'] as const;

/** 신살 산출 기준: 일간·일지(신법) / 연간·연지(고법) */
export const SINSAL_BASES = ['day', 'year'] as const;

const tableRefSchema = z
  .string()
  .regex(TABLE_REF_PATTERN, { error: "테이블 참조는 'table-id@variant' 형식이어야 합니다" });

/** 학파 프로파일: 학파에 따라 갈리는 설정의 묶음 (PRD 6.1) */
export const schoolProfileDocumentSchema = z.strictObject({
  kind: z.literal('schoolProfile'),
  id: kebabIdSchema,
  title: z.string().min(1),
  description: z.string().min(1).optional(),
  settings: z.strictObject({
    jasiRule: z.enum(JASI_RULES),
    trueSolarTime: z.enum(TRUE_SOLAR_TIME_MODES),
    twelveStages: z.enum(TWELVE_STAGE_MODES),
    yongsin: z.strictObject({
      primary: z.enum(YONGSIN_METHODS),
      alsoShow: z.array(z.enum(YONGSIN_METHODS)).default([]),
      expertOnly: z.array(z.enum(YONGSIN_METHODS)).default([]),
    }),
    gyeokgukBasis: z.enum(GYEOKGUK_BASES),
    sinsal: z.strictObject({
      display: z.enum(['reference', 'hidden']),
      basis: z.enum(SINSAL_BASES),
      showAlternateBasis: z.boolean(),
    }),
  }),
  /** 역할 → 테이블 참조 (예: hiddenStems: 'hidden-stems@modern-common') */
  tables: z.record(z.string(), tableRefSchema).default({}),
  ...provenanceShape,
});

export type SchoolProfileDocument = z.output<typeof schoolProfileDocumentSchema>;
