/**
 * 날 고르기 카드 조건이 쓰는 사실 (T13.3, FR-DP-03~05). 값은 엔진의 dayFacts가 채운다.
 */
import type { RuleFactSpec } from './rule-facts';

/** 날 고르기 카드 문서 ID (data/rules/daypick.yaml) */
export const DAYPICK_DOCUMENT_ID = 'daypick';

/** 건제십이신, 建부터 */
export const DAY_OFFICERS = [
  'geon',
  'je',
  'man',
  'pyeong',
  'jeong',
  'jip',
  'pa',
  'wi',
  'seong',
  'su',
  'gae',
  'pye',
] as const;
export type DayOfficer = (typeof DAY_OFFICERS)[number];

/** 날의 신살 (day-stars 표의 차례) */
export const DAY_STARS = [
  'cheondeok',
  'woldeok',
  'cheondeokhap',
  'woldeokhap',
  'cheonsa',
  'woleun',
  'sasang',
  'sideok',
  'minil',
  'yeokma',
  'cheonma',
  'samhap',
  'yukhap',
  'ohap',
  'bujang',
  'wolpa',
  'geopsal',
  'jaesal',
  'wolsal',
  'wolhyeong',
  'wolhae',
  'wolyeom',
  'yeomdae',
  'daesi',
  'cheolli',
  'somo',
  'samo',
  'sapye',
  'sagi',
  'sagung',
  'omyo',
  'ori',
  'paljeon',
  'gugong',
  'cheonjeok',
  'wangmang',
  'gwigi',
  'haeil',
  'sail',
] as const;
export type DayStar = (typeof DAY_STARS)[number];

/** 좋은 까닭이나 꺼리는 까닭 하나: 날의 신살이나 건제 */
export const DAY_ITEMS = [...DAY_STARS, ...DAY_OFFICERS] as const;
export type DayItem = (typeof DAY_ITEMS)[number];

/** 할 일 */
export const DAY_ACTIVITIES = ['marriage', 'moving', 'opening', 'contract', 'travel'] as const;
export type DayActivity = (typeof DAY_ACTIVITIES)[number];

/** 날의 갈래. good: 좋은 까닭만, plain: 까닭 없음, mixed: 둘 다, avoid: 꺼리는 까닭만 */
export const DAY_GROUPS = ['good', 'plain', 'mixed', 'avoid'] as const;
export type DayGroup = (typeof DAY_GROUPS)[number];

/** 날 사실 값 (엔진의 dayFacts가 채운다) */
export type DaypickFacts = Readonly<
  Record<'day.item', DayItem> & Record<'day.group', DayGroup> & Record<'day.sonless', boolean>
>;

/** 날 사실 등록부: 이름 → 값 종류 (knowledge:check가 쓴다) */
export const DAYPICK_FACTS: Readonly<Record<keyof DaypickFacts, RuleFactSpec>> = {
  'day.item': { kind: 'enum', values: DAY_ITEMS, description: '날의 신살이나 건제 하나' },
  'day.group': { kind: 'enum', values: DAY_GROUPS, description: '까닭으로 나눈 날의 갈래' },
  'day.sonless': { kind: 'boolean', description: '음력 끝자리가 9나 0인 날인지' },
};
