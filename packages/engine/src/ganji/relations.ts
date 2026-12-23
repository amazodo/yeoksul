import {
  DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
  getTableRows,
  type Branch,
  type BranchDestructionsVariant,
  type BranchPunishmentRow,
  type FiveElement,
  type PunishmentGroup,
  type Stem,
} from '@yeoksul/knowledge';

/** 두 천간 사이의 관계: 합(합화 오행 포함)·충 */
export type StemRelation = { kind: 'combination'; element: FiveElement } | { kind: 'clash' };

/**
 * 형의 방향 (첫째 지지 a, 둘째 지지 b 기준)
 * a-to-b: a가 b를 형함 / b-to-a: b가 a를 형함 / mutual: 서로 형함(子卯) / self: 같은 지지의 자형
 */
export type PunishmentDirection = 'a-to-b' | 'b-to-a' | 'mutual' | 'self';

/**
 * 두 지지 사이의 관계: 육합·반합·충·형·파·해·원진.
 * 반합은 같은 삼합의 두 지지 (hasCardinal: 왕지 子午卯酉가 끼었는지, T2.2)
 */
export type BranchRelation =
  | { kind: 'six-combination'; element: FiveElement }
  | { kind: 'half-combination'; element: FiveElement; hasCardinal: boolean }
  | { kind: 'clash' }
  | { kind: 'punishment'; group: PunishmentGroup; direction: PunishmentDirection }
  | { kind: 'destruction' }
  | { kind: 'harm' }
  | { kind: 'wonjin' };

/** 세 지지가 모두 있어야 성립하는 묶음: 삼합(생·왕·묘 순)·방합(계절 순) */
export interface BranchGroup {
  kind: 'three-combination' | 'directional-combination';
  branches: readonly [Branch, Branch, Branch];
  element: FiveElement;
}

/** 순서 없는 쌍이 두 글자로 이루어졌는지 */
function isPairOf<T>(pair: readonly [T, T], a: T, b: T): boolean {
  return (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a);
}

/**
 * 두 천간 사이의 합·충 (stem-combinations, stem-clashes).
 * 합화가 실제로 성립하는지(월령 등)는 판단하지 않고 합화 오행만 알려 준다.
 */
export function stemRelationsOf(a: Stem, b: Stem): StemRelation[] {
  const relations: StemRelation[] = [];
  const combination = getTableRows('stem-combinations').find((row) => isPairOf(row.pair, a, b));
  if (combination !== undefined) {
    relations.push({ kind: 'combination', element: combination.element });
  }
  if (getTableRows('stem-clashes').some((row) => isPairOf(row.pair, a, b))) {
    relations.push({ kind: 'clash' });
  }
  return relations;
}

/** 형 테이블에서 찾은 두 방향의 행으로 방향을 정한다 */
function punishmentDirectionOf(
  forward: BranchPunishmentRow | undefined,
  backward: BranchPunishmentRow | undefined,
  isSelf: boolean,
): PunishmentDirection {
  if (isSelf) return 'self';
  if (forward !== undefined && backward !== undefined) return 'mutual';
  return forward === undefined ? 'b-to-a' : 'a-to-b';
}

/** 두 지지 사이의 형 (branch-punishments). 없으면 undefined */
function punishmentBetween(a: Branch, b: Branch): BranchRelation | undefined {
  const rows = getTableRows('branch-punishments');
  const forward = rows.find((row) => row.from === a && row.to === b);
  const backward = rows.find((row) => row.from === b && row.to === a);
  const found = forward ?? backward;
  if (found === undefined) return undefined;
  const direction = punishmentDirectionOf(forward, backward, a === b);
  return { kind: 'punishment', group: found.group, direction };
}

/** 쌍 하나로 정해지는 지지 관계 테이블에 두 지지의 쌍이 있는지 */
function hasBranchPair(
  id: 'branch-clashes' | 'branch-harms' | 'branch-wonjin',
  a: Branch,
  b: Branch,
): boolean {
  return getTableRows(id).some((row) => isPairOf(row.pair, a, b));
}

