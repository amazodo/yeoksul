/**
 * 날 고르기 화면의 재료 (T13.4·T13.5): 달 옮기기, 이번 달은 오늘부터, 권하는 날, 참고, 문장의 표현 검사.
 */
import { DAY_ACTIVITIES } from '@yeoksul/knowledge';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import {
  BIRTH_NOTE,
  calendarLabel,
  DAYPICK_CAUTION,
  daypickReferenceOf,
  dateLabel,
  monthAfter,
  monthViewOf,
  NO_GOOD_DAY_NOTE,
  type MonthView,
} from './daypick-view';
import { koreaDayNumberOf } from './use-korea-today';

const TODAY = { year: 2026, month: 2, day: 4 };
const JANUARY = { year: 2027, month: 1 };

/** 화면에 나온 모든 날 */
function allDays({ picks, others }: MonthView) {
  return [...picks, ...others.flatMap((group) => group.days)];
}

describe('달과 날', () => {
  it('해가 바뀌어도 달을 옮긴다', () => {
    expect(monthAfter({ year: 2026, month: 12 }, 0)).toEqual({ year: 2026, month: 12 });
    expect(monthAfter({ year: 2026, month: 12 }, 1)).toEqual({ year: 2027, month: 1 });
    expect(monthAfter({ year: 2026, month: 12 }, 24)).toEqual({ year: 2028, month: 12 });
  });

  it('한국 날짜는 UTC 15시에 바뀐다', () => {
    const before = koreaDayNumberOf(Date.UTC(2026, 1, 3, 14, 59));
    expect(koreaDayNumberOf(Date.UTC(2026, 1, 3, 15, 0)) - before).toBe(1);
  });

  it('이번 달은 오늘부터, 다른 달은 1일부터 모든 날이 한 번씩 나온다', () => {
    expect(allDays(monthViewOf('moving', TODAY, TODAY))).toHaveLength(25);
    const march = allDays(monthViewOf('moving', { year: 2026, month: 3 }, TODAY));
    expect(new Set(march.map(({ day }) => day.date.day)).size).toBe(31);
    expect(march).toHaveLength(31);
  });

  it('날짜와 달력 이름을 한글로 적는다', () => {
    const today = allDays(monthViewOf('moving', TODAY, TODAY)).find(
      ({ day }) => day.date.day === 4,
    );
    if (today === undefined) throw new Error('오늘이 없다');
    expect(dateLabel(today.day)).toBe('2월 4일 (수)');
    expect(calendarLabel(today.day, 'expert')).toMatch(
      /^음력 12월 17일 · [가-힣]{2}일 · [가-힣]일$/u,
    );
    expect(calendarLabel(today.day, 'easy')).toMatch(/^음력 12월 17일 · [가-힣]+의 날$/u);
  });
});

describe('권하는 날', () => {
  it('점수가 70점 넘는 날을 높은 차례로 셋까지 꼽고, 풀이가 있다', () => {
    const { picks, others } = monthViewOf('marriage', JANUARY, TODAY);
    const scores = picks.map(({ result }) => result.score);
    expect(picks).toHaveLength(3);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
    expect(Math.min(...scores)).toBeGreaterThanOrEqual(70);
    const highest = Math.max(
      ...others.flatMap(({ days }) => days.map((item) => item.result.score)),
    );
    expect(highest).toBeLessThanOrEqual(Math.min(...scores));
    for (const { headline, text } of picks) expect(text.length).toBeGreaterThan(headline.length);
  });

  it('출산은 흉과 대흉의 날을 싣지 않는다', () => {
    const grades = allDays(monthViewOf('birth', JANUARY, TODAY)).map(({ result }) => result.grade);
    expect(new Set(grades)).toEqual(new Set(['great', 'good', 'even']));
  });
});

describe('참고', () => {
  it('날마다 셈한 내역과 나온 까닭의 근거를 모두 싣는다', () => {
    for (const activity of DAY_ACTIVITIES) {
      const view = monthViewOf(activity, JANUARY, TODAY);
      const { parts, cards, notes } = daypickReferenceOf(activity, view);
      const items = new Set(allDays(view).flatMap(({ day }) => [...day.good, ...day.avoid]));
      expect(parts).toHaveLength(allDays(view).length + 1);
      expect(cards.length).toBeGreaterThan(items.size);
      expect(
        notes.some(({ title }) => title.startsWith('출산')),
        activity,
      ).toBe(activity === 'birth');
    }
  });

  it('손으로 셈한 하루의 내역', () => {
    const { parts } = daypickReferenceOf('marriage', monthViewOf('marriage', JANUARY, TODAY));
    expect(parts[6]).toBe(
      '6일: 천덕합 +10, 월덕합 +10, 삼합 +10, 흑도 구진 -5, 손 없는 날 +5 → 90점',
    );
  });

  it('화면 안내 문장에 금지 표현이 없다', () => {
    const { basis, notes } = daypickReferenceOf('birth', monthViewOf('birth', JANUARY, TODAY));
    const texts = [DAYPICK_CAUTION, NO_GOOD_DAY_NOTE, BIRTH_NOTE, basis ?? ''];
    for (const text of [...texts, ...notes.map((note) => note.text)]) {
      expect(checkSentence(text), text).toEqual([]);
    }
  });
});
