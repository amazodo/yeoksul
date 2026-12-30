import type { HouseDirection } from '@yeoksul/knowledge';

/** 방위판의 아홉 칸: 북쪽을 위에 둔 세 줄 세 칸. 가운데(null)는 우리 집이다 */
export const PLATE_ORDER: readonly (HouseDirection | null)[] = [
  'northwest',
  'north',
  'northeast',
  'west',
  null,
  'east',
  'southwest',
  'south',
  'southeast',
];
