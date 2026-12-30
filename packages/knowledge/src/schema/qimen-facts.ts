/**
 * 방향 고르기(기문둔갑) 표가 쓰는 이름 (T19.1, FR-QM-01~05).
 */

/** 여덟 문. 본디 자리를 시계 방향으로 돈 차례(休부터)가 아니라 표의 차례다 */
export const QIMEN_DOORS = [
  'rest',
  'life',
  'harm',
  'block',
  'light',
  'still',
  'fright',
  'open',
] as const;
export type QimenDoor = (typeof QIMEN_DOORS)[number];

/** 아홉 별: 蓬·芮·沖·輔·禽·心·柱·任·英 */
export const QIMEN_STARS = [
  'bong',
  'ye',
  'chung',
  'bo',
  'geum',
  'sim',
  'ju',
  'im',
  'yeong',
] as const;

/** 여덟 신, 直符부터 도는 차례 */
export const QIMEN_SPIRITS = [
  'chief',
  'snake',
  'moon',
  'union',
  'tiger',
  'dark',
  'ground',
  'sky',
] as const;

/** 세 기: 乙·丙·丁 */
export const QIMEN_WONDERS = ['sun', 'moon', 'star'] as const;

/** 때 전체에 걸리는 것: 伏吟·反吟·五不遇時·時干入墓 */
export const QIMEN_HOURS = ['still', 'turned', 'clash', 'tomb'] as const;
export type QimenHour = (typeof QIMEN_HOURS)[number];

/** 하늘 판과 땅 판의 천간이 겹치는 모양 */
export const QIMEN_PAIRS = [
  'return',
  'nest',
  'flee',
  'wild',
  'twist',
  'sink',
  'wall',
  'scold',
  'narrow',
  'press',
] as const;

/** 할 일 */
export const QIMEN_PURPOSES = [
  'work',
  'meet',
  'money',
  'show',
  'travel',
  'collect',
  'retreat',
] as const;
export type QimenPurpose = (typeof QIMEN_PURPOSES)[number];
