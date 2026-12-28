/**
 * 날 고르기 화면의 재료 (T13.4): 달 옮기기, 이번 달은 오늘부터, 이름과 문장, 안내 문장의 표현 검사.
 */
import { DAY_GROUPS } from '@yeoksul/knowledge';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import {
  ACTIVITY_CHOICES,
  calendarLabel,
  DAYPICK_CAUTION,
  daypickEvidenceOf,
  daysByGroup,
  dateLabel,
  itemName,
  monthAfter,
  NO_GOOD_DAY_NOTE,
  wordPoints,
} from './daypick-view';
import { koreaDayNumberOf } from './use-korea-today';

const TODAY = { year: 2026, month: 2, day: 4 };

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

  it('이번 달은 오늘부터, 다른 달은 1일부터 모든 날이 한 갈래에 든다', () => {
    const count = (month: { year: number; month: number }) =>
      DAY_GROUPS.flatMap((group) => daysByGroup('moving', month, TODAY)[group]).length;
    expect(count(TODAY)).toBe(25);
    expect(count({ year: 2026, month: 3 })).toBe(31);
  });

  it('날짜와 달력 이름을 한글로 적는다', () => {
    const days = daysByGroup('moving', TODAY, TODAY);
    const today = DAY_GROUPS.flatMap((group) => days[group]).find(({ date }) => date.day === 4);
    if (today === undefined) throw new Error('오늘이 없다');
    expect(dateLabel(today)).toBe('2월 4일 (수)');
    expect(calendarLabel(today)).toMatch(/^음력 12월 17일 · [가-힣]{2}일 · [가-힣]일$/u);
  });
});

describe('까닭과 문장', () => {
  it('쉬운 모드는 한글만, 전문가 모드는 한자를 함께 적는다', () => {
    expect(itemName('cheondeok', 'easy')).toBe('천덕');
    expect(itemName('cheondeok', 'expert')).toBe('천덕(天德)');
    expect(itemName('seong', 'easy')).toBe('성일');
  });

  it('할 일마다 나온 까닭에 뜻과 근거가 있다', () => {
    for (const { value } of ACTIVITY_CHOICES) {
      const days = daysByGroup(value, { year: 2026, month: 3 }, TODAY);
      const words = wordPoints(
        DAY_GROUPS.flatMap((group) => days[group]),
        'easy',
      );
      expect(words.length).toBeGreaterThan(0);
      expect(daypickEvidenceOf(words)).toHaveLength(words.length);
    }
  });

  it('화면 안내 문장에 금지 표현이 없다', () => {
    for (const text of [DAYPICK_CAUTION, NO_GOOD_DAY_NOTE]) expect(checkSentence(text)).toEqual([]);
  });
});
