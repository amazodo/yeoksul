/**
 * 날 고르기 카드 조건이 쓰는 사실 (T13.3, FR-DP-03~05). 값은 엔진이 채운다.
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
  'ikhu',
  'sokse',
] as const;
export type DayStar = (typeof DAY_STARS)[number];

/** 좋은 까닭이나 꺼리는 까닭 하나: 날의 신살이나 건제 */
export const DAY_ITEMS = [...DAY_STARS, ...DAY_OFFICERS] as const;
export type DayItem = (typeof DAY_ITEMS)[number];

/** 할 일 */
export const DAY_ACTIVITIES = [
  'marriage',
  'moving',
  'opening',
  'contract',
  'travel',
  'birth',
] as const;
export type DayActivity = (typeof DAY_ACTIVITIES)[number];

/** 황도와 흑도의 열두 신, 청룡부터 (day-gods 표의 차례, T13.5) */
export const DAY_GODS = [
  'cheongnyong',
  'myeongdang',
  'cheonhyeong',
  'jujak',
  'geumgwe',
  'daedeok',
  'baekho',
  'okdang',
  'cheonroe',
  'hyeonmu',
  'samyeong',
  'gujin',
] as const;
export type DayGod = (typeof DAY_GODS)[number];

/** 시각의 까닭 (day-hours 표의 차례, T13.6) */
export const DAY_HOURS = [
  'cheoneul',
  'hourLok',
  'cheongwan',
  'bokseong',
  'huisin',
  'dayUnion',
  'dayHorse',
  'dayClash',
  'dayPunish',
  'dayHarm',
  'misfit',
  'roadVoid',
  'decadeVoid',
] as const;
export type DayHour = (typeof DAY_HOURS)[number];

/** 해와 날의 방향 (day-directions 표의 차례, T13.6). 크게 꺼리는 것부터 */
export const DAY_DIRECTIONS = [
  'yearFacing',
  'yearSeat',
  'threeSal',
  'general',
  'guest',
  'joy',
] as const;
export type DayDirection = (typeof DAY_DIRECTIONS)[number];

/** 참고 칸에 적는 설명 (T13.5) */
export const DAY_NOTES = ['weigh', 'free', 'gods', 'birth', 'sonless'] as const;
export type DayNote = (typeof DAY_NOTES)[number];

/** 날 사실 값. 카드를 고를 때 엔진이 하나씩 채운다 */
export type DaypickFacts = Readonly<Record<'day.item', DayItem> & Record<'day.note', DayNote>>;

/** 날 사실 등록부: 이름 → 값 종류 (knowledge:check가 쓴다) */
export const DAYPICK_FACTS: Readonly<Record<keyof DaypickFacts, RuleFactSpec>> = {
  'day.item': { kind: 'enum', values: DAY_ITEMS, description: '날의 신살이나 건제 하나' },
  'day.note': { kind: 'enum', values: DAY_NOTES, description: '날을 고르는 방법의 설명' },
};
