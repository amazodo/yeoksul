import { z } from 'zod';

import { kebabIdSchema } from '../common';
import { TEN_GOD_GROUPS, YONGSIN_ABUNDANCES, YONGSIN_ROLES } from '../constants';
import { defineRowSchema } from '../table';

/**
 * 억부 용신 규칙 (eokbu-yongsin, T3.4). 강약이 같은 행 가운데 위에서부터 조건이 모두 맞는 첫 행을 쓴다.
 * 조건을 적지 않은 필드는 따지지 않는다.
 */
export const eokbuYongsinRowSchema = defineRowSchema({
  id: kebabIdSchema,
  /** 일간 강약 (중화·경계는 용신을 정하지 않는다) */
  strength: z.enum(['strong', 'weak']),
  /** 신약이면 빼는 힘(식상·재성·관성), 신강이면 돕는 힘(비겁·인성) 가운데 가장 센 십신 묶음 */
  dominant: z.enum(TEN_GOD_GROUPS).optional(),
  /** 득령 천간(월지 본기 또는 사령)이 식상·재성·관성인지 */
  monthDraining: z.boolean().optional(),
  /** 원국에 있어야 하는 십신 묶음 */
  present: z.enum(TEN_GOD_GROUPS).optional(),
  /** 용신의 십신 묶음. month는 득령 천간의 묶음 */
  yongsin: z.union([z.enum(TEN_GOD_GROUPS), z.literal('month')]),
  /** 규칙 한 줄 설명 (화면의 이유 문장 바탕) */
  description: z.string().min(1),
});

/** 용신 오행에서 본 다른 역할 오행의 관계 ('same'은 용신 자신) */
export const YONGSIN_ROLE_RELATIONS = [
  'iGenerate',
  'iControl',
  'controlsMe',
  'generatesMe',
] as const;

/** 희신·기신·구신·한신 (yongsin-roles, T3.4): 용신이 모자란지·남는지에 따라 용신과의 관계가 다르다 */
export const yongsinRoleRowSchema = defineRowSchema({
  abundance: z.enum(YONGSIN_ABUNDANCES),
  role: z.enum(YONGSIN_ROLES).exclude(['yongsin']),
  relation: z.enum(YONGSIN_ROLE_RELATIONS),
});

export type EokbuYongsinRow = z.output<typeof eokbuYongsinRowSchema>;
export type YongsinRoleRow = z.output<typeof yongsinRoleRowSchema>;
