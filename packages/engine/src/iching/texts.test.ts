/**
 * 괘사와 효사 (T12.5): 「考變占」대로 고른 읽을 글, 길흉의 말에 따른 점수, 4,096가지 모두의 점수 범위.
 */
import { LINE_COUNT, type IchingSignKind } from '@yeoksul/knowledge';
import { getIchingRows } from '@yeoksul/knowledge/iching';
import { describe, expect, it } from 'vitest';

import { FORTUNE_GRADES } from '../fortune';
import { castHexagram, type IchingTables } from './cast';
import { readingTextsOf, scoreCast, scoreOfKinds, type IchingTextTables } from './texts';

const TABLES: IchingTables = {
  trigrams: getIchingRows('trigrams'),
  hexagrams: getIchingRows('hexagrams'),
};
const TEXTS: IchingTextTables = {
  texts: getIchingRows('iching-texts'),
  signs: getIchingRows('iching-signs'),
};

/** 던진 결과 → 읽을 글의 자리: '처음 1 second 주' */
function picks(heads: readonly number[]): string[] {
  const cast = castHexagram(heads, TABLES);
  return readingTextsOf(cast, TEXTS.texts).map(({ from, row, isMain }) =>
    [from, String(row.hexagram), row.place, isMain ? 'main' : 'side'].join(' '),
  );
}

describe('읽을 글 (「考變占」)', () => {
  it('변효가 없으면 본괘 괘사, 하나면 그 효, 둘이면 두 효이고 위 효가 주다', () => {
    expect(picks([1, 1, 1, 1, 1, 1])).toEqual(['original 1 whole main']);
    expect(picks([1, 3, 1, 1, 1, 1])).toEqual(['original 1 second main']);
    expect(picks([3, 1, 1, 3, 1, 1])).toEqual(['original 1 first side', 'original 1 fourth main']);
  });

  it('셋이면 두 괘의 괘사, 넷이면 지괘의 변하지 않은 두 효이고 아래 효가 주다', () => {
    expect(picks([3, 3, 3, 1, 1, 1])).toEqual(['original 1 whole main', 'changed 12 whole main']);
    expect(picks([3, 3, 3, 3, 1, 1])).toEqual(['changed 20 fifth main', 'changed 20 top side']);
    expect(picks([3, 3, 3, 3, 3, 1])).toEqual(['changed 23 top main']);
  });

  it('여섯이면 지괘 괘사, 건괘와 곤괘는 用九·用六', () => {
    expect(picks([3, 0, 3, 0, 3, 0])).toEqual(['changed 64 whole main']);
    expect(picks([3, 3, 3, 3, 3, 3])).toEqual(['original 1 all main']);
    expect(picks([0, 0, 0, 0, 0, 0])).toEqual(['original 2 all main']);
  });
});

describe('점수', () => {
  it.each<[readonly IchingSignKind[], number]>([
    [[], 60],
    [['great', 'clear'], 95],
    [['good'], 80],
    [['good', 'good'], 90],
    [['smooth', 'smooth'], 70],
    [['clear'], 60],
    [['care'], 40],
    [['care', 'clear'], 50],
    [['care', 'good'], 60],
    [['bad'], 30],
    [['bad', 'clear'], 45],
    [['bad', 'good'], 55],
    [['bad', 'bad'], 15],
  ])('%j → %d', (kinds, score) => {
    expect(scoreOfKinds(kinds)).toBe(score);
  });

  it('건괘 둘째 효(利見大人)는 길, 귀매괘 괘사(征凶，無攸利)는 대흉이다', () => {
    const heaven = scoreCast(castHexagram([1, 3, 1, 1, 1, 1], TABLES), TEXTS);
    expect([heaven.score, heaven.grade]).toEqual([70, 'good']);
    const marriage = scoreCast(castHexagram([1, 1, 2, 1, 2, 2], TABLES), TEXTS);
    expect([marriage.texts[0]?.row.hexagram, marriage.score, marriage.grade]).toEqual([
      54,
      15,
      'terrible',
    ]);
  });

  it('두 글이면 주로 보는 글을 두 배로 센다', () => {
    const { score, texts } = scoreCast(castHexagram([3, 1, 1, 3, 1, 1], TABLES), TEXTS);
    const [side, main] = texts.map((text) => text.score);
    expect(score).toBe(Math.round(((side ?? 0) + (main ?? 0) * 2) / 3));
  });

  it('4,096가지 모두 글이 있고, 다섯 등급이 다 나오며 흉과 대흉은 셋 중 하나가 안 된다', () => {
    const total = 4 ** LINE_COUNT;
    const counts = new Map(FORTUNE_GRADES.map((grade) => [grade, 0]));
    for (let code = 0; code < total; code += 1) {
      const heads = Array.from({ length: LINE_COUNT }, (_, i) => Math.floor(code / 4 ** i) % 4);
      const { grade } = scoreCast(castHexagram(heads, TABLES), TEXTS);
      counts.set(grade, (counts.get(grade) ?? 0) + 1);
    }
    expect([...counts.values()].every((count) => count > 0)).toBe(true);
    expect((counts.get('bad') ?? 0) + (counts.get('terrible') ?? 0)).toBeLessThan(total / 3);
  });
});
