import { BRANCHES, STEMS, type Branch } from '@yeoksul/knowledge';

import { itemAt, positiveModulo } from '../util/math';
import { ganjiAt, type Ganji } from './sexagenary';

/** 순(旬): 甲으로 시작하는 연속된 간지 10개 */
export interface Xun {
  /** 순 머리 간지 (甲子·甲戌·甲申·甲午·甲辰·甲寅 중 하나) */
  head: Ganji;
  /** 공망 두 지지 [양지, 음지] — 순 안에서 천간과 짝을 얻지 못하고 남는 지지 */
  voidBranches: readonly [Branch, Branch];
}

/**
 * 간지가 속한 순과 공망 두 지지 (순중공망).
 * 순 머리는 간지 순번에서 천간 순번만큼 거슬러 올라간 甲 간지이고, 천간 10개가 순 머리 지지부터
 * 10개 지지와 짝지어지므로 그다음 두 지지(10·11번째 다음)가 남는다.
 * 출처: DV-D29 卷三 "有支而無干曰亡 如甲子旬遁至酉而十干足所以無戌亥", CM-D11
 */
export function xunOf(ganji: Pick<Ganji, 'index'>): Xun {
  const head = ganjiAt(ganji.index - positiveModulo(ganji.index, STEMS.length));
  const headBranchIndex = BRANCHES.indexOf(head.branch);
  const branchAfter = (offset: number): Branch =>
    itemAt(BRANCHES, positiveModulo(headBranchIndex + offset, BRANCHES.length));
  return {
    head,
    voidBranches: [branchAfter(STEMS.length), branchAfter(STEMS.length + 1)],
  };
}

/** 간지의 공망 두 지지 [양지, 음지] */
export function gongmangOf(ganji: Pick<Ganji, 'index'>): readonly [Branch, Branch] {
  return xunOf(ganji).voidBranches;
}

/**
 * 기준 간지에서 볼 때 지지가 공망인지.
 * 기준 기둥은 호출하는 쪽이 고른다 (기본 학파: 일주 기준, 연주 기준 병기 — T0.9 기록).
 */
export function isGongmang(base: Pick<Ganji, 'index'>, branch: Branch): boolean {
  return gongmangOf(base).includes(branch);
}
