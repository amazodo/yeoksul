/**
 * 신살 2군 산출 (Q6, T2.3). 표는 지식 데이터에서 읽고, 기준 글자는 호출하는 쪽이 고른다.
 * 2군은 전문가 모드 '전체 신살'에서만 보이는 참고 정보다 (FR-CHART-08).
 */
import {
  getTableRows,
  type Branch,
  type ExtendedSinsalId,
  type Stem,
  type StemBranchRow,
  type TwelveSpiritPosition,
  type TwelveSpiritsRow,
} from '@yeoksul/knowledge';

import type { Ganji } from './sexagenary';

/** 12신살 열두 자리 (겁살 → 화개 순). 년살은 도화, 역마·화개는 1군과 같은 자리다 */
export type TwelveSpirits = Pick<TwelveSpiritsRow, TwelveSpiritPosition>;

/** 12신살 가운데 2군에 드는 9종 (년살·역마·화개는 1군 도화·역마·화개로 보인다) */
export const TWELVE_SPIRIT_KINDS = [
  'geopsal',
  'jaesal',
  'cheonsal',
  'jisal',
  'wolsal',
  'mangsin',
  'jangseong',
  'banan',
  'yukhae',
] as const satisfies readonly (keyof TwelveSpirits & ExtendedSinsalId)[];

/** 천덕귀인 자리: 천간이거나, 子卯午酉월이면 지지 */
export type CheondeokTarget =
  | { readonly slot: 'stem'; readonly stem: Stem }
  | { readonly slot: 'branch'; readonly branch: Branch };

/** 지지가 속한 삼합 국의 오행 */
function threeCombinationElementOf(branch: Branch): string | undefined {
  return getTableRows('branch-three-combinations').find((row) => row.branches.includes(branch))
    ?.element;
}

/**
 * 기준 지지가 속한 삼합 국의 12신살 (sinsal-twelve-spirits).
 * 기본 기준은 일지, 병기는 연지 (Q6, SJ-P07: 고법 연지 → 신법 네 지지).
 */
export function twelveSpiritsOf(branch: Branch): TwelveSpirits {
  const element = threeCombinationElementOf(branch);
  const row = getTableRows('sinsal-twelve-spirits').find((item) => item.element === element);
  if (row === undefined) throw new Error(`12신살 테이블에서 찾을 수 없는 지지입니다: ${branch}`);
  return row;
}

/** 기준 지지가 속한 방합의 고진·과숙 (sinsal-gojin-gwasuk). 기본 일지, 병기 연지 */
export function gojinGwasukOf(branch: Branch): { gojin: Branch; gwasuk: Branch } {
  const group = getTableRows('branch-directional-combinations').find((row) =>
    row.branches.includes(branch),
  );
  const row = getTableRows('sinsal-gojin-gwasuk').find((item) => item.element === group?.element);
  if (row === undefined) throw new Error(`고진·과숙 테이블에서 찾을 수 없는 지지입니다: ${branch}`);
  return { gojin: row.gojin, gwasuk: row.gwasuk };
}

/** 월지의 천덕귀인 (sinsal-cheondeok) */
export function cheondeokOf(monthBranch: Branch): CheondeokTarget {
  const row = getTableRows('sinsal-cheondeok').find((item) => item.monthBranch === monthBranch);
  if (row?.stem !== undefined) return { slot: 'stem', stem: row.stem };
  if (row?.branch !== undefined) return { slot: 'branch', branch: row.branch };
  throw new Error(`천덕 테이블에 없는 월지입니다: ${monthBranch}`);
}

/** 월지가 속한 삼합 국의 월덕귀인 천간 (sinsal-woldeok) */
export function woldeokOf(monthBranch: Branch): Stem {
  const element = threeCombinationElementOf(monthBranch);
  const row = getTableRows('sinsal-woldeok').find((item) => item.element === element);
  if (row === undefined) throw new Error(`월덕 테이블에서 찾을 수 없는 월지입니다: ${monthBranch}`);
  return row.stem;
}

/** 천간 → 지지 표에서 찾는다 */
function branchForStem(rows: readonly StemBranchRow[], stem: Stem, label: string): Branch {
  const row = rows.find((item) => item.stem === stem);
  if (row === undefined) throw new Error(`${label} 테이블에 없는 천간입니다: ${stem}`);
  return row.branch;
}

/** 문창귀인 지지 (sinsal-munchang). 기본 일간, 병기 연간. 辛은 子 (다른 견해 戌) */
export function munchangOf(stem: Stem): Branch {
  return branchForStem(getTableRows('sinsal-munchang'), stem, '문창');
}

/** 금여록 지지 (sinsal-geumyeo). 기본 일간, 병기 연간 */
export function geumyeoOf(stem: Stem): Branch {
  return branchForStem(getTableRows('sinsal-geumyeo'), stem, '금여');
}

/** 지지와 귀문관 짝인 지지 (sinsal-gwimungwan). 기본 일지, 병기 연지 */
export function gwimungwanOf(branch: Branch): Branch {
  const row = getTableRows('sinsal-gwimungwan').find((item) => item.pair.includes(branch));
  if (row === undefined) throw new Error(`귀문관 테이블에 없는 지지입니다: ${branch}`);
  return row.pair[0] === branch ? row.pair[1] : row.pair[0];
}

/** 간지가 표에 있는지 */
function listed(rows: readonly StemBranchRow[], ganji: Pick<Ganji, 'stem' | 'branch'>): boolean {
  return rows.some((row) => row.stem === ganji.stem && row.branch === ganji.branch);
}

/** 음착양차 일주인지 (sinsal-eumchak-yangcha) */
export function isEumchakYangcha(ganji: Pick<Ganji, 'stem' | 'branch'>): boolean {
  return listed(getTableRows('sinsal-eumchak-yangcha'), ganji);
}

/** 십악대패 일주인지 (sinsal-sibak-daepae): 일간의 녹이 그 순의 공망에 드는 날 */
export function isSibakDaepae(ganji: Pick<Ganji, 'stem' | 'branch'>): boolean {
  return listed(getTableRows('sinsal-sibak-daepae'), ganji);
}
