/**
 * 주역 점 (T12.1~T12.3): 64괘 표의 구조와 대상전 대조, 동전 → 효, 변효 수에 따른 읽는 괘, 카드 고르기.
 */
import { LINE_COUNT, type HexagramRow, type Trigram } from '@yeoksul/knowledge';
import { getIchingRows, listIchingCards } from '@yeoksul/knowledge/iching';
import { describe, expect, it } from 'vitest';

import { castHexagram, castLineOf, hexagramFullName, type IchingTables } from './cast';
import { readIching } from './reading';

const TABLES: IchingTables = {
  trigrams: getIchingRows('trigrams'),
  hexagrams: getIchingRows('hexagrams'),
};
const CARDS = listIchingCards();

/** 괘의 여섯 줄 (아래에서 위로) */
function linesOf(row: HexagramRow): string {
  const lines = (id: Trigram) => TABLES.trigrams.find((item) => item.id === id)?.lines.join('');
  return `${lines(row.lower) ?? ''}${lines(row.upper) ?? ''}`;
}

/** 번호로 찾은 괘 */
function hexagram(number: number): HexagramRow {
  const found = TABLES.hexagrams[number - 1];
  if (found === undefined) throw new Error(String(number));
  return found;
}

/** 대상전(DV-D39)이 괘마다 말하는 그림. 앞이 1괘, 뒤가 64괘 */
const IMAGE_WORDS =
  '天天 地地 雲雷 山泉 雲天 天水 地水 地水 風天 天澤 天地 天地 天火 火天 地山 雷地 澤雷 山風 澤地 風地 雷電 山火 山地 雷地 天雷 天山 山雷 澤木 水水 明明 山澤 雷風 天山 雷天 明地 明地 風火 火澤 山水 雷雨 山澤 風雷 澤天 天風 澤地 地木 澤水 木水 澤火 木火 雷雷 山山 山木 澤雷 雷電 山火 風風 澤澤 風水 澤水 澤風 山雷 水火 火水'.split(
    ' ',
  );
/** 그림 → 팔괘 */
const TRIGRAM_OF_IMAGE: Readonly<Record<string, Trigram>> = {
  天: 'qian',
  地: 'kun',
  雷: 'zhen',
  電: 'li',
  火: 'li',
  明: 'li',
  雲: 'kan',
  泉: 'kan',
  水: 'kan',
  雨: 'kan',
  山: 'gen',
  風: 'xun',
  木: 'xun',
  澤: 'dui',
};

describe('64괘 표', () => {
  it('번호가 차례대로이고 여섯 줄이 모두 다르다', () => {
    expect(TABLES.hexagrams.map((row) => row.number)).toEqual(
      Array.from(TABLES.hexagrams, (_, index) => index + 1),
    );
    expect(new Set(TABLES.hexagrams.map(linesOf)).size).toBe(TABLES.hexagrams.length);
    expect(new Set(TABLES.trigrams.map((row) => row.lines.join(''))).size).toBe(
      TABLES.trigrams.length,
    );
  });

  it('두 괘씩 짝이 서로 뒤집힌 모양이고, 뒤집어도 같은 괘는 음양이 반대다 (통행본 차례의 성질)', () => {
    const reversed = (lines: string) => Array.from(lines).reverse().join('');
    const flipped = (lines: string) =>
      Array.from(lines, (line) => (line === '1' ? '0' : '1')).join('');
    for (let number = 1; number < TABLES.hexagrams.length; number += 2) {
      const [odd, even] = [linesOf(hexagram(number)), linesOf(hexagram(number + 1))];
      expect(even, String(number)).toBe(reversed(odd) === odd ? flipped(odd) : reversed(odd));
    }
  });

  it('위아래 팔괘가 대상전이 말하는 그림과 같다 (원문 대조)', () => {
    expect(IMAGE_WORDS).toHaveLength(TABLES.hexagrams.length);
    TABLES.hexagrams.forEach((row, index) => {
      const fromText = Array.from(IMAGE_WORDS[index] ?? '', (word) => TRIGRAM_OF_IMAGE[word]);
      expect([row.lower, row.upper].sort(), row.korean).toEqual(fromText.sort());
    });
  });

  it('온 이름. 앞머리의 뢰는 뇌로 적는다', () => {
    const names = [1, 3, 11, 32, 63, 64].map((number) =>
      hexagramFullName(hexagram(number), TABLES),
    );
    expect(names).toEqual([
      '중천건(重天乾)',
      '수뢰둔(水雷屯)',
      '지천태(地天泰)',
      '뇌풍항(雷風恆)',
      '수화기제(水火既濟)',
      '화수미제(火水未濟)',
    ]);
  });
});

