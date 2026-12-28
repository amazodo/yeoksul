/**
 * 자미두수의 점수 (T14.5, FR-ZW-08): 명궁과 그 자리에 힘을 보태는 세 자리(재백·관록·천이)에 놓인 도움의 별과
 * 거친 별, 네 가지 변화를 센다. 옛 책에는 점수가 없다. 무게는 이 서비스가 정한 기준이다.
 */
import type { ZiweiPalace, ZiweiStar, ZiweiTransform } from '@yeoksul/knowledge';

import { fortuneScoreOf, NEUTRAL_SCORE, type FortuneScore } from '../fortune/score';
import { palaceOf, type PlacedStar, type ZiweiChart } from './chart';

/** 점수에 드는 네 자리: 나, 재물, 일, 바깥 활동 (삼방사정) */
export const ZIWEI_FOCUS_PALACES = ['ming', 'wealth', 'career', 'travel'] as const;

/** 곁에서 돕는다고 보는 별 */
export const HELPFUL_ZIWEI_STARS: readonly ZiweiStar[] = [
  'munchang',
  'mungok',
  'jwabo',
  'ubil',
  'nokjon',
  'cheonma',
];
/** 거칠거나 비어 있다고 보는 별 */
export const HARSH_ZIWEI_STARS: readonly ZiweiStar[] = [
  'gyeongyang',
  'tara',
  'jigeop',
  'cheongong',
];

/** 점수의 무게: 명궁은 다른 자리의 두 배 */
export const ZIWEI_WEIGHTS = { life: 8, other: 4 } as const;

/** 점수에 든 까닭 하나 */
export interface ZiweiScorePart {
  readonly palace: ZiweiPalace;
  readonly star: ZiweiStar;
  /** 변화가 까닭이면 그 변화, 별 자체가 까닭이면 null */
  readonly transform: ZiweiTransform | null;
  readonly points: number;
}

/** 점수와 까닭 */
export interface ZiweiScore {
  readonly result: FortuneScore;
  readonly parts: readonly ZiweiScorePart[];
}

/** 별 하나가 까닭이 되는 방향: 돕는 별 1, 거친 별 -1, 주성 0 */
function starSignOf(star: ZiweiStar): number {
  if (HELPFUL_ZIWEI_STARS.includes(star)) return 1;
  return HARSH_ZIWEI_STARS.includes(star) ? -1 : 0;
}

/** 놓인 별 하나의 까닭들: 별 자체와 붙은 변화를 따로 센다 */
function partsOfStar(palace: ZiweiPalace, { star, transform }: PlacedStar): ZiweiScorePart[] {
  const weight = palace === 'ming' ? ZIWEI_WEIGHTS.life : ZIWEI_WEIGHTS.other;
  const sign = starSignOf(star.id);
  const parts: ZiweiScorePart[] = [];
  if (sign !== 0) parts.push({ palace, star: star.id, transform: null, points: sign * weight });
  if (transform !== null) {
    const points = transform === 'gi' ? -weight : weight;
    parts.push({ palace, star: star.id, transform, points });
  }
  return parts;
}

/** 명반의 점수 */
export function scoreZiwei(chart: ZiweiChart): ZiweiScore {
  const parts = ZIWEI_FOCUS_PALACES.flatMap((id) =>
    palaceOf(chart, id).stars.flatMap((item) => partsOfStar(id, item)),
  );
  const total = parts.reduce((sum, part) => sum + part.points, NEUTRAL_SCORE);
  return { result: fortuneScoreOf(total), parts };
}
