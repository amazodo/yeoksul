import {
  BRANCHES,
  DEFAULT_TWELVE_STAGES_VARIANT,
  getTableRows,
  TWELVE_STAGES,
  type Branch,
  type Stem,
  type TwelveStageNameRow,
  type TwelveStagesVariant,
} from '@yeoksul/knowledge';

import { itemAt, positiveModulo } from '../util/math';

/**
 * 천간이 지지를 만났을 때의 12운성 단계.
 * twelve-stages 테이블의 장생 지지에서 시작해, 순행이면 지지 순서대로·역행이면 거꾸로 한 칸씩
 * 장생 → 목욕 → … → 양으로 나아간다 (출처: SJ-P22 p.141~143, CM-D08).
 * 기본 변형은 음생양사 + 화토동궁이다.
 */
export function twelveStageOf(
  stem: Stem,
  branch: Branch,
  variant: TwelveStagesVariant = DEFAULT_TWELVE_STAGES_VARIANT,
): TwelveStageNameRow {
  const start = getTableRows('twelve-stages', variant).find((row) => row.stem === stem);
  if (start === undefined) {
    throw new Error(`12운성 테이블(${variant})에 없는 천간입니다: ${stem}`);
  }
  const distance = BRANCHES.indexOf(branch) - BRANCHES.indexOf(start.birthBranch);
  const steps = start.direction === 'forward' ? distance : -distance;
  const stageId = itemAt(TWELVE_STAGES, positiveModulo(steps, BRANCHES.length));
  const name = getTableRows('twelve-stage-names').find((row) => row.id === stageId);
  if (name === undefined) {
    throw new Error(`12운성 단계 테이블에 없는 단계입니다: ${stageId}`);
  }
  return name;
}
