/**
 * 자미두수 카드 조건이 쓰는 사실 (T14.3, FR-ZW-04~06)과 명반의 이름들.
 */
import type { RuleFactSpec } from './rule-facts';

/** 자미두수 카드 문서 ID (data/rules/ziwei.yaml) */
export const ZIWEI_DOCUMENT_ID = 'ziwei';

/** 12궁, 명궁부터 거꾸로 도는 차례 */
export const ZIWEI_PALACES = [
  'ming',
  'brothers',
  'spouse',
  'children',
  'wealth',
  'health',
  'travel',
  'friends',
  'career',
  'property',
  'fortune',
  'parents',
] as const;
export type ZiweiPalace = (typeof ZIWEI_PALACES)[number];

/** 별: 주성 열넷과 보조성 열넷 (ziwei-stars 표의 차례) */
export const ZIWEI_STARS = [
  'jami',
  'cheongi',
  'taeyang',
  'mugok',
  'cheondong',
  'yeomjeong',
  'cheonbu',
  'taeeum',
  'tamrang',
  'geomun',
  'cheonsang',
  'cheonryang',
  'chilsal',
  'pagun',
  'munchang',
  'mungok',
  'jwabo',
  'ubil',
  'nokjon',
  'gyeongyang',
  'tara',
  'cheonma',
  'jigeop',
  'cheongong',
  'cheongoe',
  'cheonwol',
  'hwaseong',
  'yeongseong',
] as const;
export type ZiweiStar = (typeof ZIWEI_STARS)[number];

/** 사화: 화록·화권·화과·화기 */
export const ZIWEI_TRANSFORMS = ['nok', 'gwon', 'gwa', 'gi'] as const;
export type ZiweiTransform = (typeof ZIWEI_TRANSFORMS)[number];

/** 별을 놓는 기준 */
export const ZIWEI_BASES = [
  'jami',
  'cheonbu',
  'nokjon',
  'yeokma',
  'goe',
  'wol',
  'fire',
  'bell',
  'hour',
  'month',
] as const;
export type ZiweiBase = (typeof ZIWEI_BASES)[number];

/** 별과 상관없는 안내: 명궁에 주성이 없음, 신궁, 읽는 법 */
export const ZIWEI_NOTES = ['empty', 'body', 'method'] as const;
export type ZiweiNote = (typeof ZIWEI_NOTES)[number];

/** 자미두수 사실 값 */
export type ZiweiFacts = Readonly<
  Record<'ziwei.star', ZiweiStar> &
    Record<'ziwei.transform', ZiweiTransform> &
    Record<'ziwei.note', ZiweiNote>
>;

/** 자미두수 사실 등록부: 이름 → 값 종류 (knowledge:check가 쓴다) */
export const ZIWEI_FACTS: Readonly<Record<keyof ZiweiFacts, RuleFactSpec>> = {
  'ziwei.star': { kind: 'enum', values: ZIWEI_STARS, description: '풀이할 별' },
  'ziwei.transform': { kind: 'enum', values: ZIWEI_TRANSFORMS, description: '풀이할 사화' },
  'ziwei.note': { kind: 'enum', values: ZIWEI_NOTES, description: '별과 상관없는 안내' },
};