describe('동전', () => {
  it('앞면 0·1·2·3개가 노음·소양·소음·노양이고, 여덟 경우에서 1·3·3·1번 나온다', () => {
    expect([0, 1, 2, 3].map(castLineOf)).toEqual([
      { heads: 0, value: 6, yang: false, changing: true },
      { heads: 1, value: 7, yang: true, changing: false },
      { heads: 2, value: 8, yang: false, changing: false },
      { heads: 3, value: 9, yang: true, changing: true },
    ]);
    const sides = [0, 1];
    const throws = sides.flatMap((a) => sides.flatMap((b) => sides.map((c) => a + b + c)));
    expect([0, 1, 2, 3].map((heads) => throws.filter((item) => item === heads).length)).toEqual([
      1, 3, 3, 1,
    ]);
    for (const heads of [-1, 4, 1.5, Number.NaN]) expect(() => castLineOf(heads)).toThrow();
  });

  it('첫 번째로 던진 것이 맨 아래 효다: 아래 셋이 양, 위 셋이 음이면 태괘', () => {
    const cast = castHexagram([1, 1, 1, 2, 2, 2], TABLES);
    expect([cast.original.korean, cast.changed, cast.focus]).toEqual(['태', null, 'original']);
  });

  it('변하는 효만 바뀐다: 건괘 첫 효가 변하면 구괘', () => {
    const cast = castHexagram([3, 1, 1, 1, 1, 1], TABLES);
    expect([cast.original.number, cast.changed?.number, cast.changes]).toEqual([1, 44, 1]);
  });

  it('여섯 번이 아니면 예외', () => {
    expect(() => castHexagram([1, 1, 1], TABLES)).toThrow();
  });
});

describe('읽기', () => {
  /** 0~3을 여섯 번 고르는 4,096가지 */
  const ALL_THROWS = Array.from({ length: 4 ** LINE_COUNT }, (_, code) =>
    Array.from({ length: LINE_COUNT }, (_item, index) => Math.floor(code / 4 ** index) % 4),
  );

  it('변효 수마다 읽는 괘: 0~2 처음 괘, 3 둘 다, 4~6 바뀐 괘, 건·곤의 6은 처음 괘 (「考變占」)', () => {
    const focus = [0, 1, 2, 3, 4, 5, 6].map((count) => {
      const heads = Array.from({ length: LINE_COUNT }, (_, index) => (index < count ? 3 : 1));
      return castHexagram(heads, TABLES).focus;
    });
    expect(focus).toEqual([
      'original',
      'original',
      'original',
      'both',
      'changed',
      'changed',
      'original',
    ]);
    const other = castHexagram([3, 0, 3, 0, 3, 0], TABLES);
    expect([other.changes, other.focus]).toEqual([LINE_COUNT, 'changed']);
  });

  it('4,096가지 모두 읽는 법 한 장, 본괘 한 장, 변효 수만큼 자리 카드, 지괘는 변했을 때만. 카드가 모두 쓰인다', () => {
    const seen = new Set<string>();
    const pairs = new Set<string>();
    for (const heads of ALL_THROWS) {
      const cast = castHexagram(heads, TABLES);
      const reading = readIching(CARDS, cast);
      const counts = [
        reading.method.length,
        reading.original.length,
        reading.lines.length,
        reading.changed.length,
      ];
      expect(counts).toEqual([1, 1, cast.changes, cast.changes === 0 ? 0 : 1]);
      pairs.add(`${String(cast.original.number)}-${String(cast.changed?.number)}`);
      [reading.method, reading.original, reading.lines, reading.changed]
        .flat()
        .forEach((point) => seen.add(point.cardId));
    }
    // 괘 64가지 × 변하는 자리 64가지가 모두 다른 결과다
    expect(pairs.size).toBe(ALL_THROWS.length);
    expect(seen.size).toBe(CARDS.length);
  });

  it('건괘·곤괘의 여섯 자리가 모두 변하면 따로 둔 글이 있다고 밝힌다', () => {
    const method = (heads: number) => {
      const cast = castHexagram(
        Array.from({ length: LINE_COUNT }, () => heads),
        TABLES,
      );
      return readIching(CARDS, cast).method[0]?.cardId;
    };
    expect([method(3), method(0)]).toEqual([
      'iching-read-all-heaven-earth',
      'iching-read-all-heaven-earth',
    ]);
  });
});
