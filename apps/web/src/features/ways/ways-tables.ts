/** 방향 고르기의 표 (T19.1). 화면의 재료들이 함께 쓴다 */
import type { QimenTables } from '@yeoksul/engine';
import { getQimenRows } from '@yeoksul/knowledge/qimen';

export const WAYS_TABLES: QimenTables = {
  terms: getQimenRows('qimen-terms'),
  doors: getQimenRows('qimen-doors'),
  stars: getQimenRows('qimen-stars'),
  spirits: getQimenRows('qimen-spirits'),
  wonders: getQimenRows('qimen-wonders'),
  pairs: getQimenRows('qimen-pairs'),
  hours: getQimenRows('qimen-hours'),
  purposes: getQimenRows('qimen-purposes'),
};
