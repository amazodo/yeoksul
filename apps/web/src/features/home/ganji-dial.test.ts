/** 첫 화면 윤도의 계산 (T16.1) */
import { describe, expect, it } from 'vitest';

import {
  dateKeyOf,
  dividerPath,
  marksOf,
  ringTurn,
  tickPath,
  todayGanjiOf,
  windowPath,
} from './ganji-dial';

describe('고리', () => {
  it('글자를 고르게 놓고 첫 글자를 맨 위에 둔다', () => {
    expect(marksOf(['子', '卯', '午', '酉'])).toEqual([
      { char: '子', angle: 0 },
      { char: '卯', angle: 90 },
      { char: '午', angle: 180 },
      { char: '酉', angle: 270 },
    ]);
  });

  it('고른 글자가 맨 위로 오고, 반 바퀴를 넘게 돌지 않는다', () => {
    for (const count of [10, 12]) {
      for (let index = 0; index < count; index += 1) {
        const turn = ringTurn(index, count);
        expect(Math.abs(turn)).toBeLessThanOrEqual(180);
        const landed = ((index * 360) / count + turn) % 360;
        expect(Math.abs(landed)).toBeCloseTo(0);
      }
    }
  });

  it('칸막이는 글자 수만큼, 눈금은 육십갑자의 수만큼', () => {
    expect(dividerPath(12, 1, 2).match(/M/g)).toHaveLength(12);
    expect(tickPath(300, 5, 10).match(/M/g)).toHaveLength(60);
    expect(windowPath(4, 100, 200)).toBe(
      'M178.58 178.58A200 200 0 0 1 461.42 178.58L390.71 249.29A100 100 0 0 0 249.29 249.29Z',
    );
  });
});

describe('오늘의 일진', () => {
  it('2000년 1월 1일은 무오일, 이레 뒤는 을축일', () => {
    expect(todayGanjiOf('2000-01-01')).toMatchObject({
      korean: '무오',
      stemIndex: 4,
      branchIndex: 6,
      dateLabel: '1월 1일',
    });
    expect(todayGanjiOf('2000-01-08').korean).toBe('을축');
  });

  it('이 기기의 날짜를 쓴다', () => {
    expect(dateKeyOf(new Date(2026, 11, 8, 23, 59))).toBe('2026-12-08');
  });
});
