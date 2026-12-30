/**
 * 집의 내력과 올해·이번 달의 쪽 (T15.4): 지은 때, 나침반 숫자, 별의 판, 해와 달의 말.
 */
import { calendarDateOf } from '@yeoksul/engine';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import {
  builtChoicesOf,
  degreeFrom,
  facingNoteOf,
  houseBuildingOf,
  starPlateOf,
} from './house-history';
import { houseSeasonsOf, houseYearOf } from './house-seasons';
import { EMPTY_HOUSE_FORM, houseReportOf, type HouseForm } from './house-view';

const THIS_YEAR = 2026;
const FORM: HouseForm = {
  ...EMPTY_HOUSE_FORM,
  places: { window: 'south', door: 'north', bedroom: 'southeast' },
  from: 'west',
  builtFrom: 2004,
};
const DAY = 86_400_000;

describe('집의 내력', () => {
  it('지은 때는 지금의 운부터 다섯을 고른다', () => {
    expect(builtChoicesOf(THIS_YEAR).map((item) => item.label)).toEqual([
      '2024년부터',
      '2004~2023',
      '1984~2003',
      '1964~1983',
      '1944~1963',
    ]);
  });

  it('나침반 숫자는 0부터 360까지만 받고, 넣은 숫자를 되짚어 준다', () => {
    expect(['', ' 180 ', '0', '360', '361', '12.5', '-3', '남'].map(degreeFrom)).toEqual([
      null,
      180,
      0,
      360,
      null,
      null,
      null,
      null,
    ]);
    const noteOf = (degree: string) => facingNoteOf({ ...FORM, degree });
    expect(noteOf('180')).toBe('180도는 남쪽이에요.');
    expect(noteOf('187')).toContain('경계에 가까우니');
    expect(noteOf('400')).toBe('0부터 360 사이의 숫자를 넣어 주세요.');
    expect(noteOf('')).toContain('남쪽 한가운데를 본다고 보고');
    expect(facingNoteOf(EMPTY_HOUSE_FORM)).toContain('거실 창이 보는 쪽만 골라도');
  });

  it('숫자가 없으면 거실 창의 쪽을, 있으면 숫자를 쓴다. 틀린 숫자면 셈하지 않는다', () => {
    const degreeOf = (form: HouseForm) => houseBuildingOf(form, THIS_YEAR)?.degree;
    expect(degreeOf(FORM)).toBe(180);
    expect(degreeOf({ ...FORM, degree: '95' })).toBe(95);
    expect(degreeOf({ ...FORM, degree: '999' })).toBeUndefined();
    expect(degreeOf({ ...FORM, builtFrom: null })).toBeUndefined();
    expect(houseBuildingOf(FORM, null)).toBeNull();
  });

  it('이사 온 길과 지은 때의 묶음이 방향 풀이 다음에 온다', () => {
    const { sections } = houseReportOf(FORM, THIS_YEAR);
    expect(sections.map((section) => section.title)).toEqual([
      '방향 풀이',
      '이사 온 길로 본 집',
      '지은 때로 본 집',
    ]);
    expect(sections[2]?.findings.map((item) => item.id)).toEqual([
      'star-shape',
      'star-door',
      'star-bedroom',
    ]);
  });

  it('별의 판에는 재물과 사람의 한창인 쪽이 많아야 하나씩 있다', () => {
    for (let degree = 0; degree < 360; degree += 5) {
      const plate = starPlateOf({ ...FORM, degree: String(degree) }, THIS_YEAR);
      const now = (plate?.cells ?? [])
        .flatMap((cell) => cell?.powers ?? [])
        .filter((power) => power.isNow)
        .map((power) => power.text);
      expect(new Set(now).size, String(degree)).toBe(now.length);
      expect(now.length).toBeGreaterThan(0);
    }
    expect(starPlateOf(EMPTY_HOUSE_FORM, THIS_YEAR)).toBeNull();
  });
});

describe('올해와 이번 달', () => {
  it('2026년 12월 30일: 반기는 쪽은 동쪽과 남동쪽, 이번 달은 북서쪽', () => {
    const seasons = houseSeasonsOf({ year: 2026, month: 12, day: 30 });
    expect(seasons.year).toBe(2026);
    expect(seasons.good.map((item) => item.side)).toEqual(['동쪽', '남동쪽']);
    expect(seasons.quiet.map((item) => item.side)).toEqual(['북쪽, 남쪽', '북서쪽']);
    expect(seasons.month).toContain('이번 달에 손보기 좋은 쪽은 북서쪽이에요');
    expect(seasons.month).toContain('남동쪽은 다음 달로 미루세요');
    // 북서쪽은 올해 조용히 두는 쪽이기도 하다
    expect(seasons.month).toContain('올해 조용히 두는 쪽이기도 하니');
  });

  it('입춘에 해가 바뀐다', () => {
    expect(houseYearOf({ year: 2027, month: 2, day: 3 })).toBe(2026);
    expect(houseYearOf({ year: 2027, month: 2, day: 5 })).toBe(2027);
  });

  it('열두 해의 달마다 빈 말과 금지 표현이 없다', () => {
    const start = Date.UTC(2026, 0, 15) / DAY;
    for (let month = 0; month < 144; month += 1) {
      const { good, quiet, month: text } = houseSeasonsOf(calendarDateOf(start + month * 30));
      expect(good.length).toBeGreaterThan(0);
      for (const item of [...good, ...quiet, { side: '달', text }]) {
        expect(item.side).not.toBe('');
        expect(item.text).not.toBe('');
        expect(checkSentence(item.text), item.text).toEqual([]);
      }
    }
  });
});
