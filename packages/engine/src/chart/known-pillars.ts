/** 원국 분석에서 함께 쓰는 기둥 도우미 (1군 analyze.ts, 2군 extended-sinsal.ts) */
import type { Branch, Stem } from '@yeoksul/knowledge';

import type { Ganji } from '../ganji/sexagenary';
import { PILLAR_POSITIONS, type FourPillars, type PillarPosition } from '../types/pillars';
import type { AnalysisBasis, SinsalFound, SinsalSlot } from './analyze';

/** 아는 기둥 [위치, 간지] (연·월·일·시 순) */
export type KnownPillar = readonly [PillarPosition, Ganji];

/** 시각을 모르면 시주를 뺀 기둥 목록 */
export function knownPillars(pillars: FourPillars): KnownPillar[] {
  return PILLAR_POSITIONS.flatMap((position) => {
    const ganji = pillars[position];
    return ganji === null ? [] : [[position, ganji] as const];
  });
}

/** 기준 기둥 말고, 지지가 목록에 든 기둥 */
export function positionsWithBranch(
  known: readonly KnownPillar[],
  branches: readonly Branch[],
  except?: PillarPosition,
): PillarPosition[] {
  return known
    .filter(([position, ganji]) => position !== except && branches.includes(ganji.branch))
    .map(([position]) => position);
}

/** 천간이 같은 기둥 */
export function positionsWithStem(known: readonly KnownPillar[], stem: Stem): PillarPosition[] {
  return known.filter(([, ganji]) => ganji.stem === stem).map(([position]) => position);
}

/** 결과에 넣을 신살 (붙은 기둥이 있을 때만) */
export function found<K extends string>(
  kind: K,
  basis: AnalysisBasis,
  positions: PillarPosition[],
  slot: SinsalSlot = 'branch',
): SinsalFound<K>[] {
  return positions.length === 0 ? [] : [{ kind, basis, slot, positions }];
}
