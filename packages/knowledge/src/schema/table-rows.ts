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
import {
  dayActivityRowSchema,
  dayDirectionRowSchema,
  dayGodRowSchema,
  dayHourRowSchema,
  dayOfficerRowSchema,
  dayStarRowSchema,
  dayWishRowSchema,
  dayWordRowSchema,
} from './rows/daypick';
import { gunghapBondRowSchema, gunghapLineRowSchema } from './rows/gunghap';
import { gyeokgukOutcomeRowSchema, gyeokgukSelectionRowSchema } from './rows/gyeokguk';
import {
  hexagramRowSchema,
  ichingSignRowSchema,
  ichingTextRowSchema,
  trigramRowSchema,
} from './rows/iching';
import {
  houseDirectionRowSchema,
  houseKindRowSchema,
  houseMountainRowSchema,
  houseSideRowSchema,
  houseStarRowSchema,
  houseStarShapeRowSchema,
  houseStarTimeRowSchema,
  houseYearStarRowSchema,
} from './rows/house';
import {
  qimenDoorRowSchema,
  qimenHourRowSchema,
  qimenPairRowSchema,
  qimenPurposeRowSchema,
  qimenSpiritRowSchema,
  qimenStarRowSchema,
  qimenTermRowSchema,
  qimenWonderRowSchema,
} from './rows/qimen';
import {
  luckAreaRowSchema,
  luckDayTipRowSchema,
  luckGodRowSchema,
  luckMeetingRowSchema,
  luckNowRowSchema,
  luckPairRowSchema,
  luckSplitRowSchema,
  luckStageRowSchema,
  luckToneRowSchema,
} from './rows/luck';
import {
  topicCareerMoveRowSchema,
  topicCareerRowSchema,
  topicCareerTurnRowSchema,
  topicCareerWayRowSchema,
  topicHealthMissingRowSchema,
  topicHealthRowSchema,
  topicSelfPowerRowSchema,
  topicStarRowSchema,
  topicSelfStemRowSchema,
  topicSpouseRowSchema,
  topicWealthRowSchema,
} from './rows/topic';
import {
  initialSoundElementRowSchema,
  nameNumberRowSchema,
  nameFlowRowSchema,
  nameElementRowSchema,
  nameVoiceRowSchema,
  nameNatureRowSchema,
  nameEchoRowSchema,
  nameBondRowSchema,
  nameToneRowSchema,
  nameCharacterRowSchema,
  nameSurnameRowSchema,
  nameTraitRowSchema,
  nameCandidateRowSchema,
} from './rows/naming';
import { specialStructureRowSchema } from './rows/special-structures';
import { tenGodRowSchema } from './rows/ten-gods';
import { twelveStageNameRowSchema, twelveStageStartRowSchema } from './rows/twelve-stages';
import { eokbuYongsinRowSchema, johuYongsinRowSchema, yongsinRoleRowSchema } from './rows/yongsin';
import {
  nayinRowSchema,
  ziweiPalaceRowSchema,
  ziweiStarRowSchema,
  ziweiYearBranchRowSchema,
  ziweiYearStemRowSchema,
  ziweiLightRowSchema,
  ziweiLimitRowSchema,
} from './rows/ziwei';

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
  'initial-sound-elements': initialSoundElementRowSchema,
  trigrams: trigramRowSchema,
  hexagrams: hexagramRowSchema,
  'iching-signs': ichingSignRowSchema,
  'iching-texts': ichingTextRowSchema,
  'day-officers': dayOfficerRowSchema,
  'day-stars': dayStarRowSchema,
  'day-activities': dayActivityRowSchema,
  'day-gods': dayGodRowSchema,
  'day-words': dayWordRowSchema,
  'day-wishes': dayWishRowSchema,
  'day-hours': dayHourRowSchema,
  'day-directions': dayDirectionRowSchema,
  'ziwei-palaces': ziweiPalaceRowSchema,
  'ziwei-stars': ziweiStarRowSchema,
  'ziwei-year-stems': ziweiYearStemRowSchema,
  'ziwei-year-branches': ziweiYearBranchRowSchema,
  'ziwei-lights': ziweiLightRowSchema,
  'ziwei-limits': ziweiLimitRowSchema,
  nayin: nayinRowSchema,
  'house-directions': houseDirectionRowSchema,
  'house-stars': houseStarRowSchema,
  'house-mountains': houseMountainRowSchema,
  'house-kinds': houseKindRowSchema,
  'house-sides': houseSideRowSchema,
  'house-star-times': houseStarTimeRowSchema,
  'house-star-shapes': houseStarShapeRowSchema,
  'house-year-stars': houseYearStarRowSchema,
  'qimen-terms': qimenTermRowSchema,
  'qimen-doors': qimenDoorRowSchema,
  'qimen-stars': qimenStarRowSchema,
  'qimen-spirits': qimenSpiritRowSchema,
  'qimen-wonders': qimenWonderRowSchema,
  'qimen-pairs': qimenPairRowSchema,
  'qimen-hours': qimenHourRowSchema,
  'qimen-purposes': qimenPurposeRowSchema,
  'name-numbers': nameNumberRowSchema,
  'name-flows': nameFlowRowSchema,
  'name-elements': nameElementRowSchema,
  'name-natures': nameNatureRowSchema,
  'name-echoes': nameEchoRowSchema,
  'name-bonds': nameBondRowSchema,
  'name-voices': nameVoiceRowSchema,
  'name-tones': nameToneRowSchema,
  'name-characters': nameCharacterRowSchema,
  'name-surnames': nameSurnameRowSchema,
  'name-traits': nameTraitRowSchema,
  'name-candidates': nameCandidateRowSchema,
  'luck-gods': luckGodRowSchema,
  'luck-tones': luckToneRowSchema,
  'luck-day-tips': luckDayTipRowSchema,
  'luck-splits': luckSplitRowSchema,
  'luck-pairs': luckPairRowSchema,
  'luck-now': luckNowRowSchema,
  'luck-stages': luckStageRowSchema,
  'luck-meetings': luckMeetingRowSchema,
  'luck-areas': luckAreaRowSchema,
  'topic-wealth': topicWealthRowSchema,
  'topic-spouse': topicSpouseRowSchema,
  'topic-health': topicHealthRowSchema,
  'topic-health-missing': topicHealthMissingRowSchema,
  'topic-self-stems': topicSelfStemRowSchema,
  'topic-self-powers': topicSelfPowerRowSchema,
  'topic-stars': topicStarRowSchema,
  'topic-career': topicCareerRowSchema,
  'topic-career-ways': topicCareerWayRowSchema,
  'topic-career-moves': topicCareerMoveRowSchema,
  'topic-career-turns': topicCareerTurnRowSchema,
  'gunghap-lines': gunghapLineRowSchema,
  'gunghap-bonds': gunghapBondRowSchema,
} satisfies Readonly<Record<string, z.ZodType>>;

