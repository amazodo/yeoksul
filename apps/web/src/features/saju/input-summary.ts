import type { BirthInput, BirthTimeInput } from '@yeoksul/engine';

import { DAY_PERIOD_LABELS } from '@/features/birth-form/day-periods';

import { spokenClock } from './time-format';

/** 달력 이름. 해외 출생의 음력은 한국 음력으로 바꿨음을 밝힌다 (T7.3 RV-016) */
function calendarLabel(input: BirthInput): string {
  if (input.date.calendar !== 'lunar') return '양력';
  return input.place.region === 'overseas' ? '음력(한국 음력 기준)' : '음력';
}

/** 태어난 시각 (예: 오후 2시 30분, 시각 모름, 새벽(시각 모름)) */
function timeText(time: BirthTimeInput): string {
  if (time.known) return spokenClock(time);
  return time.period === undefined ? '시각 모름' : `${DAY_PERIOD_LABELS[time.period]}(시각 모름)`;
}

/** 입력 요약 한 줄 (예: 양력 1990년 5월 15일 오후 2시 30분 · 여 · 서울특별시 종로구) */
export function describeInput(input: BirthInput): string {
  const { date, time } = input;
  const leap = date.calendar === 'lunar' && date.isLeapMonth ? '윤' : '';
  const calendar = calendarLabel(input);
  const day = `${String(date.year)}년 ${leap}${String(date.month)}월 ${String(date.day)}일`;
  const sex = input.sex === 'male' ? '남' : '여';
  return `${calendar} ${day} ${timeText(time)} · ${sex} · ${input.place.name}`;
}
