/** 한눈에 보기 세 줄 (T18.5): 차례, 지금 지나는 다섯 해, 첫 대운 앞의 아이, 표현 검사 */
import { analyzeChart, calculateSaju, type BirthInput } from '@yeoksul/engine';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { glanceRowsOf, type GlanceRow } from './glance';
import { daeunViewOf, initialSeunYear, luckContextOf, seunYearRangeOf } from './luck-view';
import { momentReadingsOf } from './moment-luck';

const DAY_MS = 86_400_000;

/** e2e 표본과 같은 입력 (1990-05-15 14:30 여, 서울 종로구) */
const INPUT: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};

/** 한국 시각 정오 → 순간 */
function korea(year: number, month: number, day: number) {
  return { epochMilliseconds: Date.UTC(year, month - 1, day, 3) };
}

const NOW = korea(2026, 12, 29);

/** 입력과 순간의 세 줄 */
function rowsOf(input: BirthInput, now = NOW): GlanceRow[] {
  const outcome = calculateSaju(input);
  const view = daeunViewOf(input, now);
  if (!outcome.ok || view === null) throw new Error('계산 실패');
  const luck = luckContextOf(outcome.result, analyzeChart(outcome.result.pillars));
  const range = seunYearRangeOf(view.calculation.primary.start.birth);
  const timeline = { now, view, currentYear: initialSeunYear(range, now) };
  return glanceRowsOf({ luck, timeline, moments: momentReadingsOf(luck, now) });
}

/** 양력 날짜만 바꾼 입력 */
function bornOn(date: Date): BirthInput {
  const [year, month, day] = [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()];
  return { ...INPUT, date: { calendar: 'solar', year, month, day } };
}

describe('한눈에 보기', () => {
  it('나는, 지금은, 오늘은 차례이고 저마다 자세한 풀이로 간다', () => {
    const rows = rowsOf(INPUT);
    expect(rows.map((row) => row.label)).toEqual(['나는', '지금은', '오늘은']);
    expect(rows.map((row) => row.link.anchor)).toEqual([
      'interpretation-personality',
      'daeun-title',
      'moment-day',
    ]);
    const [self, , today] = rows;
    expect(self).toMatchObject({
      note: '태어난 날의 글자 경(庚)',
      headline: '무쇠처럼 맺고 끊음이 또렷한 사람',
    });
    expect(today?.note).toBe('12월 29일 화요일');
  });

  it('지금은: 다섯 해가 끝나는 달을 적고, 그달이 지나면 말과 달이 바뀐다', () => {
    const [, now] = rowsOf(INPUT);
    const until = /^(\d{4})년 (\d{1,2})월까지$/u.exec(now?.note ?? '');
    const [year, month] = [Number(until?.[1]), Number(until?.[2])];
    expect(korea(year, month, 28).epochMilliseconds).toBeGreaterThan(NOW.epochMilliseconds);
    const [, later] = rowsOf(INPUT, korea(year, month + 1, 15));
    expect(later?.note).toBe(`${String(year + 5)}년 ${String(month)}월까지`);
  });

  it('첫 대운이 들기 전의 아이는 올해의 운으로 말하고, 입춘까지로 적는다', () => {
    const [, now] = rowsOf({
      ...INPUT,
      date: { calendar: 'solar', year: 2026, month: 6, day: 10 },
    });
    expect(now).toMatchObject({
      label: '지금은',
      note: '2027년 2월까지',
      link: { label: '한 해의 운 보기', anchor: 'interpretation-year' },
    });
    expect(now?.headline).toMatch(/ 해$/u);
  });

  it('예순 날의 사주에서 세 줄이 모두 나오고 표현 검사를 통과한다', () => {
    const first = Date.UTC(1980, 0, 1);
    for (let index = 0; index < 60; index += 1) {
      const rows = rowsOf(bornOn(new Date(first + index * 113 * DAY_MS)));
      expect(rows).toHaveLength(3);
      for (const { headline, text } of rows) {
        expect(checkSentence(headline), headline).toEqual([]);
        expect(checkSentence(text), text).toEqual([]);
      }
    }
  });
});
