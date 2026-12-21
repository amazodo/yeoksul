import type { FourPillars, Ganji, PillarPosition } from '@yeoksul/engine';
import {
  FIVE_ELEMENTS,
  getTableRows,
  type Branch,
  type FiveElement,
  type Stem,
  type YinYang,
} from '@yeoksul/knowledge';

import { CHART_COLUMN_ORDER, PILLAR_LABELS, elementLabel } from './labels';

/** 원국표 글자 한 칸 */
export interface ChartGlyph {
  readonly char: Stem | Branch;
  /** 한글 독음 (예: 갑) */
  readonly korean: string;
  readonly yinYang: YinYang;
  readonly element: FiveElement;
}

/** 원국표 한 열 (기둥 하나). 시각을 모르면 시주 칸은 null */
export interface ChartColumn {
  readonly position: PillarPosition;
  readonly label: string;
  readonly stem: ChartGlyph | null;
  readonly branch: ChartGlyph | null;
}

/** 오행 하나의 글자 수 */
export interface ElementCount {
  readonly element: FiveElement;
  readonly label: string;
  readonly count: number;
}

const STEM_ROWS = new Map(getTableRows('heavenly-stems').map((row) => [row.stem, row]));
const BRANCH_ROWS = new Map(getTableRows('earthly-branches').map((row) => [row.branch, row]));

/** 천간 한 칸 */
function stemGlyph(stem: Stem): ChartGlyph {
  const row = STEM_ROWS.get(stem);
  if (row === undefined) throw new Error(`천간 표에 없는 글자입니다: ${stem}`);
  return { char: stem, korean: row.korean, yinYang: row.yinYang, element: row.element };
}

/** 지지 한 칸 */
function branchGlyph(branch: Branch): ChartGlyph {
  const row = BRANCH_ROWS.get(branch);
  if (row === undefined) throw new Error(`지지 표에 없는 글자입니다: ${branch}`);
  return { char: branch, korean: row.korean, yinYang: row.yinYang, element: row.element };
}

/** 원국표 열: 시·일·월·연 순서 (FR-CHART-01) */
export function chartColumns(pillars: FourPillars): ChartColumn[] {
  return CHART_COLUMN_ORDER.map((position) => {
    const ganji: Ganji | null = pillars[position];
    return {
      position,
      label: PILLAR_LABELS[position],
      stem: ganji === null ? null : stemGlyph(ganji.stem),
      branch: ganji === null ? null : branchGlyph(ganji.branch),
    };
  });
}

/**
 * 오행 분포: 천간·지지 글자 수 (지장간 제외). 시각을 모르면 6글자다.
 * 지장간을 넣은 분포는 지장간 표시(FR-CHART-04)와 함께 붙인다.
 */
export function elementCounts(pillars: FourPillars): ElementCount[] {
  const glyphs = chartColumns(pillars).flatMap((column) => [column.stem, column.branch]);
  return FIVE_ELEMENTS.map((element) => ({
    element,
    label: elementLabel(element),
    count: glyphs.filter((glyph) => glyph?.element === element).length,
  }));
}
