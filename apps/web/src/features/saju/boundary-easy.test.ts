/** 쉬운 모드의 경계 안내 (FR-CAL-11, T18.9): 한자와 전문 용어 없이 무엇이 달라지는지 말한다 */
import {
  calculateSaju,
  type BirthPlace,
  type BirthTimeInput,
  type CalculationOptions,
} from '@yeoksul/engine';
import { describe, expect, it } from 'vitest';

import { easyBoundaryAdvice, easyBoundaryText } from './boundary-easy';

const SEOUL = { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 } as const;

/** '제목: 문장' 목록과 맺는 안내 */
function easyNotice(
  [year, month, day]: readonly [number, number, number],
  time: BirthTimeInput,
  options?: CalculationOptions,
  place: BirthPlace = SEOUL,
) {
  const date = { calendar: 'solar', year, month, day } as const;
  const outcome = calculateSaju({ date, time, sex: 'male', place }, options);
  if (!outcome.ok) throw new Error(outcome.error.code);
  const { boundaries, hourKnown, timeApproximate, placeReachMinutes } = outcome.result;
  const { jasiRule } = outcome.result.options;
  const context = { hourKnown, timeApproximate, placeReachMinutes, jasiRule };
  return {
    lines: boundaries.map((notice) => {
      const { title, body } = easyBoundaryText(notice, context);
      return `${title}: ${body}`;
    }),
    advice: easyBoundaryAdvice(boundaries, context),
  };
}

/** 강원특별자치도 전체 (가운데에서 동서로 3.7분) */
const GANGWON = {
  region: 'KR',
  name: '강원특별자치도',
  longitude: 128.244253,
  longitudeReach: 0.923603,
} as const;

const NOTICES = {
  unknown: easyNotice([2024, 2, 4], { known: false }),
  otherTerm: easyNotice([2023, 5, 6], { known: false }),
  term: easyNotice([2024, 2, 4], { known: true, hour: 17, minute: 26 }),
  hour: easyNotice([1990, 5, 15], { known: true, hour: 15, minute: 31 }),
  day: easyNotice([2000, 6, 15], { known: true, hour: 23, minute: 31 }),
  rule: easyNotice([2000, 6, 15], { known: true, hour: 23, minute: 50 }),
  widePlace: easyNotice([1990, 5, 15], { known: true, hour: 15, minute: 32 }, {}, GANGWON),
  summerTime: easyNotice([1948, 6, 1], { known: true, hour: 0, minute: 10 }),
} as const;

describe('쉬운 모드의 경계 안내', () => {
  it('시각을 모르면 언제부터 달라지는지, 알게 되면 무엇을 할지 알린다', () => {
    expect(NOTICES.unknown.lines).toEqual([
      '절기가 바뀌는 때: 오후 5시 27분이 지나 태어났다면 해·달의 글자가 달라져요.',
      '사주의 날이 바뀌는 때: 오후 11시 32분이 지나 태어났다면 해·달·날의 글자가 달라져요.',
    ]);
    expect(NOTICES.unknown.advice).toContain('입력 고치기');
  });

  it('시각을 알면 무엇이 언제 바뀌고 얼마나 가까운지 알린다', () => {
    expect(NOTICES.term.lines[0]).toBe(
      '절기가 바뀌는 때: 입춘이 2월 4일 오후 5시 27분에 들어 달이 바뀌는데, 그보다 1분 앞에 태어났어요. 시각이 조금만 달라도 해·달의 글자가 바뀔 수 있어요.',
    );
    expect(NOTICES.hour.lines).toEqual([
      '사주의 시가 바뀌는 때: 사주의 시는 오후 3시 32분에 바뀌는데, 그보다 1분 앞에 태어났어요. 시각이 조금만 달라도 시의 글자가 바뀔 수 있어요.',
    ]);
    expect(NOTICES.hour.advice).toContain('몇 분 앞이나 뒤로');
  });

  it('출생지를 넓게 골라 달라질 수 있으면 시·군을 고르게 권한다 (T18.10)', () => {
    expect(NOTICES.widePlace.lines).toEqual([
      '사주의 시가 바뀌는 때: 사주의 시는 오후 3시 27분쯤에 바뀌는데, 그보다 5분 뒤에 태어났어요. 출생지를 넓게 골라서, 어느 시나 군인지에 따라 시의 글자가 바뀔 수 있어요.',
    ]);
    expect(NOTICES.widePlace.advice).toContain('태어난 시·군을 알면');
  });

  it('밤 11시가 넘어 태어나면 어느 날로 봤는지 밝힌다', () => {
    expect(NOTICES.rule.lines).toEqual([
      '밤 11시가 넘어 태어남: 다음 날로 치는 사람도, 그날로 치는 사람도 있어서 날의 글자가 달라져요. 여기서는 다음 날로 봤어요.',
    ]);
    expect(NOTICES.rule.advice).toBeNull();
  });

  it('서머타임이 시작하거나 끝나던 때는 시계 시각을 다르게 볼 수 있다고 알린다', () => {
    const line = NOTICES.summerTime.lines.find((text) => text.startsWith('서머타임'));
    expect(line).toMatch(
      /^서머타임이 시작하거나 끝나던 때: 같은 시계 시각을 .+ 다르게 볼 수 있어요\./u,
    );
    expect(NOTICES.summerTime.lines.join()).not.toContain('쓰던 때');
  });

  it('어느 안내에도 한자와 전문 용어가 없다', () => {
    const texts = Object.values(NOTICES).flatMap(({ lines }) => lines);
    expect(texts.length).toBeGreaterThan(7);
    for (const text of texts) {
      expect(text).not.toMatch(/[\u4e00-\u9fff]|절입|시진|일진|자시|연주|월주|일주|시주/u);
    }
  });
});
