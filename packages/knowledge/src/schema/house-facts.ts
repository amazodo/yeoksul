/**
 * 집 살펴보기 카드 조건이 쓰는 사실 (T15.1·T15.5, FR-HS-02~08).
 */
import type { RuleFactSpec } from './rule-facts';

/** 집 살펴보기 카드 문서 ID (data/rules/house.yaml) */
export const HOUSE_DOCUMENT_ID = 'house';

/** 공간의 갈래: 현관, 잠자는 방, 부엌과 욕실, 거실, 집 둘레, 크기와 상태 */
export const HOUSE_AREAS = ['entrance', 'bedroom', 'water', 'living', 'around', 'shape'] as const;
export type HouseArea = (typeof HOUSE_AREAS)[number];

/** 공간마다의 점. 크기와 상태(shape)는 『宅經』의 오허오실에서, 나머지는 널리 쓰이는 풍수에서 왔다 */
export const HOUSE_ITEMS = [
  'view-wall',
  'view-mirror',
  'view-window',
  'view-toilet',
  'view-stove',
  'entry-clear',
  'entry-piled',
  'entry-dark',
  'bed-diagonal',
  'bed-line',
  'bed-hidden',
  'head-wall',
  'head-window',
  'head-toilet',
  'mirror-hidden',
  'mirror-shown',
  'stove-apart',
  'stove-touch',
  'hearth-empty',
  'hearth-full',
  'bath-center',
  'bath-side',
  'bath-dry',
  'bath-damp',
  'light-bright',
  'light-dim',
  'air-through',
  'air-stuffy',
  'sofa-wall',
  'sofa-open',
  'room-space',
  'room-full',
  'front-open',
  'front-blocked',
  'front-corner',
  'back-firm',
  'back-empty',
  'road-wrap',
  'road-straight',
  'road-noisy',
  'size-empty',
  'size-full',
  'gate-empty',
  'gate-full',
  'wall-empty',
  'wall-full',
  'yard-empty',
] as const;
export type HouseItem = (typeof HOUSE_ITEMS)[number];

/** 참고에 싣는 설명 */
export const HOUSE_NOTES = [
  'facing',
  'three-parts',
  'birth-gua',
  'head',
  'objection',
  'repair',
  'person',
] as const;
export type HouseNote = (typeof HOUSE_NOTES)[number];

/** 여덟 방향, 북쪽부터 시계 방향 */
export const HOUSE_DIRECTIONS = [
  'north',
  'northeast',
  'east',
  'southeast',
  'south',
  'southwest',
  'west',
  'northwest',
] as const;
export type HouseDirection = (typeof HOUSE_DIRECTIONS)[number];

/** 팔택의 여덟 가지 짝, 좋은 차례 */
export const HOUSE_STARS = [
  'saenggi',
  'cheonui',
  'yeonnyeon',
  'bogwi',
  'hwahae',
  'yuksal',
  'ogwi',
  'jeolmyeong',
] as const;
export type HouseStar = (typeof HOUSE_STARS)[number];

/** 집 살펴보기 사실 값 */
export type HouseFacts = Readonly<
  Record<'house.item', HouseItem> & Record<'house.note', HouseNote>
>;

/** 집 살펴보기 사실 등록부: 이름 → 값 종류 (knowledge:check가 쓴다) */
export const HOUSE_FACTS: Readonly<Record<keyof HouseFacts, RuleFactSpec>> = {
  'house.item': { kind: 'enum', values: HOUSE_ITEMS, description: '공간마다의 점' },
  'house.note': { kind: 'enum', values: HOUSE_NOTES, description: '참고에 싣는 설명' },
};
