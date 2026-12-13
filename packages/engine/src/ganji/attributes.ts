import {
  getTableRows,
  type Branch,
  type FiveElement,
  type Stem,
  type YinYang,
} from '@yeoksul/knowledge';

/** 천간·지지의 음양과 오행 */
export interface GanjiAttributes {
  yinYang: YinYang;
  element: FiveElement;
}

/** 천간의 음양·오행 (heavenly-stems 테이블) */
export function stemAttributes(stem: Stem): GanjiAttributes {
  const row = getTableRows('heavenly-stems').find((item) => item.stem === stem);
  if (row === undefined) throw new Error(`천간 테이블에 없는 천간입니다: ${stem}`);
  return { yinYang: row.yinYang, element: row.element };
}

/** 지지의 음양·오행 (earthly-branches 테이블) */
export function branchAttributes(branch: Branch): GanjiAttributes {
  const row = getTableRows('earthly-branches').find((item) => item.branch === branch);
  if (row === undefined) throw new Error(`지지 테이블에 없는 지지입니다: ${branch}`);
  return { yinYang: row.yinYang, element: row.element };
}

/** 오행 테이블에서 한 행을 찾는다 */
function fiveElementRow(element: FiveElement) {
  const row = getTableRows('five-elements').find((item) => item.element === element);
  if (row === undefined) throw new Error(`오행 테이블에 없는 오행입니다: ${element}`);
  return row;
}

/** 상생: element가 낳는 오행 (예: 목 → 화) */
export function generatedElement(element: FiveElement): FiveElement {
  return fiveElementRow(element).generates;
}

/** 상극: element가 누르는 오행 (예: 목 → 토) */
export function controlledElement(element: FiveElement): FiveElement {
  return fiveElementRow(element).controls;
}
