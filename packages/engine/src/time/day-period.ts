/**
 * 시각은 모르고 새벽·아침처럼 때만 아는 출생 (FR-IN-09, T18.9). 시주는 비우되, 그 때의 가운데 시각으로
 * 나머지 세 기둥을 정하고 그 때 안에서 달라질 수 있는 것만 알린다. 시간대는 이 서비스가 정했다.
 */

/** 하루의 때 */
export const DAY_PERIODS = ['dawn', 'morning', 'daytime', 'evening', 'night'] as const;
export type DayPeriod = (typeof DAY_PERIODS)[number];

/** 현지 시계의 시작 시와 끝 시 (끝은 넣지 않는다. 24는 다음 날 0시) */
export interface HourRange {
  readonly start: number;
  readonly end: number;
}

/** 때마다의 시간. 자정부터는 날짜가 바뀐 뒤라 새벽에 넣는다 */
export const DAY_PERIOD_HOURS: Readonly<Record<DayPeriod, HourRange>> = {
  dawn: { start: 0, end: 6 },
  morning: { start: 6, end: 10 },
  daytime: { start: 10, end: 17 },
  evening: { start: 17, end: 20 },
  night: { start: 20, end: 24 },
};

/** 때도 모르면 하루 전체. 가운데가 정오다 */
const WHOLE_DAY: HourRange = { start: 0, end: 24 };
const HALF = 2;

/** 태어났을 수 있는 시간 */
export function hourRangeOf(period: DayPeriod | undefined): HourRange {
  return period === undefined ? WHOLE_DAY : DAY_PERIOD_HOURS[period];
}

/** 대표로 삼는 시각: 가운데 시 (반 시간은 버린다. 하루 전체는 정오) */
export function middleHourOf({ start, end }: HourRange): number {
  return Math.floor((start + end) / HALF);
}
