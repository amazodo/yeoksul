import { fortuneScoreOf, MAX_SCORE } from '@yeoksul/engine';
import { describe, expect, it } from 'vitest';

import { GRADE_SEGMENTS } from './grade-scale';

describe('점수 눈금', () => {
  it('낮은 등급부터 차례로 놓이고 폭의 합은 100이다', () => {
    expect(GRADE_SEGMENTS.map(({ grade }) => grade)).toEqual([
      'terrible',
      'bad',
      'even',
      'good',
      'great',
    ]);
    expect(GRADE_SEGMENTS.reduce((sum, { width }) => sum + width, 0)).toBe(MAX_SCORE);
  });

  it('점수가 놓인 칸이 그 점수의 등급과 같다', () => {
    for (let score = 0; score < MAX_SCORE; score += 1) {
      let end = 0;
      const segment = GRADE_SEGMENTS.find(({ width }) => {
        end += width;
        return score < end;
      });
      expect(segment?.grade, String(score)).toBe(fortuneScoreOf(score).grade);
    }
  });
});
