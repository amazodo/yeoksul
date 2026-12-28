import { describe, expect, it } from 'vitest';

import { monthViewOf } from './daypick-view';
import { monthCalendarOf } from './month-calendar';

const TODAY = { year: 2026, month: 12, day: 28 } as const;

describe('날 고르기 달력', () => {
  it('이번 달은 지난 날에 점수가 없고 오늘을 표시한다. 1일은 화요일이다', () => {
    const month = { year: 2026, month: 12 };
    const view = monthViewOf('marriage', month, TODAY);
    const { leading, trailing, days } = monthCalendarOf(month, view, TODAY);
    expect([leading, trailing]).toEqual([2, 2]);
    expect(days).toHaveLength(31);
    expect(days.filter(({ result }) => result !== null).map(({ day }) => day)).toEqual([
      28, 29, 30, 31,
    ]);
    expect(days.filter(({ isToday }) => isToday).map(({ day }) => day)).toEqual([28]);
  });

  it('다음 달은 모든 날에 점수가 있고, 권하는 날이 목록과 같다. 오늘 표시는 없다', () => {
    const month = { year: 2027, month: 1 };
    const view = monthViewOf('moving', month, TODAY);
    const { leading, trailing, days } = monthCalendarOf(month, view, TODAY);
    expect([leading, trailing]).toEqual([5, 6]);
    expect(days.every(({ result }) => result !== null)).toBe(true);
    expect(days.filter(({ isPick }) => isPick).map(({ day }) => day)).toEqual(
      view.picks.map(({ day }) => day.date.day).sort((a, b) => a - b),
    );
    expect(days.some(({ isToday }) => isToday)).toBe(false);
  });

  it('출산은 싣지 않는 날을 비워 둔다. 2월은 28일까지다', () => {
    const month = { year: 2027, month: 2 };
    const view = monthViewOf('birth', month, TODAY);
    const { days } = monthCalendarOf(month, view, TODAY);
    expect(days).toHaveLength(28);
    expect(days.some(({ result }) => result?.grade === 'bad')).toBe(false);
    expect(days.some(({ result }) => result === null)).toBe(true);
  });
});
