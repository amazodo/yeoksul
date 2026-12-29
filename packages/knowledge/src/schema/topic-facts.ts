import { FIVE_ELEMENTS, STRENGTH_LEVELS } from './constants';

/**
 * 주제의 기본 풀이가 쓰는 이름 (T17.5). 값은 엔진(interpret/topic-base.ts)이 정한다.
 */

/** 재성(재물의 기운)이 겉 글자에 얼마나 있는지: 없음 / 하나나 둘 / 셋 이상 */
export const WEALTH_AMOUNTS = ['none', 'some', 'many'] as const;
export type WealthAmount = (typeof WEALTH_AMOUNTS)[number];

/** 건강 관리의 갈래: 두드러진 오행, 크게 앞서는 것이 없으면 even */
export const HEALTH_PATTERNS = [...FIVE_ELEMENTS, 'even'] as const;
export type HealthPattern = (typeof HEALTH_PATTERNS)[number];

/** 한눈에 보기의 내 힘 (T18.5): 강약 셋, 한 기운이 크게 모인 짜임이면 special */
export const SELF_POWERS = [...STRENGTH_LEVELS, 'special'] as const;
export type SelfPower = (typeof SELF_POWERS)[number];

/**
 * 자리를 옮길 때의 말 (topic-career-moves, T18.6): 고른 해가 힘이 되는 해인지(good) 어느 쪽도 아닌지(even),
 * 첫 해인지 뒤의 해인지, 역할을 정하기 어려운 사주(open), 세 해가 모두 부담(hold), 일터의 자리와 충하는 해(shaken)
 */
export const CAREER_CUES = [
  'good-first',
  'good-later',
  'even-first',
  'even-later',
  'open',
  'hold',
  'shaken-then',
  'shaken-apart',
] as const;
export type CareerCue = (typeof CAREER_CUES)[number];
