import { z } from 'zod';

import { ELEMENT_RELATIONS, TEN_GOD_GROUPS, TEN_GODS } from '../constants';
import { defineRowSchema } from '../table';

/** 십신 (ten-gods): 일간 기준 오행 관계와 음양 일치 여부로 정해진다 */
export const tenGodRowSchema = defineRowSchema({
  id: z.enum(TEN_GODS),
  korean: z.string().min(1),
  hanja: z.string().min(1),
  group: z.enum(TEN_GOD_GROUPS),
  /** 묶음의 한글 이름 (비겁·식상·재성·관성·인성) */
  groupKorean: z.string().min(1),
  relation: z.enum(ELEMENT_RELATIONS),
  /** 일간과 음양이 같으면 true (비견·식신·편재·편관·편인) */
  samePolarity: z.boolean(),
  /** 다른 이름 (예: 편관 = 칠살) */
  aliases: z.array(z.string().min(1)).default([]),
});

export type TenGodRow = z.output<typeof tenGodRowSchema>;