export type TableId = keyof typeof TABLE_ROW_SCHEMAS;

/** 테이블 ID → 행 타입 */
export type TableRowTypes = {
  [K in TableId]: z.output<(typeof TABLE_ROW_SCHEMAS)[K]>;
};

/**
 * 판단 표 (T3.4~T3.7): 용신·격국·특수 구조를 정하는 표. 결과 화면에서만 쓰므로 generated/judgments.ts로 따로 두고
 * '@yeoksul/knowledge/judgments'의 getJudgmentRows로 읽는다 (T3.9, 입력 화면 첫 JS에 싣지 않는다)
 */
export const JUDGMENT_TABLE_IDS = [
  'eokbu-yongsin',
  'yongsin-roles',
  'johu-yongsin',
  'gyeokguk-selection',
  'gyeokguk-outcomes',
  'special-structures',
] as const satisfies readonly TableId[];

export type JudgmentTableId = (typeof JUDGMENT_TABLE_IDS)[number];

/** 주역 표 (T12.1·T12.5). 주역 점 화면에서만 쓰므로 '@yeoksul/knowledge/iching'의 getIchingRows로 읽는다 */
export const ICHING_TABLE_IDS = [
  'trigrams',
  'hexagrams',
  'iching-signs',
  'iching-texts',
] as const satisfies readonly TableId[];

export type IchingTableId = (typeof ICHING_TABLE_IDS)[number];

/** 날 고르기 표 (T13.1). 날 고르기 화면에서만 쓰므로 '@yeoksul/knowledge/daypick'의 getDaypickRows로 읽는다 */
export const DAYPICK_TABLE_IDS = [
  'day-officers',
  'day-stars',
  'day-activities',
  'day-gods',
  'day-words',
  'day-wishes',
  'day-hours',
  'day-directions',
] as const satisfies readonly TableId[];

export type DaypickTableId = (typeof DAYPICK_TABLE_IDS)[number];

/** 자미두수 표 (T14.1). 자미두수 화면에서만 쓰므로 '@yeoksul/knowledge/ziwei'의 getZiweiRows로 읽는다 */
export const ZIWEI_TABLE_IDS = [
  'ziwei-palaces',
  'ziwei-stars',
  'ziwei-year-stems',
  'ziwei-year-branches',
  'ziwei-lights',
  'ziwei-limits',
  'nayin',
] as const satisfies readonly TableId[];

export type ZiweiTableId = (typeof ZIWEI_TABLE_IDS)[number];

/** 집 살펴보기 표 (T15.5). 집 살펴보기 화면에서만 쓰므로 '@yeoksul/knowledge/house'의 getHouseRows로 읽는다 */
export const HOUSE_TABLE_IDS = [
  'house-directions',
  'house-stars',
  'house-mountains',
  'house-kinds',
  'house-sides',
  'house-star-times',
  'house-star-shapes',
  'house-year-stars',
] as const satisfies readonly TableId[];

