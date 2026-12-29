/** 적성·직업의 기본 풀이 (T18.6): 맞는 일·지치는 일·옮길 때가 어느 사주에나 나오고, 올해 운과 어긋나지 않는다 */
import {
  analyzeChart,
  calculateSaju,
  momentLuckOf,
  seunOf,
  type BirthInput,
} from '@yeoksul/engine';
import { describe, expect, it } from 'vitest';

import { careerBaseOf, moveYearsOf } from './career-base';
import { luckContextOf, type LuckContext } from './luck-view';

/** e2e 표본과 같은 입력 (1990-05-15 14:30 여, 서울 종로구) */
const INPUT: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};
const YEARS = [2027, 2028, 2029];

/** 입력의 운 맥락 */
function contextOf(input: BirthInput): LuckContext {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error('계산 실패');
  return luckContextOf(outcome.result, analyzeChart(outcome.result.pillars));
}

/** 서로 다른 사주 240개 */
const CONTEXTS = Array.from({ length: 240 }, (_, index) =>
  contextOf({
    ...INPUT,
    date: {
      calendar: 'solar',
      year: 1950 + (index % 55),
      month: (index % 12) + 1,
      day: (index % 28) + 1,
    },
    time: { known: true, hour: (index * 5) % 24, minute: 30 },
  }),
);

/** 옮길 때의 글 */
function whenText(context: LuckContext): string {
  const text = careerBaseOf(context, YEARS).areas.find((item) => item.area === 'when')?.text;
  if (text === undefined) throw new Error('옮길 때가 없음');
  return text;
}

/** 그해의 느낌 */
function toneIn(context: LuckContext, year: number) {
  return momentLuckOf(context, seunOf(year).ganji).tone;
}

describe('적성·직업의 기본 풀이', () => {
  it('한마디와 해 볼 일이 있고, 맞는 일·지치는 일·옮길 때·옮기기 전을 나눠 말한다', () => {
    const base = careerBaseOf(contextOf(INPUT), YEARS);
    expect(base.headline).toMatch(/일꾼$/u);
    expect(base.areas.map((item) => item.label)).toEqual([
      '맞는 일',
      '지치는 일',
      '옮길 때',
      '옮기기 전',
    ]);
    expect(base.tip).not.toBe('');
  });

  it('견줄 해가 없으면 옮기는 이야기를 하지 않는다', () => {
    const base = careerBaseOf(contextOf(INPUT), []);
    expect(base.areas.map((item) => item.label)).toEqual(['맞는 일', '지치는 일']);
  });

  it('옮기기 좋다고 한 해는 그해의 운도 힘이 되는 해이고, 부담이 되는 해를 고르지 않는다', () => {
    let good = 0;
    for (const context of CONTEXTS.filter((item) => item.eokbu.status === 'decided')) {
      const text = whenText(context);
      const tones = YEARS.map((year) => toneIn(context, year));
      expect(text).not.toContain('{year}');
      const picked = /^(\d{4})년/u.exec(text)?.[1];
      if (picked === undefined) {
        expect(new Set(tones)).toEqual(new Set(['caution']));
        continue;
      }
      const tone = toneIn(context, Number(picked));
      expect(tone).toBe(tones.includes('good') ? 'good' : 'even');
      if (tone === 'good') good += 1;
    }
    expect(good).toBeGreaterThan(0);
  });

  it('도움이 되는 기운을 하나로 정하기 어려운 사주에도 해와 어울리는 자리를 말한다', () => {
    const open = CONTEXTS.filter((item) => item.eokbu.status !== 'decided');
    expect(open.length).toBeGreaterThan(0);
    for (const context of open) {
      expect(whenText(context)).toMatch(
        /^20\d\d년에 옮길 이야기가 들어오기 쉬워요\..*잘 맞아요\./u,
      );
    }
  });
});

describe('옮길 때를 견줄 해들', () => {
  const timeline = (birth: number, nextYear: number | null = null) => ({
    range: { first: birth, last: birth + 100 },
    currentYear: 2026,
    nextYear,
  });

  it('지금 해부터 세 해, 다음 해를 함께 보이는 때에는 다음 해부터 세 해', () => {
    expect(moveYearsOf(timeline(1990))).toEqual([2026, 2027, 2028]);
    expect(moveYearsOf(timeline(1990, 2027))).toEqual([2027, 2028, 2029]);
  });

  it('아이와 일흔다섯이 넘은 사람에게는 옮기는 이야기를 하지 않는다', () => {
    expect(moveYearsOf(timeline(2009))).toEqual([]);
    expect(moveYearsOf(timeline(2008))).toHaveLength(3);
    expect(moveYearsOf(timeline(1952))).toHaveLength(3);
    expect(moveYearsOf(timeline(1951))).toEqual([]);
    expect(moveYearsOf({ range: null, currentYear: null, nextYear: null })).toEqual([]);
  });
});
