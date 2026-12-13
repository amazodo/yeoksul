import { FIVE_ELEMENTS } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import {
  branchAttributes,
  controlledElement,
  generatedElement,
  stemAttributes,
} from './attributes';

describe('천간·지지 속성', () => {
  it('천간의 음양·오행', () => {
    expect(stemAttributes('甲')).toEqual({ yinYang: 'yang', element: 'wood' });
    expect(stemAttributes('己')).toEqual({ yinYang: 'yin', element: 'earth' });
    expect(stemAttributes('癸')).toEqual({ yinYang: 'yin', element: 'water' });
  });

  it('지지의 음양·오행', () => {
    expect(branchAttributes('子')).toEqual({ yinYang: 'yang', element: 'water' });
    expect(branchAttributes('巳')).toEqual({ yinYang: 'yin', element: 'fire' });
    expect(branchAttributes('戌')).toEqual({ yinYang: 'yang', element: 'earth' });
  });
});

describe('상생·상극 (CM-D04, CM-D06)', () => {
  it('상생은 목→화→토→금→수→목으로 한 바퀴 돈다', () => {
    const order = ['wood', 'fire', 'earth', 'metal', 'water', 'wood'] as const;
    for (let index = 0; index < FIVE_ELEMENTS.length; index += 1) {
      const from = order[index];
      const to = order[index + 1];
      if (from === undefined || to === undefined) throw new Error('순서표 범위 오류');
      expect(generatedElement(from)).toBe(to);
    }
  });

  it('상극은 목→토→수→화→금→목 순서다', () => {
    expect(controlledElement('wood')).toBe('earth');
    expect(controlledElement('earth')).toBe('water');
    expect(controlledElement('water')).toBe('fire');
    expect(controlledElement('fire')).toBe('metal');
    expect(controlledElement('metal')).toBe('wood');
  });
});
