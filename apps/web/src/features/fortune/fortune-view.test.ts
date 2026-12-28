/**
 * 점수 칸의 문장 (T12.5): 등급 다섯의 이름과 설명, 표현 검사, 눈금 설명이 엔진의 눈금과 같은지.
 */
import { FORTUNE_GRADE_FLOORS, FORTUNE_GRADES, fortuneScoreOf } from '@yeoksul/engine';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { GRADE_LABELS, GRADE_NOTES, GRADE_SCALE_NOTE } from './fortune-view';

describe('점수와 등급', () => {
  it('눈금의 경계에서 등급이 바뀌고, 점수는 0~100의 정수다', () => {
    expect(
      [100, 90, 89, 70, 69, 50, 49, 30, 29, 0].map((value) => fortuneScoreOf(value).grade),
    ).toEqual([
      'great',
      'great',
      'good',
      'good',
      'even',
      'even',
      'bad',
      'bad',
      'terrible',
      'terrible',
    ]);
    expect([-5, 101, 66.6].map((value) => fortuneScoreOf(value).score)).toEqual([0, 100, 67]);
  });

  it('눈금 설명의 숫자가 엔진과 같다', () => {
    const { great, good, even, bad } = FORTUNE_GRADE_FLOORS;
    expect(GRADE_SCALE_NOTE.match(/\d+/g)?.map(Number)).toEqual([great, good, even, bad]);
  });

  it('등급마다 이름과 설명이 있고 금지 표현이 없다', () => {
    expect(FORTUNE_GRADES.map((grade) => GRADE_LABELS[grade])).toEqual([
      '대길',
      '길',
      '보통',
      '흉',
      '대흉',
    ]);
    for (const grade of FORTUNE_GRADES) expect(checkSentence(GRADE_NOTES[grade])).toEqual([]);
    expect(checkSentence(GRADE_SCALE_NOTE)).toEqual([]);
  });
});
