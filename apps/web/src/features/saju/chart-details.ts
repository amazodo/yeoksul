import type { ChartAnalysis, PillarAnalysis, PillarPosition } from '@yeoksul/engine';

import { stageLabel, tenGodLabel } from './reading';

/** 전문가 원국표에 덧붙이는 줄 하나 (PRD 4.8: 십신·지장간·12운성은 전문가 모드) */
export interface ChartDetailRow {
  readonly id: 'stem-ten-god' | 'branch-ten-god' | 'hidden-stems' | 'twelve-stage';
  readonly label: string;
  /** 한자로 보여 줄 줄인지 (지장간) */
  readonly hanja: boolean;
  /** 기둥별 칸 글자. 시각을 모르는 시주는 없다 */
  readonly cells: ReadonlyMap<PillarPosition, string>;
}

/** 아는 기둥마다 칸 글자를 만든다 */
function detailRow(
  analysis: ChartAnalysis,
  id: ChartDetailRow['id'],
  label: string,
  cell: (pillar: PillarAnalysis) => string,
): ChartDetailRow {
  const cells = new Map(analysis.pillars.map((pillar) => [pillar.position, cell(pillar)] as const));
  return { id, label, hanja: id === 'hidden-stems', cells };
}

/** 천간 위 줄: 천간의 십신 (일간 칸은 '일간') */
export function stemDetailRows(analysis: ChartAnalysis): ChartDetailRow[] {
  return [
    detailRow(analysis, 'stem-ten-god', '십신', (pillar) =>
      pillar.stemTenGod === null ? '일간' : tenGodLabel(pillar.stemTenGod),
    ),
  ];
}

/** 지지 아래 줄: 지지의 십신(정기 기준), 지장간(여기·중기·정기 순), 일간 기준 12운성 */
export function branchDetailRows(analysis: ChartAnalysis): ChartDetailRow[] {
  return [
    detailRow(analysis, 'branch-ten-god', '십신', (pillar) => tenGodLabel(pillar.branchTenGod)),
    detailRow(analysis, 'hidden-stems', '지장간', (pillar) =>
      pillar.hiddenStems.map((hidden) => hidden.stem).join(''),
    ),
    detailRow(analysis, 'twelve-stage', '12운성', (pillar) => stageLabel(pillar.twelveStage)),
  ];
}
