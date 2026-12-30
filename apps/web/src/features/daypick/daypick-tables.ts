import type { DaypickTables } from '@yeoksul/engine';
import { getDaypickRows } from '@yeoksul/knowledge/daypick';

/** 날 고르기 화면이 쓰는 표 */
export const DAYPICK_TABLES: DaypickTables = {
  officers: getDaypickRows('day-officers'),
  stars: getDaypickRows('day-stars'),
  activities: getDaypickRows('day-activities'),
  gods: getDaypickRows('day-gods'),
  words: getDaypickRows('day-words'),
  wishes: getDaypickRows('day-wishes'),
  hours: getDaypickRows('day-hours'),
  directions: getDaypickRows('day-directions'),
};
