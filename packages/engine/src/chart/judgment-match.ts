/**
 * 예제 명조 판단 하나를 원국 분석 결과와 맞춘다 (T2.2, data/reference/textbook-charts).
 * 판단 어휘는 @yeoksul/knowledge의 chart-judgments를 쓴다. 십신 묶음 값(jaeseong 등)은
 * 엔진 십신이 그 묶음에 들면 일치로 본다. actual은 대조 기록용으로 엔진 값을 적은 문자열이다.
 * 강약·용신·격국(T3.2 어휘)은 프로파일 판단을 함께 넘기면 structure-match로 맞춘다 (T3.10).
 */
import {
  CHART_PARTS,
  CHART_SLOTS,
  parseChartJudgmentItem,
  positionOfSlot,
  type ChartJudgmentItem,
  type ChartPosition,
  type TenGodSlot,
} from '@yeoksul/knowledge';

import { tenGodGroupOf } from '../ganji/ten-gods';
import type { ChartAnalysis, PillarAnalysis, SinsalSlot } from './analyze';
import type { ProfileJudgment } from './profile-comparison';
import { structureOutcome, type StructureJudgmentKind } from './structure-match';

/** 판단 하나의 대조 결과 */
export interface JudgmentOutcome {
  /** 엔진 결과가 판단과 같은지 */
  readonly holds: boolean;
  /** 엔진이 낸 값 (없으면 빈 문자열) */
  readonly actual: string;
}

/** 프로파일 판단 없이 원국 분석만으로는 맞출 수 없는 판단(강약·용신·격국, T3.2 어휘)의 actual 값 */
export const UNSUPPORTED_ACTUAL = '원국 분석 밖의 판단';

/** 어휘의 기둥 부분(Stem·Branch·Pillar) → 신살이 붙은 자리 */
const SINSAL_SLOT_OF_PART: Readonly<Record<(typeof CHART_PARTS)[number], SinsalSlot>> = {
  Stem: 'stem',
  Branch: 'branch',
  Pillar: 'pillar',
};

/** 기둥 하나의 분석 (시주를 모르면 undefined) */
function pillarAt(analysis: ChartAnalysis, position: ChartPosition): PillarAnalysis | undefined {
  return analysis.pillars.find((pillar) => pillar.position === position);
}

/** 십신: 천간은 그 천간, 지지는 정기 기준 */
function tenGodOutcome(analysis: ChartAnalysis, slot: TenGodSlot, value: string): JudgmentOutcome {
  const pillar = pillarAt(analysis, positionOfSlot(slot));
  const tenGod = slot.endsWith('Stem') ? pillar?.stemTenGod : pillar?.branchTenGod;
  if (tenGod === undefined || tenGod === null) return { holds: false, actual: '' };
  return { holds: tenGod === value || tenGodGroupOf(tenGod) === value, actual: tenGod };
}

/** 두 기둥 사이 관계: 같은 두 기둥의 관계 종류 가운데 판단 값이 있는지 */
function pairOutcome(
  relations: readonly {
    positions: readonly [ChartPosition, ChartPosition];
    relation: { kind: string };
  }[],
  positions: readonly [ChartPosition, ChartPosition],
  value: string,
): JudgmentOutcome {
  const kinds = relations
    .filter((item) => item.positions[0] === positions[0] && item.positions[1] === positions[1])
    .map((item) => item.relation.kind);
  return { holds: kinds.includes(value), actual: kinds.join('|') };
}

/** 신살: 그 종류가 판단 값의 자리(예: dayBranch)에 붙었는지 */
function sinsalOutcome(analysis: ChartAnalysis, sinsal: string, value: string): JudgmentOutcome {
  const found = [...analysis.sinsal, ...analysis.extendedSinsal].filter(
    (item) => item.kind === sinsal,
  );
  const actual = found.map((item) => `${item.slot}:${item.positions.join('/')}`).join('|');
  const slot = CHART_SLOTS.find((candidate) => candidate === value);
  if (slot === undefined) return { holds: false, actual };
  const position = positionOfSlot(slot);
  const part = CHART_PARTS.find((candidate) => slot === `${position}${candidate}`) ?? 'Pillar';
  const holds = found.some(
    (item) => item.slot === SINSAL_SLOT_OF_PART[part] && item.positions.includes(position),
  );
  return { holds, actual };
}

