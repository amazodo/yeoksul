import type { FiveElement } from '@yeoksul/knowledge';

/** 원국표 칸 바탕 (Tailwind가 찾을 수 있게 클래스 이름을 그대로 쓴다) */
export const ELEMENT_CELL_CLASS: Readonly<Record<FiveElement, string>> = {
  wood: 'bg-element-wood',
  fire: 'bg-element-fire',
  earth: 'bg-element-earth',
  metal: 'bg-element-metal',
  water: 'bg-element-water',
};

/** 오행 분포 막대 */
export const ELEMENT_BAR_CLASS: Readonly<Record<FiveElement, string>> = {
  wood: 'bg-element-wood-strong',
  fire: 'bg-element-fire-strong',
  earth: 'bg-element-earth-strong',
  metal: 'bg-element-metal-strong',
  water: 'bg-element-water-strong',
};
