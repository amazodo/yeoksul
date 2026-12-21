import type { BirthInput } from '@yeoksul/engine';

import { formatClock } from './time-format';

/** 입력 요약 한 줄 (예: 양력 1990년 5월 15일 14:30 · 여 · 서울특별시 종로구) */
export function describeInput(input: BirthInput): string {
  const { date, time } = input;
  const leap = date.calendar === 'lunar' && date.isLeapMonth ? '윤' : '';
  const calendar = date.calendar === 'lunar' ? '음력' : '양력';
  const day = `${String(date.year)}년 ${leap}${String(date.month)}월 ${String(date.day)}일`;
  const clock = time.known ? formatClock(time) : '시각 모름';
  const sex = input.sex === 'male' ? '남' : '여';
  return `${calendar} ${day} ${clock} · ${sex} · ${input.place.name}`;
}
