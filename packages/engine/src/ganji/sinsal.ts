import {
  DEFAULT_YANGIN_VARIANT,
  getTableRows,
  type Branch,
  type Stem,
  type StemBranchRow,
  type YanginVariant,
} from '@yeoksul/knowledge';

import type { Ganji } from './sexagenary';

/** 삼합 기준 신살: 기준 지지가 속한 삼합 국의 역마·도화(함지)·화개 지지 */
export interface ThreeCombinationSinsal {
  yeokma: Branch;
  dohwa: Branch;
  hwagae: Branch;
}

/**
 * 천을귀인 두 지지 [양귀, 음귀] (sinsal-cheoneul-gwiin).
 * 기준 천간은 호출하는 쪽이 고른다 (기본 일간, 병기 연간 — Q6).
 */
export function cheoneulGwiinOf(stem: Stem): readonly [Branch, Branch] {
  const row = getTableRows('sinsal-cheoneul-gwiin').find((item) => item.stem === stem);
  if (row === undefined) {
    throw new Error(`천을귀인 테이블에 없는 천간입니다: ${stem}`);
  }
  return [row.yangBranch, row.yinBranch];
}

/**
 * 기준 지지가 속한 삼합 국에서 역마·도화·화개를 찾는다
 * (branch-three-combinations → sinsal-by-three-combination). 기본 기준은 일지, 병기는 연지 (Q6).
 */
export function threeCombinationSinsalOf(branch: Branch): ThreeCombinationSinsal {
  const group = getTableRows('branch-three-combinations').find((row) =>
    row.branches.includes(branch),
  );
  const row = getTableRows('sinsal-by-three-combination').find(
    (item) => item.element === group?.element,
  );
  if (row === undefined) {
    throw new Error(`삼합 기준 신살 테이블에서 찾을 수 없는 지지입니다: ${branch}`);
  }
  return { yeokma: row.yeokma, dohwa: row.dohwa, hwagae: row.hwagae };
}

/**
 * 천간의 양인 지지 (sinsal-yangin). 기본 변형(양간만)에서 음간은 양인이 없으므로 undefined.
 */
export function yanginOf(
  stem: Stem,
  variant: YanginVariant = DEFAULT_YANGIN_VARIANT,
): Branch | undefined {
  return getTableRows('sinsal-yangin', variant).find((row) => row.stem === stem)?.branch;
}

/** 간지가 표에 있는지 */
function isListedGanji(
  rows: readonly StemBranchRow[],
  ganji: Pick<Ganji, 'stem' | 'branch'>,
): boolean {
  return rows.some((row) => row.stem === ganji.stem && row.branch === ganji.branch);
}

/** 괴강 간지인지 (sinsal-goegang). 기준은 일주다 */
export function isGoegang(ganji: Pick<Ganji, 'stem' | 'branch'>): boolean {
  return isListedGanji(getTableRows('sinsal-goegang'), ganji);
}

/** 백호 간지인지 (sinsal-baekho). 네 기둥 각각에 대해 본다 */
export function isBaekho(ganji: Pick<Ganji, 'stem' | 'branch'>): boolean {
  return isListedGanji(getTableRows('sinsal-baekho'), ganji);
}

/** 지지와 원진 관계인 지지 (branch-wonjin). 기본 기준은 일지, 병기는 연지 (Q6) */
export function wonjinOf(branch: Branch): Branch {
  const row = getTableRows('branch-wonjin').find((item) => item.pair.includes(branch));
  if (row === undefined) {
    throw new Error(`원진 테이블에 없는 지지입니다: ${branch}`);
  }
  return row.pair[0] === branch ? row.pair[1] : row.pair[0];
}
