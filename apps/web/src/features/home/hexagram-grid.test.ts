/** 첫 화면 메뉴의 64괘 그림 (T16.1) */
import { getIchingRows } from '@yeoksul/knowledge/iching';
import { describe, expect, it } from 'vitest';

import { hexagramGridPath } from './hexagram-grid';

describe('64괘 그림', () => {
  it('끊긴 줄과 이어진 줄이 192개씩이다 (64괘 × 여섯 줄의 반씩)', () => {
    const path = hexagramGridPath();
    expect(path.match(/h10/g)).toHaveLength(192);
    expect(path.match(/h4/g)).toHaveLength(192 * 2);
    expect(getIchingRows('hexagrams')).toHaveLength(64);
  });

  it('첫 칸은 모두 끊기고 마지막 칸은 모두 이어진다', () => {
    const strokes = hexagramGridPath().match(/M[^M]+/g) ?? [];
    expect(strokes.slice(0, 12).every((stroke) => stroke.endsWith('h4'))).toBe(true);
    expect(strokes.slice(-6).every((stroke) => stroke.endsWith('h10'))).toBe(true);
  });
});
