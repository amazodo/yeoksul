/**
 * 집 살펴보기 화면의 재료 (T15.3·T15.5): 물음과 점의 짝, 종합 풀이, 나에게 맞는 방향, 참고.
 */
import { HOUSE_PLACES } from '@yeoksul/engine';
import { HOUSE_AREAS, HOUSE_ITEMS } from '@yeoksul/knowledge';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { AREA_QUESTIONS, PLACE_QUESTIONS } from './house-questions';
import {
  EMPTY_HOUSE_FORM,
  HOUSE_CAUTION,
  houseReferenceOf,
  houseReportOf,
  MEASURE_NOTE,
  personDirectionsOf,
  type HouseForm,
} from './house-view';

const FORM: HouseForm = {
  places: { window: 'south', door: 'north', bedroom: 'southeast', kitchen: 'west' },
  answers: { view: 'view-mirror', entry: 'entry-clear', light: 'light-bright', road: 'none' },
  person: { year: 1984, sex: 'male' },
  from: null,
  builtFrom: null,
  degree: '',
};

describe('물음', () => {
  it('답이 공간의 점을 한 번씩 모두 쓰고, 물음의 이름이 겹치지 않는다', () => {
    const questions = HOUSE_AREAS.flatMap((area) => AREA_QUESTIONS[area]);
    const values = questions.flatMap(({ choices }) => choices.map((choice) => choice.value));
    expect([...values].sort()).toEqual([...HOUSE_ITEMS].sort());
    expect(new Set(questions.map((item) => item.id)).size).toBe(questions.length);
    expect(PLACE_QUESTIONS.map((item) => item.id)).toEqual([...HOUSE_PLACES]);
  });
});

describe('종합 풀이', () => {
  it('아무것도 고르지 않으면 점수와 풀이가 없다', () => {
    const report = houseReportOf(EMPTY_HOUSE_FORM);
    expect(report).toEqual({ score: null, summary: null, strengths: [], todos: [], sections: [] });
  });

  it('방향, 나와 집, 공간의 차례로 묶고, 든든한 점과 먼저 할 일을 꼽는다', () => {
    const report = houseReportOf(FORM);
    expect(report.sections.map((section) => section.title)).toEqual([
      '방향 풀이',
      '나와 집',
      '현관',
      '거실, 빛과 바람',
    ]);
    expect(report.strengths[0]?.title).toBe('남향이에요');
    // 북쪽 현관과 서쪽 부엌은 화해, 1984년 남자(태괘)에게 남동쪽 안방은 육살
    expect(report.todos.map((item) => item.id)).toEqual(['house-view-mirror', 'door-kitchen']);
    expect(report.score?.grade).toBe('even');
  });

  it('나에게 맞는 방향은 네 가지이고 좋은 차례다', () => {
    const directions = personDirectionsOf({ year: 1984, sex: 'male' });
    expect(directions.map((item) => item.direction)).toEqual([
      '북서쪽',
      '남서쪽',
      '북동쪽',
      '서쪽',
      '북쪽',
      '남동쪽',
      '남쪽',
      '동쪽',
    ]);
    expect(directions.filter((item) => item.isGood)).toHaveLength(4);
  });
});

describe('참고', () => {
  it('점수의 단서와 셈한 내역, 고른 점의 근거를 모두 싣는다', () => {
    const { basis, parts, cards } = houseReferenceOf(FORM);
    expect(basis).toContain('이 서비스가 정한 기준');
    expect(parts).toContain('남향이에요: 95점');
    expect(cards.map((card) => card.id)).toContain('house-view-mirror');
    expect(cards.map((card) => card.id)).toContain('house-note-three-parts');
    expect(houseReferenceOf(EMPTY_HOUSE_FORM).basis).toBeNull();
  });

  it('화면의 문장에 금지 표현이 없다', () => {
    const { basis, parts, notes } = houseReferenceOf(FORM);
    const { summary, sections } = houseReportOf(FORM);
    const texts = [HOUSE_CAUTION, MEASURE_NOTE, basis ?? '', ...parts, summary ?? ''];
    const findings = sections.flatMap((section) => section.findings.map((item) => item.text));
    for (const text of [...texts, ...findings, ...notes.map((note) => note.text)]) {
      expect(checkSentence(text), text).toEqual([]);
    }
  });
});
