import {
  DEFAULT_HIDDEN_STEMS_VARIANT,
  getTableRows,
  type Branch,
  type HiddenStem,
  type HiddenStemsVariant,
  type Stem,
  type TenGodRow,
} from '@yeoksul/knowledge';

import { tenGodOf } from './ten-gods';

/** 지지의 지장간을 사령 순서대로 돌려준다 (hidden-stems 테이블, 기본은 현대 보편표) */
export function hiddenStemsOf(
  branch: Branch,
  variant: HiddenStemsVariant = DEFAULT_HIDDEN_STEMS_VARIANT,
): readonly HiddenStem[] {
  const row = getTableRows('hidden-stems', variant).find((item) => item.branch === branch);
  if (row === undefined) {
    throw new Error(`지장간 테이블(${variant})에 없는 지지입니다: ${branch}`);
  }
  return row.stems;
}

/** 지지의 정기(본기) 천간 */
export function mainStemOf(
  branch: Branch,
  variant: HiddenStemsVariant = DEFAULT_HIDDEN_STEMS_VARIANT,
): Stem {
  const main = hiddenStemsOf(branch, variant).find((item) => item.role === 'jeonggi');
  if (main === undefined) {
    throw new Error(`지장간 테이블(${variant})에 ${branch}의 정기가 없습니다`);
  }
  return main.stem;
}

/**
 * 사령 천간: 해당 월 절입 순간부터 지난 일수(0 이상의 실수)로 지장간 가운데 사령하는 천간을 찾는다.
 * 앞 천간부터 일수를 누적해 구간을 정하고, 마지막 천간(정기)은 남은 기간을 모두 맡는다.
 * 예: 子월(壬10·癸20) — 경과 10일 미만 壬, 10일 이상 癸 (『연해자평』: 1~10일 壬, 11~30일 癸)
 */
export function saryeongStemOf(
  branch: Branch,
  elapsedDays: number,
  variant: HiddenStemsVariant = DEFAULT_HIDDEN_STEMS_VARIANT,
): HiddenStem {
  if (!Number.isFinite(elapsedDays) || elapsedDays < 0) {
    throw new RangeError(`절입 후 경과 일수는 0 이상이어야 합니다: ${String(elapsedDays)}`);
  }
  const stems = hiddenStemsOf(branch, variant);
  let boundary = 0;
  for (const [index, hidden] of stems.entries()) {
    boundary += hidden.days;
    const isLast = index === stems.length - 1;
    if (elapsedDays < boundary || isLast) return hidden;
  }
  throw new Error(`지장간 테이블(${variant})에 ${branch}의 지장간이 없습니다`);
}

/**
 * 지지의 십신: 지지 자체에는 십성이 없고 지장간에만 있으므로(CM-D07), 정기(본기) 천간으로 정한다.
 */
export function tenGodOfBranch(
  dayStem: Stem,
  branch: Branch,
  variant: HiddenStemsVariant = DEFAULT_HIDDEN_STEMS_VARIANT,
): TenGodRow {
  return tenGodOf(dayStem, mainStemOf(branch, variant));
}
