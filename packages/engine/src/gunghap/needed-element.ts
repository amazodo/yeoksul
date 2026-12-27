/**
 * 필요한 기운 비교 (T10.2, FR-GH-02): 상대에게 많은 오행이 내 용신을 채우는지 네 등급으로 본다.
 * 『命理探原』 卷五 「論男女合婚」(DV-D52)의 두 예(木이 세어 金이 필요함, 金이 세어 火가 필요함)를 따른다:
 * 필요한 오행(尽美) → 그것을 낳는 오행(亦佳) → 같은 방향의 나머지(较次) → 반대 방향(无取).
 * 두 예에서 无取는 언제나 반대 방향이라 방향을 먼저 본다. 그래서 신약한 사람의 용신이 인성이면
 * 인성을 낳는 관살도 일간을 누르는 쪽이라 none이다 (자문 전).
 */
import type { FiveElement } from '@yeoksul/knowledge';

import { elementDistribution } from '../chart/element-distribution';
import type { EokbuJudgment } from '../chart/special-structures';
import { generatedElement } from '../ganji/attributes';
import { tenGodGroupOfElement } from '../ganji/ten-gods';
import type { FourPillars } from '../types/pillars';

/**
 * 등급. fills: 필요한 오행 / supports: 그것을 낳는 오행 / assists: 같은 방향의 나머지 /
 * none: 채워 주는 점이 뚜렷하지 않음 (해롭다는 뜻이 아니다)
 */
export const NEEDED_ELEMENT_GRADES = ['fills', 'supports', 'assists', 'none'] as const;

export type NeededElementGrade = (typeof NEEDED_ELEMENT_GRADES)[number];

/** 상대에게 많다고 보는 최소 글자 수 (여덟 글자 기준, 자문 전) */
export const ABUNDANT_ELEMENT_COUNT = 3;

/** 오행과 글자 수 */
export interface ElementCount {
  readonly element: FiveElement;
  readonly count: number;
}

/** 상대에게 많은 오행 하나와 그 등급 */
export interface GradedElement extends ElementCount {
  readonly grade: NeededElementGrade;
}

/** 상대가 내 필요한 기운을 채우는지 */
export interface NeededElementFit {
  /** 나의 억부 용신 오행 */
  readonly needed: FiveElement;
  /** 경계(중화)라 기운 쪽 규칙으로 정한 용신인지. 문장을 더 약하게 쓴다 */
  readonly provisional: boolean;
  /** 상대에게 가장 많은 오행 (글자 수가 같으면 모두). 세 글자가 되는 오행이 없으면 빈 배열 */
  readonly abundant: readonly GradedElement[];
}

/** 일간을 돕는 쪽(비겁·인성) 오행인지. 아니면 덜어내는 쪽(식상·재성·관성) */
function helpsDayElement(dayElement: FiveElement, element: FiveElement): boolean {
  const group = tenGodGroupOfElement(dayElement, element);
  return group === 'bigeop' || group === 'inseong';
}

/** 상대에게 많은 오행이 내 용신에 얼마나 맞는지 */
export function neededElementGradeOf(
  dayElement: FiveElement,
  needed: FiveElement,
  offered: FiveElement,
): NeededElementGrade {
  if (offered === needed) return 'fills';
  if (helpsDayElement(dayElement, offered) !== helpsDayElement(dayElement, needed)) return 'none';
  return generatedElement(offered) === needed ? 'supports' : 'assists';
}

/** 여덟 글자(시각을 모르면 여섯)에서 가장 많은 오행. 세 글자가 안 되면 많다고 보지 않는다 */
export function abundantElementsOf(pillars: FourPillars): ElementCount[] {
  const counts = elementDistribution(pillars).map(({ element, surface }) => ({
    element,
    count: surface,
  }));
  const most = Math.max(...counts.map((item) => item.count));
  if (most < ABUNDANT_ELEMENT_COUNT) return [];
  return counts.filter((item) => item.count === most);
}

/**
 * 비교에 쓰는 용신: 억부로 확정한 것만. 보류(잠정 용신 포함)와 단정하지 않은 중화는 null.
 * 전왕 순세 용신(special이 있음)도 null: 원문은 센 기운을 덜거나 약한 기운을 돕는 보통 사주의 방법이다
 */
export function comparableYongsinOf(eokbu: EokbuJudgment): FiveElement | null {
  if (eokbu.status !== 'decided' || 'special' in eokbu) return null;
  return eokbu.roles.find((item) => item.role === 'yongsin')?.element ?? null;
}

/** 상대의 여덟 글자가 내 필요한 기운을 채우는지. 쓸 용신이 없으면 null */
export function neededElementFitOf(
  dayElement: FiveElement,
  eokbu: EokbuJudgment,
  partner: FourPillars,
): NeededElementFit | null {
  const needed = comparableYongsinOf(eokbu);
  if (needed === null || eokbu.status === 'held') return null;
  const abundant = abundantElementsOf(partner).map((item) => ({
    ...item,
    grade: neededElementGradeOf(dayElement, needed, item.element),
  }));
  return { needed, provisional: eokbu.provisional, abundant };
}
