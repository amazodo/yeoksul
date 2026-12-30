/**
 * 날마다의 시각과 방향 (T13.6): 시계로 적기, 할 일마다의 시각, 이사 가는 쪽의 풀이, 문장의 표현 검사.
 */
import { BRANCHES, DAY_ACTIVITIES, HOUSE_DIRECTIONS } from '@yeoksul/knowledge';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { hourRangeLabel } from '@/features/fortune/hour-and-way';

import { NO_HOUR_NOTE, WAY_CHOICES, WAY_HINT } from './day-plan';
import { monthViewOf, type MonthView } from './daypick-view';

const TODAY = { year: 2026, month: 12, day: 28 };
const FEBRUARY = { year: 2027, month: 2 };
const MARCH = { year: 2027, month: 3 };

/** 화면에 나온 모든 날 */
function allDays({ picks, others }: MonthView) {
  return [...picks, ...others.flatMap((group) => group.days)];
}

describe('시각', () => {
  it('시를 서울의 시계로 적는다', () => {
    expect(BRANCHES.map(hourRangeLabel).filter((_, index) => index % 3 === 0)).toEqual([
      '오후 11시 30분~오전 1시 30분',
      '오전 5시 30분~7시 30분',
      '오전 11시 30분~오후 1시 30분',
      '오후 5시 30분~7시 30분',
    ]);
  });

  it('출산에는 시각이 없고, 다른 일에는 때의 이름이 있다', () => {
    for (const activity of DAY_ACTIVITIES) {
      const plans = allDays(monthViewOf(activity, MARCH, TODAY)).map(({ plan }) => plan);
      expect(
        plans.every(({ label }) => (label === null) === (activity === 'birth')),
        activity,
      ).toBe(true);
      expect(
        plans.every(({ way }) => way === null),
        activity,
      ).toBe(activity !== 'moving' && activity !== 'travel');
    }
  });

  it('좋은 때가 있는 날이 열에 아홉이 넘고, 한 날에 같은 말을 되풀이하지 않는다', () => {
    for (const activity of ['marriage', 'moving', 'opening', 'contract', 'travel'] as const) {
      const plans = Array.from({ length: 12 }, (_, index) =>
        allDays(monthViewOf(activity, { year: 2027, month: index + 1 }, TODAY)),
      )
        .flat()
        .map(({ plan }) => plan);
      const withBest = plans.filter(({ hours }) => hours.some(({ kind }) => kind === 'best'));
      expect(withBest.length / plans.length, activity).toBeGreaterThan(0.9);
      const repeated = plans.filter(
        ({ hours }) => new Set(hours.map(({ text }) => text)).size < hours.length,
      );
      expect(repeated.length / plans.length, activity).toBeLessThan(0.05);
    }
  });
});

describe('이사 가는 쪽', () => {
  it('손이 와 있는 날은 10점 낮고 그 까닭을 말한다. 다른 날의 점수는 그대로다', () => {
    const plain = new Map(
      allDays(monthViewOf('moving', MARCH, TODAY)).map((view) => [view.day.date.day, view]),
    );
    const south = allDays(monthViewOf('moving', MARCH, TODAY, 'south'));
    expect(south.filter(({ day }) => day.guestInWay).length).toBeGreaterThan(3);
    for (const { day, extras, text } of south) {
      expect(extras.includes('guest')).toBe(day.guestInWay);
      expect(text.includes('손이 와 있어요')).toBe(day.guestInWay);
      if (!day.guestInWay) {
        expect(text).toBe(plain.get(day.date.day)?.text);
      }
    }
  });

  it('입춘이 든 달에는 해마다 따로 말하고, 다른 달에는 하나만 말한다', () => {
    const february = monthViewOf('moving', FEBRUARY, TODAY).ways;
    expect(february.map(({ period }) => period)).toEqual(['2월 3일까지', '2월 4일부터']);
    expect(february.map(({ text }) => text.slice(0, 5))).toEqual(['입춘 전까', '2027년']);
    expect(monthViewOf('moving', MARCH, TODAY).ways).toHaveLength(1);
    expect(monthViewOf('marriage', MARCH, TODAY, 'south').ways).toEqual([]);
  });

  it('조심하는 쪽과 걸리지 않는 쪽을 갈라 말한다 (2027 정미년)', () => {
    const textOf = (target: (typeof HOUSE_DIRECTIONS)[number]) =>
      monthViewOf('moving', MARCH, TODAY, target).ways[0]?.text ?? '';
    const blocked = HOUSE_DIRECTIONS.filter((target) => textOf(target).includes('조심하는 쪽'));
    expect(blocked).toEqual(['northeast', 'east', 'southwest', 'west']);
    expect(textOf('south')).toBe(
      '남쪽은 2027년에 걸리는 것이 없어요. 손이 겹치는 날만 비켜 가면 돼요.',
    );
  });

  it('화면의 말에 금지 표현과 한자가 없다', () => {
    const texts = [
      NO_HOUR_NOTE,
      WAY_HINT,
      ...WAY_CHOICES.map(({ label }) => label),
      ...HOUSE_DIRECTIONS.flatMap((target) =>
        monthViewOf('moving', FEBRUARY, TODAY, target).ways.map(({ text }) => text),
      ),
      ...(['moving', 'travel'] as const).flatMap((activity) =>
        allDays(monthViewOf(activity, MARCH, TODAY)).flatMap(({ plan }) => plan.way ?? []),
      ),
    ];
    for (const text of texts) {
      expect(checkSentence(text), text).toEqual([]);
      expect(text).not.toMatch(/[\u4e00-\u9fff]/u);
    }
  });
});