export type HouseTableId = (typeof HOUSE_TABLE_IDS)[number];

/** 방향 고르기 표 (T19.1). 그 화면에서만 쓰므로 '@yeoksul/knowledge/qimen'의 getQimenRows로 읽는다 */
export const QIMEN_TABLE_IDS = [
  'qimen-terms',
  'qimen-doors',
  'qimen-stars',
  'qimen-spirits',
  'qimen-wonders',
  'qimen-pairs',
  'qimen-hours',
  'qimen-purposes',
] as const satisfies readonly TableId[];

export type QimenTableId = (typeof QIMEN_TABLE_IDS)[number];

/** 이름 풀이 표 (T11.5~T11.7). 이름 화면에서만 쓰므로 '@yeoksul/knowledge/naming'의 getNamingRows로 읽는다 */
export const NAMING_TABLE_IDS = [
  'name-numbers',
  'name-flows',
  'name-elements',
  'name-natures',
  'name-echoes',
  'name-bonds',
  'name-voices',
  'name-tones',
  'name-characters',
  'name-surnames',
  'name-traits',
  'name-candidates',
] as const satisfies readonly TableId[];

export type NamingTableId = (typeof NAMING_TABLE_IDS)[number];

/** 오늘의 운·이번 달의 운 표 (T17.2). 결과 화면에서만 쓰므로 '@yeoksul/knowledge/luck'의 getLuckRows로 읽는다 */
export const LUCK_TABLE_IDS = [
  'luck-gods',
  'luck-tones',
  'luck-day-tips',
  'luck-splits',
  'luck-pairs',
  'luck-now',
  'luck-stages',
  'luck-meetings',
  'luck-areas',
] as const satisfies readonly TableId[];

export type LuckTableId = (typeof LUCK_TABLE_IDS)[number];

/** 재물·관계·건강 관리(T17.5)와 적성·직업(T18.6)의 기본 풀이 표. '@yeoksul/knowledge/topics'의 getTopicRows로 읽는다 */
export const TOPIC_TABLE_IDS = [
  'topic-wealth',
  'topic-spouse',
  'topic-health',
  'topic-health-missing',
  'topic-self-stems',
  'topic-self-powers',
  'topic-stars',
  'topic-career',
  'topic-career-ways',
  'topic-career-moves',
  'topic-career-turns',
] as const satisfies readonly TableId[];

export type TopicTableId = (typeof TOPIC_TABLE_IDS)[number];

/** 궁합의 한 줄 표 (T18.7). '@yeoksul/knowledge/gunghap'의 getGunghapRows로 읽는다 */
export const GUNGHAP_TABLE_IDS = [
  'gunghap-lines',
  'gunghap-bonds',
] as const satisfies readonly TableId[];

export type GunghapTableId = (typeof GUNGHAP_TABLE_IDS)[number];

/** 따로 내보내는 표 묶음: 생성 파일과 그 안의 상수 이름 */
export const SEPARATE_TABLE_SETS: readonly {
  readonly file: string;
  readonly constant: string;
  readonly ids: readonly TableId[];
}[] = [
  { file: 'judgments.ts', constant: 'KNOWLEDGE_JUDGMENTS', ids: JUDGMENT_TABLE_IDS },
  { file: 'iching-tables.ts', constant: 'ICHING_TABLES', ids: ICHING_TABLE_IDS },
  { file: 'daypick-tables.ts', constant: 'DAYPICK_TABLES', ids: DAYPICK_TABLE_IDS },
  { file: 'ziwei-tables.ts', constant: 'ZIWEI_TABLES', ids: ZIWEI_TABLE_IDS },
  { file: 'house-tables.ts', constant: 'HOUSE_TABLES', ids: HOUSE_TABLE_IDS },
  { file: 'qimen-tables.ts', constant: 'QIMEN_TABLES', ids: QIMEN_TABLE_IDS },
  { file: 'naming-tables.ts', constant: 'NAMING_TABLES', ids: NAMING_TABLE_IDS },
  { file: 'luck-tables.ts', constant: 'LUCK_TABLES', ids: LUCK_TABLE_IDS },
  { file: 'topic-tables.ts', constant: 'TOPIC_TABLES', ids: TOPIC_TABLE_IDS },
  { file: 'gunghap-tables.ts', constant: 'GUNGHAP_TABLES', ids: GUNGHAP_TABLE_IDS },
];

/** 기본 진입점(getTableRows)에서 읽는 표: 따로 내보내는 표를 뺀 나머지 */
export type CoreTableId = Exclude<
  TableId,
  | JudgmentTableId
  | IchingTableId
  | DaypickTableId
  | ZiweiTableId
  | HouseTableId
  | NamingTableId
  | LuckTableId
  | TopicTableId
  | GunghapTableId
>;
