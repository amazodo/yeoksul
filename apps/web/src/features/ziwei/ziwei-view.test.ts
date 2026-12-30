import { calculateSaju, type BirthInput, type ZiweiChart } from '@yeoksul/engine';
import { checkSentence, findHardWords } from '@yeoksul/knowledge/expression';
import { getZiweiRows } from '@yeoksul/knowledge/ziwei';
import { describe, expect, it } from 'vitest';

import { ZIWEI_SUMMARIES, ziweiReferenceOf, ziweiReportOf } from './ziwei-report';
import {
  bodyReadingOf,
  bureauLabel,
  hasMajorStar,
  lifeReadingOf,
  otherPalacesOf,
  palaceKeywordsOf,
  transformReadingsOf,
  ziweiBirthLabel,
  ziweiBirthNotes,
  ziweiChartFrom,
} from './ziwei-view';

/** 서울 종로에서 태어난 사람의 계산 결과. 시각이 null이면 모름 */
function resultOf(year: number, month: number, day: number, hour: number | null, minute = 30) {
  const input: BirthInput = {
    date: { calendar: 'solar', year, month, day },
    time: hour === null ? { known: false } : { known: true, hour, minute },
    place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
    sex: 'female',
  };
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

/** 명반과 알릴 것 */
function chartOf(...args: Parameters<typeof resultOf>): { chart: ZiweiChart; notes: string[] } {
  const result = resultOf(...args);
  const chart = ziweiChartFrom(result);
  if (chart === null) throw new Error('명반이 없습니다');
  return { chart, notes: ziweiBirthNotes(result, chart, 'expert') };
}

/** 별과 자리의 옛 이름. 쉬운 모드의 글에는 나오지 않는다 (T20.2) */
const OLD_NAMES = new RegExp(
  [...getZiweiRows('ziwei-stars'), ...getZiweiRows('ziwei-palaces')]
    .map(({ korean }) => `(?<![가-힣])${korean}(?=[이가에·])`)
    .join('|'),
  'u',
);

/** 1990-05-15 14:30. 손으로 놓으면 명궁 戌(자미·천상), 신궁 子(복덕궁), 丙戌이라 토오국 */
const SAMPLE = chartOf(1990, 5, 15, 14);

describe('자미두수 화면의 재료', () => {
  it('시각을 모르면 명반이 없다', () => {
    expect(ziweiChartFrom(resultOf(1990, 5, 15, null))).toBeNull();
  });

  it('대표 사례가 손으로 놓은 명반과 같다', () => {
    expect(ziweiBirthLabel(SAMPLE.chart, 'expert')).toBe('경오년 음력 4월 21일 미시');
    expect(ziweiBirthLabel(SAMPLE.chart, 'easy')).toBe('음력 4월 21일');
    expect(bureauLabel(SAMPLE.chart.bureau, 'easy')).toBe('토오국');
    expect(bureauLabel(SAMPLE.chart.bureau, 'expert')).toBe('토오국 (屋上土)');
    const life = lifeReadingOf(SAMPLE.chart, 'easy');
    expect(life.majors.map((point) => point.cardId)).toEqual([
      'ziwei-star-jami',
      'ziwei-star-cheonsang',
    ]);
    expect(life.empty).toBeNull();
    expect(life.majors.map(({ title, name }) => [title, name])).toEqual([
      ['으뜸의 별', '자미'],
      ['정직의 별', '천상'],
    ]);
    expect(lifeReadingOf(SAMPLE.chart, 'expert').majors[0]?.title).toBe('자미(紫微)');
    expect(bodyReadingOf(SAMPLE.chart, 'easy').palace.korean).toBe('복덕궁');
    expect(transformReadingsOf(SAMPLE.chart, 'easy').map((item) => item.place)).toEqual([
      '태양 · 자녀궁(자녀)',
      '무곡 · 재백궁(재물)',
      '태음 · 자녀궁(자녀)',
      '천동 · 질액궁(몸)',
    ]);
    expect(SAMPLE.notes).toEqual([]);
  });

  it('해가 다르거나 윤달이거나 시간 경계에 가까우면 알린다', () => {
    expect(chartOf(1985, 2, 10, 12).notes.join()).toContain('음력 설');
    expect(chartOf(1990, 6, 30, 14).notes.join()).toContain('윤달');
    expect(chartOf(1990, 5, 15, 13, 34).notes.join()).toContain('시간 경계');
  });

  it('명궁에 주성이 없으면 안내하고, 맞은편에는 늘 주성이 있다', () => {
    let emptyCount = 0;
    for (let day = 1; day <= 28; day += 1) {
      for (let hour = 1; hour < 23; hour += 2) {
        const { chart } = chartOf(1990, 5, day, hour, 59);
        const { majors, empty } = lifeReadingOf(chart, 'easy');
        expect(majors.length > 0).toBe(empty === null);
        if (empty === null) continue;
        emptyCount += 1;
        expect(empty.opposite).not.toBe('');
      }
    }
    expect(emptyCount).toBeGreaterThan(0);
  });

  it('나머지 열한 자리에 핵심 말이 붙고, 전문가 모드는 한자를 붙인다', () => {
    const others = otherPalacesOf(SAMPLE.chart);
    expect(others).toHaveLength(11);
    const travel = others.find((item) => item.palace.id === 'travel');
    if (travel === undefined) throw new Error('천이궁이 없습니다');
    expect(hasMajorStar(travel)).toBe(true);
    expect(palaceKeywordsOf(travel, 'expert')).toEqual([
      '파군(破軍) — 세게 밀고 나감',
      '천공(天空) — 비어 있음',
    ]);
    expect(palaceKeywordsOf(travel, 'easy')).toEqual(['세게 밀고 나감, 비어 있음']);
  });

  it('참고의 근거 카드는 모두 『자미두수전서』를 대고, 셈한 내역이 점수와 맞는다', () => {
    const report = ziweiReportOf(SAMPLE.chart, 'expert');
    const { basis, cards, notes } = ziweiReferenceOf(SAMPLE.chart, report);
    expect(cards).toHaveLength(9);
    for (const card of cards) expect(card.citations).toContain('DV-D59');
    expect(basis).toContain('이 서비스가 정한 기준');
    expect(notes.map((note) => note.title)).toContain('넣은 별과 뺀 별');
    const total = report.parts.reduce((sum, part) => sum + part.points, 60);
    expect(report.result.score).toBe(total);
    expect(report.good.length + report.care.length).toBe(report.parts.length);
  });

  it('화면의 문장에 금지 표현이 없고, 세 자리의 풀이가 늘 나온다', () => {
    const texts = new Set(Object.values(ZIWEI_SUMMARIES));
    for (let year = 1960; year < 2020; year += 1) {
      const { chart } = chartOf(year, (year % 12) + 1, (year % 27) + 1, year % 23);
      const report = ziweiReportOf(chart, 'easy');
      expect(report.areas.map((area) => area.id)).toEqual(['wealth', 'career', 'travel']);
      for (const { text } of [...report.areas, ...report.good, ...report.care]) texts.add(text);
      const { basis, notes } = ziweiReferenceOf(chart, report);
      for (const text of [basis ?? '', ...notes.map((note) => note.text)]) texts.add(text);
    }
    for (const text of texts) expect(checkSentence(text), text).toEqual([]);
  });

  it('쉬운 모드의 풀이에는 한자와 역학 낱말, 별과 자리의 옛 이름이 없다', () => {
    const texts = new Set<string>();
    for (let year = 1960; year < 2020; year += 1) {
      const result = resultOf(year, (year % 12) + 1, (year % 27) + 1, year % 23);
      const chart = ziweiChartFrom(result);
      if (chart === null) throw new Error('명반이 없습니다');
      const { majors, empty, helpers } = lifeReadingOf(chart, 'easy');
      const { areas, good, care } = ziweiReportOf(chart, 'easy');
      for (const { title, text } of [...majors, ...helpers]) texts.add(`${title} ${text}`);
      if (empty !== null) texts.add(`${empty.point.text} ${empty.opposite}`);
      for (const { text } of [...areas, ...good, ...care]) texts.add(text);
      for (const note of ziweiBirthNotes(result, chart, 'easy')) texts.add(note);
    }
    for (const text of texts) {
      expect(findHardWords(text), text).toEqual([]);
      expect(text).not.toMatch(OLD_NAMES);
      expect(checkSentence(text), text).toEqual([]);
    }
  });
});
