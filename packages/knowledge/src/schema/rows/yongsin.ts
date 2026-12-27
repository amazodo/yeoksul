import { z } from 'zod';

import { kebabIdSchema } from '../common';
import {
  BORDER_ROW_STEPS,
  BRANCHES,
  MONTH_HALVES,
  STEMS,
  TEN_GOD_GROUPS,
  TEN_GODS,
  YONGSIN_ABUNDANCES,
  YONGSIN_ROLES,
} from '../constants';
import { defineRowSchema } from '../table';

/** presentAny는 둘 이상이어야 뜻이 있다 (하나면 present를 쓴다) */
const PRESENT_ANY_MIN = 2;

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
  /** true면 그 묶음의 점수가 반대편(신약이면 비겁·인성)의 어느 묶음보다도 커야 한다 (T9.1, 杀重身轻) */
  dominantOverall: z.literal(true).optional(),
  /** 득령 천간(월지 본기 또는 사령)이 식상·재성·관성인지 */
  monthDraining: z.boolean().optional(),
  /** 원국에 있어야 하는 십신 묶음 */
  present: z.enum(TEN_GOD_GROUPS).optional(),
  /** 이 묶음 가운데 하나 이상이 원국에 있어야 한다 (T7.4, 「论建禄月劫」 财印相随) */
  presentAny: z.array(z.enum(TEN_GOD_GROUPS)).min(PRESENT_ANY_MIN).optional(),
  /** 득령 천간의 십신 묶음이 이것이어야 한다 (bigeop이면 건록·양인 자리, T4.4) */
  monthGroup: z.enum(TEN_GOD_GROUPS).optional(),
  /** 연·월·시간에 투출해 있어야 하는 묶음 (T4.4) */
  revealed: z.enum(TEN_GOD_GROUPS).optional(),
  /** 연·월·시간에 투출해 있어야 하는 십신. 정관·편관을 나눌 때 쓴다 (T7.4) */
  revealedTenGod: z.enum(TEN_GODS).optional(),
  /** 네 지지의 지장간에 그 오행이 있어야 하는 묶음 (통근, T4.4) */
  rooted: z.enum(TEN_GOD_GROUPS).optional(),
  /**
   * 네 지지의 지장간에 그 오행이 있고, 그 지지가 일간을 돕는 오행의 합(반합·삼합·방합)에 묶이지 않아야 하는 묶음
   * (T8.3 RV-036, 「奋郁」 例1 子辰拱水·戊土之根不固)
   */
  rootedFree: z.enum(TEN_GOD_GROUPS).optional(),
  /** 월간이 이 묶음이면 쓰지 않는다 (T4.4) */
  monthStemNot: z.enum(TEN_GOD_GROUPS).optional(),
  /** 일간 밖 천간이나 네 지지 본기에 보여야 하는 묶음 (T4.4) */
  seen: z.enum(TEN_GOD_GROUPS).optional(),
  /** 일간 밖 천간과 네 지지 본기에 보이지 않아야 하는 묶음 (T4.4) */
  unseen: z.enum(TEN_GOD_GROUPS).optional(),
  /** 경계(중화) 잠정 용신에서 borderOutput 설정이 이 단계를 켤 때만 쓰는 행 (T4.4) */
  border: z.enum(BORDER_ROW_STEPS).optional(),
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

/** 조후 용신 칸의 근거 범위: 그 달 단락(month), 그 달 단락이 없거나 계절 단락에서 그 달을 든 것(season) */
export const JOHU_TEXT_SCOPES = ['month', 'season'] as const;

/**
 * 조후 용신 (johu-yongsin, T3.5): 『窮通寶鑑』 일간 10 × 월령 12 = 120칸.
 * 주(primary)·보조(auxiliary) 천간은 원문 순서를 지킨다. 조건절(若·如·或…)의 천간은 넣지 않고 note에 적는다.
 */
/** 조후 칸의 보름 하나: 원문이 그달 중기 앞뒤로 용신을 나눠 들 때 (T3.8) */
const johuHalfSchema = z.strictObject({
  primary: z.array(z.enum(STEMS)).min(1),
  auxiliary: z.array(z.enum(STEMS)),
  quote: z.string().min(1),
});

export const johuYongsinRowSchema = defineRowSchema({
  dayStem: z.enum(STEMS),
  monthBranch: z.enum(BRANCHES),
  /** 으뜸으로 쓰는 천간. 원문이 순위 없이 함께 들면 여럿 */
  primary: z.array(z.enum(STEMS)).min(1),
  /** 다음으로 쓰거나 돕는 천간 (次之·佐·輔·酌用·不可少 등) */
  auxiliary: z.array(z.enum(STEMS)),
  /** 원문이 쓰라는 말 없이 좋은 조합(X透·X逢 → 富貴)만 들어 순위를 알 수 없으면 true */
  unranked: z.literal(true).optional(),
  scope: z.enum(JOHU_TEXT_SCOPES),
  /** 원문 위치: 論X · 계절 · 달 */
  locator: z.string().min(1),
  /** 판단 근거가 된 원문 구절 (여럿이면 … 로 잇는다) */
  quote: z.string().min(1),
  /**
   * 그달 중기(中氣) 앞 보름(early)·뒤 보름(late)의 용신 (T3.8). 날짜를 알면 이것을 쓰고,
   * 모르면 primary·auxiliary(앞 보름 위주로 합친 값)를 쓴다
   */
  halves: z.record(z.enum(MONTH_HALVES), johuHalfSchema).optional(),
});

export type EokbuYongsinRow = z.output<typeof eokbuYongsinRowSchema>;
export type JohuYongsinRow = z.output<typeof johuYongsinRowSchema>;
export type YongsinRoleRow = z.output<typeof yongsinRoleRowSchema>;
