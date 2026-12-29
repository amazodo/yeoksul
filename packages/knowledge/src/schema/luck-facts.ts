/**
 * 오늘의 운과 이번 달의 운(T17.2), 고른 해의 운(T17.5)이 쓰는 이름. 값은 엔진(luck/moment.ts)이 정한다.
 */

/** 하루인지 한 달인지 한 해인지 */
export const LUCK_SPANS = ['day', 'month', 'year'] as const;
export type LuckSpan = (typeof LUCK_SPANS)[number];

/** 나에게 힘이 되는지: 필요한 기운 / 꺼리는 기운 / 어느 쪽도 아니거나 비김 */
export const LUCK_TONES = ['good', 'caution', 'even'] as const;
export type LuckTone = (typeof LUCK_TONES)[number];

/** 앞(천간)과 뒤(지지)의 기운이 갈릴 때 가벼운 쪽 */
export const LUCK_SPLITS = ['front', 'back'] as const;
export type LuckSplit = (typeof LUCK_SPLITS)[number];

/** 앞뒤를 묶은 결론을 두는 길이: 대운 10년 / 세운 한 해 (T18.3) */
export const LUCK_PAIR_SPANS = ['decade', 'year'] as const;
export type LuckPairSpan = (typeof LUCK_PAIR_SPANS)[number];

/** 10년 운의 앞쪽 다섯 해를 지날 때 뒤쪽이 어떤지. 이미 뒤쪽이면 last (T18.5) */
export const LUCK_NEXTS = [...LUCK_TONES, 'last'] as const;
export type LuckNext = (typeof LUCK_NEXTS)[number];

/** 운의 지지가 원국의 지지와 만나는 모습: 합 / 충 / 형·파·해 */
export const LUCK_MEETINGS = ['join', 'clash', 'friction'] as const;
export type LuckMeetingKind = (typeof LUCK_MEETINGS)[number];

/** 만나는 자리 (원국의 네 기둥) */
export const LUCK_PLACES = ['year', 'month', 'day', 'hour'] as const;
export type LuckPlace = (typeof LUCK_PLACES)[number];

/** 한 달과 한 해를 나눠 보는 자리: 일 / 돈 / 사람 */
export const LUCK_AREAS = ['work', 'money', 'people'] as const;
export type LuckArea = (typeof LUCK_AREAS)[number];
