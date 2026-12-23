import type { z } from 'zod';

import {
  earthlyBranchRowSchema,
  fiveElementRowSchema,
  heavenlyStemRowSchema,
  solarTermRowSchema,
} from './rows/ganji';
import { hiddenStemRowSchema } from './rows/hidden-stems';
import {
  branchCombinationRowSchema,
  branchDirectionalCombinationRowSchema,
  branchPairRowSchema,
  branchPunishmentRowSchema,
  branchThreeCombinationRowSchema,
  stemCombinationRowSchema,
  stemPairRowSchema,
} from './rows/relations';
import {
  cheondeokRowSchema,
  cheoneulGwiinRowSchema,
  gojinGwasukRowSchema,
  sinsalRowSchema,
  stemBranchRowSchema,
  threeCombinationSinsalRowSchema,
  twelveSpiritsRowSchema,
  woldeokRowSchema,
} from './rows/sinsal';
import { gyeokgukOutcomeRowSchema, gyeokgukSelectionRowSchema } from './rows/gyeokguk';
import { specialStructureRowSchema } from './rows/special-structures';
import { tenGodRowSchema } from './rows/ten-gods';
import { twelveStageNameRowSchema, twelveStageStartRowSchema } from './rows/twelve-stages';
import { eokbuYongsinRowSchema, johuYongsinRowSchema, yongsinRoleRowSchema } from './rows/yongsin';

/**
 * 테이블 ID → 행 스키마 등록부.
 * 등록되지 않은 테이블 문서는 검증에서 실패한다(UNREGISTERED_TABLE).
 * 새 테이블은 rows/ 아래에 defineRowSchema()로 스키마를 만든 뒤 여기에 등록한다.
 */
export const TABLE_ROW_SCHEMAS = {
  'heavenly-stems': heavenlyStemRowSchema,
  'earthly-branches': earthlyBranchRowSchema,
  'five-elements': fiveElementRowSchema,
  'solar-terms': solarTermRowSchema,
  'ten-gods': tenGodRowSchema,
  'hidden-stems': hiddenStemRowSchema,
  'twelve-stage-names': twelveStageNameRowSchema,
  'twelve-stages': twelveStageStartRowSchema,
  'stem-combinations': stemCombinationRowSchema,
  'stem-clashes': stemPairRowSchema,
  'branch-six-combinations': branchCombinationRowSchema,
  'branch-three-combinations': branchThreeCombinationRowSchema,
  'branch-directional-combinations': branchDirectionalCombinationRowSchema,
  'branch-clashes': branchPairRowSchema,
  'branch-punishments': branchPunishmentRowSchema,
  'branch-destructions': branchPairRowSchema,
  'branch-harms': branchPairRowSchema,
  'branch-wonjin': branchPairRowSchema,
  sinsal: sinsalRowSchema,
  'sinsal-cheoneul-gwiin': cheoneulGwiinRowSchema,
  'sinsal-by-three-combination': threeCombinationSinsalRowSchema,
  'sinsal-yangin': stemBranchRowSchema,
  'sinsal-goegang': stemBranchRowSchema,
  'sinsal-baekho': stemBranchRowSchema,
  'sinsal-twelve-spirits': twelveSpiritsRowSchema,
  'sinsal-gojin-gwasuk': gojinGwasukRowSchema,
  'sinsal-cheondeok': cheondeokRowSchema,
  'sinsal-woldeok': woldeokRowSchema,
  'sinsal-munchang': stemBranchRowSchema,
  'sinsal-geumyeo': stemBranchRowSchema,
  'sinsal-gwimungwan': branchPairRowSchema,
  'sinsal-eumchak-yangcha': stemBranchRowSchema,
  'sinsal-sibak-daepae': stemBranchRowSchema,
  'eokbu-yongsin': eokbuYongsinRowSchema,
  'yongsin-roles': yongsinRoleRowSchema,
  'johu-yongsin': johuYongsinRowSchema,
  'gyeokguk-selection': gyeokgukSelectionRowSchema,
  'gyeokguk-outcomes': gyeokgukOutcomeRowSchema,
  'special-structures': specialStructureRowSchema,
} satisfies Readonly<Record<string, z.ZodType>>;

export type TableId = keyof typeof TABLE_ROW_SCHEMAS;

/** 테이블 ID → 행 타입 */
export type TableRowTypes = {
  [K in TableId]: z.output<(typeof TABLE_ROW_SCHEMAS)[K]>;
};
