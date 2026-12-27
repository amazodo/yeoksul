import { z } from 'zod';

import { kebabIdSchema, provenanceShape } from './common';
import {
  BALANCED_YONGSIN_RULES,
  BORDER_OUTPUT_RULES,
  BRANCH_DESTRUCTIONS_VARIANTS,
  DISEASE_HUISIN_RULES,
  EOKBU_YONGSIN_VARIANTS,
  FOLLOW_CHILD_RULES,
  FOLLOW_STRONG_RULES,
  GYEOKGUK_SELECTION_VARIANTS,
  HELD_YONGSIN_RULES,
  HIDDEN_STEMS_VARIANTS,
  HWAGI_RULES,
  JEONWANG_RULES,
  JEONWANG_YONGSIN_RULES,
  STRENGTH_BORDER_RULES,
  STRENGTH_COMBINATION_RULES,
  STRENGTH_ROOT_RULES,
  TWELVE_STAGES_VARIANTS,
  YANGIN_VARIANTS,
  YONGSIN_ROLES_VARIANTS,
} from './constants';

/** 자시 처리: 정자시(23시에 일진 변경) / 야자시·조자시 구분(자정에 일진 변경) */
export const JASI_RULES = ['jeongJasi', 'yaJasi'] as const;

/** 진태양시: 경도 보정(지방평균태양시) / 미적용 — 균시차는 반영하지 않음(PRD FR-CAL-03) */
export const TRUE_SOLAR_TIME_MODES = ['longitude', 'off'] as const;

/** 용신 판단 방법: 억부 / 조후 / 격국 / 병약 / 통관 */
export const YONGSIN_METHODS = ['eokbu', 'johu', 'gyeokguk', 'byeongyak', 'tonggwan'] as const;

/** 격국 취격 기준: 투간 / 사령 */
export const GYEOKGUK_BASES = ['tugan', 'saryeong'] as const;

/**
 * 신살·공망을 찾는 기준 기둥: 일주·일간·일지(신법) / 연주·연간·연지(고법).
 * 신살은 day이면 신살마다 정한 basis를, year이면 alternateBasis를 쓴다 (sinsal 테이블).
 */
export const BASIS_PILLARS = ['day', 'year'] as const;

/**
 * 오행 분포에 지장간을 넣는 방식 (T2.4):
 * - main-first: 본기 위주 — 지지는 본기(= 지지 오행)로 세고 여기·중기는 따로 겸해서 센다 (『명리약언』 本支為主)
 * - day-ratio: 일수 비율 — 지지 한 글자를 지장간 일수 비율로 나눈다 (사령파 일수표를 비율로 쓴 대안)
 */
export const HIDDEN_STEM_ELEMENT_METHODS = ['main-first', 'day-ratio'] as const;

/**
 * 일간 강약의 득령을 보는 월지 천간 (T3.3):
 * - main: 월지 본기(정기) — 『명리약언』 本支為主
 * - saryeong: 출생일에 사령하는 지장간 — 사령파 (절입 후 경과 일수를 모르면 본기로 본다)
 */
export const STRENGTH_MONTH_BASES = ['main', 'saryeong'] as const;

/** 기준 기둥 설정: 기본 기준과, 다른 기준을 전문가 모드에서 함께 보여 줄지 */
const basisSettingShape = {
  basis: z.enum(BASIS_PILLARS),
  showAlternateBasis: z.boolean(),
};

/**
 * 프로파일이 변형을 고르는 테이블: 테이블 ID → 그 테이블의 변형.
 * 키는 변형이 둘 이상인 테이블로 고정하고, 값은 기호 어휘의 변형 목록으로 제한한다.
 * 'ID@변형' 테이블이 실제 데이터에 있는지는 검증기가 검사한다 (UNKNOWN_TABLE_REFERENCE).
 */
