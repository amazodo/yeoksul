import {
  getTableRows,
  type ElementRelation,
  type FiveElement,
  type Stem,
  type TenGod,
  type TenGodGroup,
  type TenGodRow,
} from '@yeoksul/knowledge';

import { controlledElement, generatedElement, stemAttributes } from './attributes';

/**
 * 일간 오행을 기준으로 다른 오행과의 관계를 판정한다 (출처: CM-D07 「십성의 분류」).
 * 같음 / 일간이 생함 / 일간이 극함 / 일간을 극함 / 일간을 생함 가운데 정확히 하나에 해당한다.
 */
export function elementRelation(
  dayElement: FiveElement,
  otherElement: FiveElement,
): ElementRelation {
  if (dayElement === otherElement) return 'same';
  if (generatedElement(dayElement) === otherElement) return 'iGenerate';
  if (controlledElement(dayElement) === otherElement) return 'iControl';
  if (controlledElement(otherElement) === dayElement) return 'controlsMe';
  if (generatedElement(otherElement) === dayElement) return 'generatesMe';
  throw new Error(`오행 관계를 판정할 수 없습니다: ${dayElement} → ${otherElement}`);
}

/**
 * 일간과 다른 천간 사이의 십신 (출처: SJ-P36 p.26~27, ten-gods 테이블).
 * 오행 관계와 음양이 같은지로 ten-gods 테이블의 한 행을 찾는다.
 */
export function tenGodOf(dayStem: Stem, otherStem: Stem): TenGodRow {
  const day = stemAttributes(dayStem);
  const other = stemAttributes(otherStem);
  const relation = elementRelation(day.element, other.element);
  const samePolarity = day.yinYang === other.yinYang;
  const row = getTableRows('ten-gods').find(
    (item) => item.relation === relation && item.samePolarity === samePolarity,
  );
  if (row === undefined) {
    throw new Error(
      `십신 테이블에 없는 조합입니다: ${relation}, 음양 같음=${String(samePolarity)}`,
    );
  }
  return row;
}

/** 십신이 속한 묶음: 비겁·식상·재성·관성·인성 (출처: CM-D07 「십성의 분류」, ten-gods 테이블) */
export function tenGodGroupOf(tenGod: TenGod): TenGodGroup {
  const row = getTableRows('ten-gods').find((item) => item.id === tenGod);
  if (row === undefined) throw new Error(`십신 테이블에 없는 십신입니다: ${tenGod}`);
  return row.group;
}

/** 일간 오행에서 본 다른 오행의 십신 묶음 (음양은 따지지 않는다, ten-gods 테이블) */
export function tenGodGroupOfElement(
  dayElement: FiveElement,
  otherElement: FiveElement,
): TenGodGroup {
  const relation = elementRelation(dayElement, otherElement);
  const row = getTableRows('ten-gods').find((item) => item.relation === relation);
  if (row === undefined) throw new Error(`십신 테이블에 없는 오행 관계입니다: ${relation}`);
  return row.group;
}
