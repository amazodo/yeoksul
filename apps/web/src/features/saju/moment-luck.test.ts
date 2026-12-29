/** 오늘의 운과 이번 달의 운 (T17.2): 날짜와 간지, 기간, 말의 묶음 */
import { analyzeChart, calculateSaju, type BirthInput } from '@yeoksul/engine';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { luckContextOf } from './luck-view';
import { momentReadingsOf, monthReadingOf, todayReadingOf } from './moment-luck';

const DAY_MS = 86_400_000;

/** e2e 표본과 같은 입력 (1990-05-15 14:30 여, 서울 종로구) */
const INPUT: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};

/** 한국 시각 → 순간 */
function korea(year: number, month: number, day: number, hour = 12, minute = 0) {
  return { epochMilliseconds: Date.UTC(year, month - 1, day, hour - 9, minute) };
}

/** 입력의 운 맥락 */
function contextOf(input: BirthInput) {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error('계산 실패');
  return luckContextOf(outcome.result, analyzeChart(outcome.result.pillars));
}

const CONTEXT = contextOf(INPUT);

describe('오늘의 운과 이번 달의 운', () => {
  it('2026-12-29: 화요일 정축일, 12월 7일부터 소한(1월 5일 23시 10분) 전까지 경자월', () => {
    const [today, month] = momentReadingsOf(CONTEXT, korea(2026, 12, 29));
    expect(today).toMatchObject({
      title: '오늘의 운',
      period: '12월 29일 화요일',
      ganji: { stem: '丁', branch: '丑' },
      ganjiName: '정축일',
      areas: [],
    });
    expect(month).toMatchObject({
      title: '이번 달의 운',
      ganji: { stem: '庚', branch: '子' },
      ganjiName: '경자월',
    });
    expect(month?.period).toBe('12월 7일부터 1월 5일까지');
    expect(month?.areas.map((item) => item.label)).toEqual(['일', '돈', '사람']);
  });

  it('하루는 한국의 자정에 바뀌고, 달은 절기에 바뀐다', () => {
    expect(todayReadingOf(CONTEXT, korea(2026, 12, 29, 23, 59)).ganjiName).toBe('정축일');
    expect(todayReadingOf(CONTEXT, korea(2026, 12, 30, 0, 1)).ganjiName).toBe('무인일');
    expect(monthReadingOf(CONTEXT, korea(2026, 12, 6)).ganjiName).toBe('기해월');
    expect(monthReadingOf(CONTEXT, korea(2027, 1, 10)).ganjiName).toBe('신축월');
  });

  it('예순 날 동안 모든 말이 표현 검사를 통과하고, 이웃한 날의 제목이 다르다', () => {
    const start = korea(2026, 12, 1).epochMilliseconds;
    const days = Array.from({ length: 60 }, (_, index) =>
      todayReadingOf(CONTEXT, { epochMilliseconds: start + index * DAY_MS }),
    );
    for (const { headline, paragraphs, tip } of days) {
      for (const text of [headline, ...paragraphs, tip]) {
        expect(checkSentence(text, 'user'), text).toEqual([]);
      }
    }
    expect(days.every((day, index) => day.headline !== days[index + 1]?.headline)).toBe(true);
    expect(new Set(days.map((day) => day.paragraphs.join(''))).size).toBeGreaterThan(50);
    // 해 볼 일도 이틀 이어서 같지 않다 (T18.9)
    expect(days.every((day, index) => day.tip !== days[index + 1]?.tip)).toBe(true);
    expect(new Set(days.map((day) => day.tip)).size).toBeGreaterThan(15);
  });
});
