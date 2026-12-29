/** 시각은 모르고 새벽·아침처럼 때만 아는 출생의 이름과 안내 (FR-IN-09, T18.9) */
import {
  DAY_PERIOD_HOURS,
  DAY_PERIODS,
  hourRangeOf,
  middleHourOf,
  type DayPeriod,
} from '@yeoksul/engine';

import { spokenHour } from '@/features/saju/time-format';

/** 때의 이름 */
export const DAY_PERIOD_LABELS: Readonly<Record<DayPeriod, string>> = {
  dawn: '새벽',
  morning: '아침',
  daytime: '낮',
  evening: '저녁',
  night: '밤',
};

/** 고르기 단추: 다섯 가지와 '몰라요'(빈 값) */
export const DAY_PERIOD_CHOICES = [
  ...DAY_PERIODS.map((period) => ({ value: period, label: DAY_PERIOD_LABELS[period] })),
  { value: '', label: '몰라요' },
] as const;

/** 때의 시간 (예: 오전 6시부터 오전 10시 사이) */
export function dayPeriodHours(period: DayPeriod): string {
  const { start, end } = DAY_PERIOD_HOURS[period];
  return `${spokenHour(start)}부터 ${spokenHour(end)} 사이`;
}

/** 고른 때의 안내 */
export function dayPeriodNote(period: DayPeriod | ''): string {
  return period === ''
    ? '대강이라도 알면 골라 주세요. 시주 없이 연월일 세 기둥으로 봐요.'
    : `${dayPeriodHours(period)}로 보고, 시주 없이 연월일 세 기둥으로 봐요.`;
}

/** 시각을 모를 때 세 기둥의 기준: '그날 정오', 때를 알면 '그날 오전 3시' */
export function unknownTimeBasis(period: DayPeriod | null): string {
  if (period === null) return '그날 정오';
  return `그날 ${spokenHour(middleHourOf(hourRangeOf(period)))}`;
}