export const profileTableVariantsSchema = z.strictObject({
  'hidden-stems': z.enum(HIDDEN_STEMS_VARIANTS),
  'twelve-stages': z.enum(TWELVE_STAGES_VARIANTS),
  'branch-destructions': z.enum(BRANCH_DESTRUCTIONS_VARIANTS),
  'sinsal-yangin': z.enum(YANGIN_VARIANTS),
  'yongsin-roles': z.enum(YONGSIN_ROLES_VARIANTS),
  'eokbu-yongsin': z.enum(EOKBU_YONGSIN_VARIANTS),
  'gyeokguk-selection': z.enum(GYEOKGUK_SELECTION_VARIANTS),
});

/** 특수 구조(종격·화기·전왕) 성립 조건 (T4.4, 규칙표 5) */
export const specialStructureSettingsSchema = z.strictObject({
  /** 종격의 무거운 뿌리를 볼 때 이웃 지지와 육합·반합으로 묶인 뿌리는 뺀다 */
  boundRoots: z.boolean(),
  /** 돕는 몫 3할 이하·무거운 뿌리 없음을 가종(假从)으로 보류한다 */
  falseFollow: z.boolean(),
  followChild: z.enum(FOLLOW_CHILD_RULES),
  followStrong: z.enum(FOLLOW_STRONG_RULES),
  hwagi: z.enum(HWAGI_RULES),
  jeonwang: z.enum(JEONWANG_RULES),
  jeonwangYongsin: z.enum(JEONWANG_YONGSIN_RULES),
  heldYongsin: z.enum(HELD_YONGSIN_RULES),
});

/** 학파 프로파일: 학파에 따라 갈리는 설정의 묶음 (PRD 6.1) */
export const schoolProfileDocumentSchema = z.strictObject({
  kind: z.literal('schoolProfile'),
  id: kebabIdSchema,
  title: z.string().min(1),
  description: z.string().min(1).optional(),
  settings: z.strictObject({
    jasiRule: z.enum(JASI_RULES),
    trueSolarTime: z.enum(TRUE_SOLAR_TIME_MODES),
    yongsin: z.strictObject({
      primary: z.enum(YONGSIN_METHODS),
      alsoShow: z.array(z.enum(YONGSIN_METHODS)).default([]),
      expertOnly: z.array(z.enum(YONGSIN_METHODS)).default([]),
      diseaseHuisin: z.enum(DISEASE_HUISIN_RULES),
      balanced: z.enum(BALANCED_YONGSIN_RULES),
      borderOutput: z.enum(BORDER_OUTPUT_RULES),
    }),
    gyeokgukBasis: z.enum(GYEOKGUK_BASES),
    sinsal: z.strictObject({
      display: z.enum(['reference', 'hidden']),
      ...basisSettingShape,
    }),
    gongmang: z.strictObject(basisSettingShape),
    elementDistribution: z.strictObject({
      hiddenStems: z.enum(HIDDEN_STEM_ELEMENT_METHODS),
    }),
    strength: z.strictObject({
      monthBasis: z.enum(STRENGTH_MONTH_BASES),
      border: z.enum(STRENGTH_BORDER_RULES),
      roots: z.enum(STRENGTH_ROOT_RULES),
      combinations: z.enum(STRENGTH_COMBINATION_RULES),
    }),
    special: specialStructureSettingsSchema,
  }),
  tableVariants: profileTableVariantsSchema,
  ...provenanceShape,
});

export type SchoolProfileDocument = z.output<typeof schoolProfileDocumentSchema>;
export type ProfileTableVariants = z.output<typeof profileTableVariantsSchema>;
export type SpecialStructureSettings = z.output<typeof specialStructureSettingsSchema>;
export type JasiRule = (typeof JASI_RULES)[number];
export type TrueSolarTimeMode = (typeof TRUE_SOLAR_TIME_MODES)[number];
export type YongsinMethod = (typeof YONGSIN_METHODS)[number];
export type GyeokgukBasis = (typeof GYEOKGUK_BASES)[number];
export type BasisPillar = (typeof BASIS_PILLARS)[number];
export type HiddenStemElementMethod = (typeof HIDDEN_STEM_ELEMENT_METHODS)[number];
export type StrengthMonthBasis = (typeof STRENGTH_MONTH_BASES)[number];