/** 공망: 기준 기둥의 순에서 빠진 두 지지가 판단 값과 같은지 (순서 무관) */
function gongmangOutcome(analysis: ChartAnalysis, basis: string, value: string): JudgmentOutcome {
  const branches = analysis.gongmang.find((item) => item.basis === basis)?.branches ?? [];
  const actual = branches.join('');
  return { holds: actual.length > 0 && branches.every((branch) => value.includes(branch)), actual };
}

/** 지장간·12운성: 기둥 하나의 값 */
function pillarValueOutcome(
  analysis: ChartAnalysis,
  item: Extract<ChartJudgmentItem, { kind: 'hiddenStem' | 'twelveStage' }>,
  value: string,
): JudgmentOutcome {
  const pillar = pillarAt(analysis, item.position);
  if (item.kind === 'twelveStage') {
    const stage = pillar?.twelveStage ?? '';
    return { holds: stage === value, actual: stage };
  }
  const stems = pillar?.hiddenStems.map((hidden) => hidden.stem) ?? [];
  return { holds: stems.some((stem) => stem === value), actual: stems.join('') };
}

/** 세 지지 묶음(삼합·방합) 값이 분석 결과에 있는가 */
function branchGroupOutcome(analysis: ChartAnalysis, value: string): JudgmentOutcome {
  const groups = analysis.branchGroups.map((group) => `${group.kind}.${group.element}`);
  return { holds: groups.includes(value), actual: groups.join('|') };
}

/** 강약·용신·격국: 프로파일 판단이 있을 때만 맞춘다 */
function structureOrUnsupported(
  judgment: ProfileJudgment | undefined,
  kind: StructureJudgmentKind,
  value: string,
): JudgmentOutcome {
  if (judgment === undefined) return { holds: false, actual: UNSUPPORTED_ACTUAL };
  return structureOutcome(judgment, kind, value);
}

/** 풀어 놓은 판단 항목 하나를 맞춘다 */
function outcomeOf(
  analysis: ChartAnalysis,
  item: ChartJudgmentItem,
  value: string,
  judgment: ProfileJudgment | undefined,
): JudgmentOutcome {
  switch (item.kind) {
    case 'tenGod':
      return tenGodOutcome(analysis, item.slot, value);
    case 'hiddenStem':
    case 'twelveStage':
      return pillarValueOutcome(analysis, item, value);
    case 'stemRelation':
      return pairOutcome(analysis.stemRelations, item.positions, value);
    case 'branchRelation':
      return pairOutcome(analysis.branchRelations, item.positions, value);
    case 'branchGroup':
      return branchGroupOutcome(analysis, value);
    case 'gongmang':
      return gongmangOutcome(analysis, item.basis, value);
    case 'sinsal':
      return sinsalOutcome(analysis, item.sinsal, value);
    case 'strength':
    case 'gyeokguk':
    case 'yongsin':
    case 'huisin':
    case 'gisin':
      return structureOrUnsupported(judgment, item.kind, value);
  }
}

/**
 * 판단 항목 코드와 값을 원국 분석 결과와 맞춘다. 강약·용신·격국은 프로파일 판단(judgment)이 있어야 맞추고,
 * 없으면 UNSUPPORTED_ACTUAL로 돌려준다. 어휘에 없는 코드면 예외
 */
export function judgmentOutcome(
  analysis: ChartAnalysis,
  code: string,
  value: string,
  judgment?: ProfileJudgment,
): JudgmentOutcome {
  const item = parseChartJudgmentItem(code);
  if (item === undefined) throw new Error(`판단 항목 어휘에 없는 코드입니다: ${code}`);
  return outcomeOf(analysis, item, value, judgment);
}
