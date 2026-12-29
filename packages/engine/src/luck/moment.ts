/**
 * 하루와 한 달의 운 (T17.2, FR-LUCK-05·07). 세운을 보는 법을 월운과 일진에 넓혀 쓴다.
 * - 운의 천간이 일간에게 무슨 십신인지 (무엇이 들어오는 때인지)
 * - 운의 천간·지지가 필요한 기운인지 꺼리는 기운인지 (억부 역할, 보류면 어느 쪽도 아님)
 * - 일간이 운의 지지를 만난 12운성 (힘을 쓰는 방식)
 * - 운의 지지가 원국의 어느 자리와 합·충·형·파·해를 이루는지
 * 말은 지식 표(luck-*)가 맡고 여기서는 사실만 낸다. 달과 날에 넓힌 것은 이 서비스가 정했다.
 */
import {
  LUCK_MEETINGS,
  type BranchDestructionsVariant,
  type LuckMeetingKind,
  type LuckPlace,
  type LuckRole,
  type LuckSplit,
  type LuckTone,
  type TenGod,
  type TenGodGroup,
  type TwelveStage,
  type TwelveStagesVariant,
} from '@yeoksul/knowledge';

import type { EokbuJudgment } from '../chart/special-structures';
import type { BranchRelation } from '../ganji/relations';
import type { Ganji } from '../ganji/sexagenary';
import { tenGodGroupOf, tenGodOf } from '../ganji/ten-gods';
import { twelveStageOf } from '../ganji/twelve-stages';
import type { FourPillars } from '../types/pillars';
import { luckInteractionOf, type LuckInteraction } from './interaction';

/** 운의 지지가 원국의 한 자리와 만나는 모습 */
export interface LuckMeeting {
  readonly meeting: LuckMeetingKind;
  readonly place: LuckPlace;
}

/** 하루나 한 달의 운 */
export interface MomentLuck {
  readonly ganji: Ganji;
  /** 운의 천간이 일간에게 무슨 십신인지 */
  readonly god: TenGod;
  readonly group: TenGodGroup;
  readonly tone: LuckTone;
  /** 천간과 지지가 갈리면 가벼운 쪽, 아니면 null */
  readonly split: LuckSplit | null;
  readonly stage: TwelveStage;
  /** 자리마다 하나씩, 나와 가까운 자리부터 */
  readonly meetings: readonly LuckMeeting[];
}

/** 계산에 쓰는 것 */
export interface MomentLuckContext {
  readonly pillars: FourPillars;
  readonly eokbu: EokbuJudgment;
  readonly destructionVariant?: BranchDestructionsVariant;
  readonly stageVariant?: TwelveStagesVariant;
}

/** 나와 가까운 자리부터 */
const PLACE_ORDER: readonly LuckPlace[] = ['day', 'month', 'hour', 'year'];

/** 역할이 힘이 되면 1, 부담이면 -1, 어느 쪽도 아니면 0 */
function leaningOf(role: LuckRole): number {
  if (role === 'yongsin' || role === 'huisin') return 1;
  return role === 'gisin' || role === 'gusin' ? -1 : 0;
}

/** 운의 글자 하나가 힘이 되는지: 필요한 기운 / 꺼리는 기운 / 어느 쪽도 아님 (T18.3) */
export function luckToneOfRole(role: LuckRole): LuckTone {
  return toneOf(leaningOf(role), 0);
}

/** 천간과 지지를 함께 본 느낌 */
function toneOf(stem: number, branch: number): LuckTone {
  const sum = stem + branch;
  if (sum === 0) return 'even';
  return sum > 0 ? 'good' : 'caution';
}

/** 천간과 지지가 반대로 갈릴 때 가벼운 쪽 */
function splitOf(stem: number, branch: number): LuckSplit | null {
  if (stem * branch >= 0) return null;
  return stem > 0 ? 'front' : 'back';
}

/** 지지 관계 하나의 갈래. 왕지가 없는 반합과 원진은 보지 않는다 */
function meetingKindOf(relation: BranchRelation): LuckMeetingKind | null {
  switch (relation.kind) {
    case 'six-combination':
      return 'join';
    case 'half-combination':
      return relation.hasCardinal ? 'join' : null;
    case 'clash':
      return 'clash';
    case 'punishment':
    case 'destruction':
    case 'harm':
      return 'friction';
    default:
      return null;
  }
}

/** 자리 하나에서 앞세울 만남 (합 → 충 → 형·파·해) */
function meetingAt(interaction: LuckInteraction, place: LuckPlace): LuckMeeting | null {
  const kinds = interaction.branchRelations
    .filter((item) => item.position === place)
    .map((item) => meetingKindOf(item.relation));
  const grouped = interaction.groups.some((group) => group.positions.includes(place));
  const found = LUCK_MEETINGS.find((kind) => kinds.includes(kind) || (kind === 'join' && grouped));
  return found === undefined ? null : { meeting: found, place };
}

/** 하루(일진)나 한 달(월운)의 간지를 원국에 맞춰 본다 */
export function momentLuckOf(context: MomentLuckContext, ganji: Ganji): MomentLuck {
  const { pillars, eokbu, destructionVariant, stageVariant } = context;
  const interaction = luckInteractionOf(pillars, ganji, eokbu, destructionVariant);
  const dayMaster = pillars.day.stem;
  const god = tenGodOf(dayMaster, ganji.stem).id;
  const [stem, branch] = [leaningOf(interaction.stemRole), leaningOf(interaction.branchRole)];
  return {
    ganji,
    god,
    group: tenGodGroupOf(god),
    tone: toneOf(stem, branch),
    split: splitOf(stem, branch),
    stage: twelveStageOf(dayMaster, ganji.branch, stageVariant).id,
    meetings: PLACE_ORDER.map((place) => meetingAt(interaction, place)).filter(
      (item) => item !== null,
    ),
  };
}
