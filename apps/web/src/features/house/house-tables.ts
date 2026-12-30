/** 집 살펴보기의 표 (T15.5, T15.4에서 늘림). 화면의 재료들이 함께 쓴다 */
import type { HouseTables } from '@yeoksul/engine';
import { getHouseRows } from '@yeoksul/knowledge/house';

export const HOUSE_TABLES: HouseTables = {
  directions: getHouseRows('house-directions'),
  stars: getHouseRows('house-stars'),
  mountains: getHouseRows('house-mountains'),
  kinds: getHouseRows('house-kinds'),
  sides: getHouseRows('house-sides'),
  times: getHouseRows('house-star-times'),
  shapes: getHouseRows('house-star-shapes'),
  yearStars: getHouseRows('house-year-stars'),
};