/** 삼합 행(생지·왕지·묘지 순)에서 왕지의 자리 */
const CARDINAL_INDEX = 1;

/** 반합 관계 */
export type HalfCombination = Extract<BranchRelation, { kind: 'half-combination' }>;

/**
 * 같은 삼합에 드는 서로 다른 두 지지면 반합 (T2.2). 오행은 그 삼합의 오행.
 * 왕지가 없는 쌍(생지+묘지, 예: 巳丑)도 넣는다 — 『淵海子平大全』 「論食神」이 丑巳를 合起金局이라 했다.
 * 세 지지가 다 있으면 삼합이므로, 원국 분석은 그 쌍의 반합을 빼고 삼합으로만 본다.
 */
export function halfCombinationOf(a: Branch, b: Branch): HalfCombination | undefined {
  if (a === b) return undefined;
  const row = getTableRows('branch-three-combinations').find(
    (item) => item.branches.includes(a) && item.branches.includes(b),
  );
  if (row === undefined) return undefined;
  const cardinal = row.branches[CARDINAL_INDEX];
  return {
    kind: 'half-combination',
    element: row.element,
    hasCardinal: a === cardinal || b === cardinal,
  };
}

/**
 * 두 지지 사이의 관계를 육합·반합·충·형·파·해·원진 순서로 모두 돌려준다.
 * 같은 지지끼리는 자형만 해당한다. 파는 학파 변형을 고를 수 있다 (기본: 현대 통용 6쌍).
 */
export function branchRelationsOf(
  a: Branch,
  b: Branch,
  destructionVariant: BranchDestructionsVariant = DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
): BranchRelation[] {
  const relations: BranchRelation[] = [];
  const combination = getTableRows('branch-six-combinations').find((row) =>
    isPairOf(row.pair, a, b),
  );
  if (combination !== undefined) {
    relations.push({ kind: 'six-combination', element: combination.element });
  }
  const half = halfCombinationOf(a, b);
  if (half !== undefined) relations.push(half);
  if (hasBranchPair('branch-clashes', a, b)) relations.push({ kind: 'clash' });
  const punishment = punishmentBetween(a, b);
  if (punishment !== undefined) relations.push(punishment);
  const destructions = getTableRows('branch-destructions', destructionVariant);
  if (destructions.some((row) => isPairOf(row.pair, a, b))) relations.push({ kind: 'destruction' });
  if (hasBranchPair('branch-harms', a, b)) relations.push({ kind: 'harm' });
  if (hasBranchPair('branch-wonjin', a, b)) relations.push({ kind: 'wonjin' });
  return relations;
}

/** 묶음 행에서 지지와 오행만 골라낸다 */
function pickGroup(row: {
  branches: readonly [Branch, Branch, Branch];
  element: FiveElement;
}): Pick<BranchGroup, 'branches' | 'element'> {
  return { branches: row.branches, element: row.element };
}

/**
 * 주어진 지지들 안에 세 글자가 모두 갖춰진 삼합·방합을 찾는다.
 * 두 글자만 있는 반합은 branchRelationsOf가 쌍 관계로 알려 준다 (T2.2).
 */
export function completeBranchGroupsIn(branches: readonly Branch[]): BranchGroup[] {
  const present = new Set(branches);
  const isComplete = (members: readonly Branch[]): boolean =>
    members.every((member) => present.has(member));
  const threeCombinations = getTableRows('branch-three-combinations')
    .filter((row) => isComplete(row.branches))
    .map((row): BranchGroup => ({ kind: 'three-combination', ...pickGroup(row) }));
  const directionalCombinations = getTableRows('branch-directional-combinations')
    .filter((row) => isComplete(row.branches))
    .map((row): BranchGroup => ({ kind: 'directional-combination', ...pickGroup(row) }));
  return [...threeCombinations, ...directionalCombinations];
}
