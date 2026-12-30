/**
 * 자미두수의 점수 (T14.5·T14.6, FR-ZW-08·09): 보려는 자리와 그 자리에 힘을 보태는 세 자리(삼방사정)에 놓인
 * 도움의 별과 거친 별, 네 가지 변화, 보려는 자리의 큰 별의 밝기를 센다. 옛 책에는 점수가 없다.
 * 무게는 이 서비스가 정한 기준이다.
 */
import {
  ZIWEI_PALACES,
  type ZiweiLightRow,
  type ZiweiPalace,
  type ZiweiStar,
  type ZiweiTransform,
} from '@yeoksul/knowledge';

import { fortuneScoreOf, NEUTRAL_SCORE, type FortuneScore } from '../fortune/score';
import { itemAt } from '../util/math';
import type { PlacedPalace, PlacedStar, ZiweiChart } from './chart';
import { ziweiLightOf, type ZiweiLight } from './light';

/** 점수에 드는 네 자리: 나, 재물, 일, 바깥 활동 (삼방사정) */
export const ZIWEI_FOCUS_PALACES = ['ming', 'wealth', 'career', 'travel'] as const;
/** 보려는 자리에서 네 자리까지의 칸 수. 명궁에서 재물·일·바깥 활동까지의 칸 수와 같다 */
const FRAME_STEPS = ZIWEI_FOCUS_PALACES.map((id) => ZIWEI_PALACES.indexOf(id));

/** 곁에서 돕는다고 보는 별 */
export const HELPFUL_ZIWEI_STARS: readonly ZiweiStar[] = [
  'munchang',
  'mungok',
  'jwabo',
  'ubil',
  'nokjon',
  'cheonma',
  'cheongoe',
  'cheonwol',
];
/** 거칠거나 비어 있다고 보는 별 */
export const HARSH_ZIWEI_STARS: readonly ZiweiStar[] = [
  'gyeongyang',
  'tara',
  'jigeop',
  'cheongong',
  'hwaseong',
  'yeongseong',
];

/** 점수의 무게: 보려는 자리는 다른 자리의 두 배. 큰 별의 밝기는 보려는 자리에서만 센다 */
export const ZIWEI_WEIGHTS = { life: 8, other: 4, light: 4 } as const;

/** 점수에 든 까닭 하나 */
export interface ZiweiScorePart {
  readonly palace: ZiweiPalace;
  readonly star: ZiweiStar;
  /** 변화가 까닭이면 그 변화, 아니면 null */
  readonly transform: ZiweiTransform | null;
  /** 큰 별의 밝기가 까닭이면 그 밝기, 아니면 null */
  readonly light: Exclude<ZiweiLight, 'even'> | null;
  readonly points: number;
}

/** 점수와 까닭 */
export interface ZiweiScore {
  readonly result: FortuneScore;
  readonly parts: readonly ZiweiScorePart[];
}

/** 별 하나가 까닭이 되는 방향: 돕는 별 1, 거친 별 -1, 주성 0 */
export function ziweiStarSignOf(star: ZiweiStar): number {
  if (HELPFUL_ZIWEI_STARS.includes(star)) return 1;
  return HARSH_ZIWEI_STARS.includes(star) ? -1 : 0;
}

/** 놓인 별 하나의 까닭들: 별 자체와 붙은 변화를 따로 센다 */
function partsOfStar(
  palace: ZiweiPalace,
  { star, transform }: PlacedStar,
  weight: number,
): ZiweiScorePart[] {
  const base = { palace, star: star.id, light: null } as const;
  const sign = ziweiStarSignOf(star.id);
  const parts: ZiweiScorePart[] = [];
  if (sign !== 0) parts.push({ ...base, transform: null, points: sign * weight });
  if (transform !== null) {
    parts.push({ ...base, transform, points: transform === 'gi' ? -weight : weight });
  }
  return parts;
}

/** 보려는 자리의 큰 별이 밝거나 그늘진 것 */
function lightPartsOf(
  { palace, branch, stars }: PlacedPalace,
  lights: readonly ZiweiLightRow[],
): ZiweiScorePart[] {
  return stars.flatMap(({ star }) => {
    const light = ziweiLightOf(star.id, branch, lights);
    if (light === 'even') return [];
    const points = light === 'bright' ? ZIWEI_WEIGHTS.light : -ZIWEI_WEIGHTS.light;
    return [{ palace: palace.id, star: star.id, transform: null, light, points }];
  });
}

/** 열두 궁 가운데 한 자리를 가운데에 놓고 낸 점수 */
export function scoreZiweiAt(
  palaces: readonly PlacedPalace[],
  focus: number,
  lights: readonly ZiweiLightRow[],
): ZiweiScore {
  const parts = FRAME_STEPS.flatMap((step) => {
    const palace = itemAt(palaces, (focus + step) % palaces.length);
    const weight = step === 0 ? ZIWEI_WEIGHTS.life : ZIWEI_WEIGHTS.other;
    const own = palace.stars.flatMap((item) => partsOfStar(palace.palace.id, item, weight));
    return step === 0 ? [...lightPartsOf(palace, lights), ...own] : own;
  });
  const total = parts.reduce((sum, part) => sum + part.points, NEUTRAL_SCORE);
  return { result: fortuneScoreOf(total), parts };
}

/** 명반의 점수: 명궁을 가운데에 놓는다 */
export function scoreZiwei(chart: ZiweiChart, lights: readonly ZiweiLightRow[]): ZiweiScore {
  return scoreZiweiAt(chart.palaces, 0, lights);
}
