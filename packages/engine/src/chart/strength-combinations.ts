/**
 * 강약 셈의 지지 합 (T8.3, RV-033): 월지를 낀 온전한 삼합·방합이면 그 세 지지를 화신 오행으로 센다(full).
 * full-half는 월지와 왕지가 든 반합도 두 지지가 冲을 맞지 않으면 화신 오행으로 센다 (측정용, 판정자 의견이 갈림).
 * 근거: 『子平真诠』 「论用神变化」 '因会合而变化者', 『滴天髓阐微』 「方局」 '以旺支为主'·'凡会忌冲'
 * (docs/review/opinions.md RV-033, docs/tasks/T8.3-yongsin-errors.md)
 */
import {
  STEMS,
  type Branch,
  type FiveElement,
  type Stem,
  type StrengthCombinationRule,
} from '@yeoksul/knowledge';

import { stemAttributes } from '../ganji/attributes';
import { branchRelationsOf, completeBranchGroupsIn, halfCombinationOf } from '../ganji/relations';
import type { FourPillars, PillarPosition } from '../types/pillars';
import { knownPillars } from './known-pillars';

/** 지지를 화신 오행으로 바꾼 합의 종류 */
export type StrengthCombinationKind =
  'three-combination' | 'directional-combination' | 'half-combination';

/** 기둥 하나의 지지가 든 합 */
export interface StrengthCombination {
  readonly kind: StrengthCombinationKind;
  readonly element: FiveElement;
  /** 화신 오행의 양간 (강약 기여의 '판단에 쓴 천간'으로 낸다) */
  readonly stem: Stem;
}

/** 합에 든 지지와 화신 */
interface FoundCombination {
  readonly kind: StrengthCombinationKind;
  readonly element: FiveElement;
  readonly members: readonly Branch[];
}

/** 오행의 양간 */
function yangStemOf(element: FiveElement): Stem {
  const stem = STEMS.find((item) => {
    const attributes = stemAttributes(item);
    return attributes.element === element && attributes.yinYang === 'yang';
  });
  if (stem === undefined) throw new Error(`양간을 찾을 수 없습니다: ${element}`);
  return stem;
}

/** 지지가 원국의 다른 지지와 冲하는지 */
function clashedIn(branch: Branch, branches: readonly Branch[]): boolean {
  return branches.some((other) =>
    branchRelationsOf(branch, other).some((relation) => relation.kind === 'clash'),
  );
}

/** 월지와 왕지가 든 반합 가운데 두 지지 모두 冲이 없는 첫 쌍 */
function halfWithMonth(branches: readonly Branch[], month: Branch): FoundCombination | undefined {
  for (const other of branches) {
    const half = halfCombinationOf(month, other);
    const free = !clashedIn(month, branches) && !clashedIn(other, branches);
    if (half?.hasCardinal === true && free) {
      return { kind: 'half-combination', element: half.element, members: [month, other] };
    }
  }
  return undefined;
}

/** 규칙에 맞는 합 하나: 월지를 낀 온전한 삼합·방합이 먼저, full-half면 그다음 반합 */
function combinationOf(
  branches: readonly Branch[],
  month: Branch,
  rule: StrengthCombinationRule,
): FoundCombination | undefined {
  const group = completeBranchGroupsIn(branches).find((item) => item.branches.includes(month));
  if (group !== undefined) {
    return { kind: group.kind, element: group.element, members: group.branches };
  }
  return rule === 'full-half' ? halfWithMonth(branches, month) : undefined;
}

/** 강약 셈에서 화신 오행으로 셀 기둥 (규칙이 none이거나 합이 없으면 빈 표) */
export function strengthCombinationsOf(
  pillars: FourPillars,
  rule: StrengthCombinationRule,
): ReadonlyMap<PillarPosition, StrengthCombination> {
  if (rule === 'none') return new Map();
  const known = knownPillars(pillars);
  const found = combinationOf(
    known.map(([, ganji]) => ganji.branch),
    pillars.month.branch,
    rule,
  );
  if (found === undefined) return new Map();
  const combination = { kind: found.kind, element: found.element, stem: yangStemOf(found.element) };
  return new Map(
    known
      .filter(([, ganji]) => found.members.includes(ganji.branch))
      .map(([position]) => [position, combination]),
  );
}
