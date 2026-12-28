/**
 * 집 살펴보기 카드 조건이 쓰는 사실 (T15.1, FR-HS-02~04).
 */
import type { RuleFactSpec } from './rule-facts';

/** 집 살펴보기 카드 문서 ID (data/rules/house.yaml) */
export const HOUSE_DOCUMENT_ID = 'house';

/** 집의 빈 점(empty)과 찬 점(full). 『宅經』의 오허오실 가운데 방향과 가축을 뺀 여덟 가지 */
export const HOUSE_ITEMS = [
  'size-empty',
  'size-full',
  'gate-empty',
  'gate-full',
  'wall-empty',
  'wall-full',
  'hearth-empty',
  'yard-empty',
] as const;
export type HouseItem = (typeof HOUSE_ITEMS)[number];

/** 늘 함께 보이는 안내: 고치며 산다, 사람과 집은 서로 돕는다 */
export const HOUSE_NOTES = ['repair', 'person'] as const;
export type HouseNote = (typeof HOUSE_NOTES)[number];

/** 집 살펴보기 사실 값 */
export type HouseFacts = Readonly<
  Record<'house.item', HouseItem> & Record<'house.note', HouseNote>
>;

/** 집 살펴보기 사실 등록부: 이름 → 값 종류 (knowledge:check가 쓴다) */
export const HOUSE_FACTS: Readonly<Record<keyof HouseFacts, RuleFactSpec>> = {
  'house.item': { kind: 'enum', values: HOUSE_ITEMS, description: '집의 빈 점이나 찬 점' },
  'house.note': { kind: 'enum', values: HOUSE_NOTES, description: '늘 함께 보이는 안내' },
};
