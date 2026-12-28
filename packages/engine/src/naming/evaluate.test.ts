/**
 * 이름의 종합 (T11.5·T11.6): 홀소리와 끝소리, 네 시기의 수, 81수의 갈래, 삼원오행, 점수.
 */
import { getNamingRows } from '@yeoksul/knowledge/naming';
import { nameHanjaOf } from '@yeoksul/knowledge/name-hanja';
import { describe, expect, it } from 'vitest';

import { evaluateName, nameScoreOf, NAME_WEIGHTS, type NameLetter } from './evaluate';
import { NO_PEOPLE, type NamePeople } from './people';
import { nameEndingToneOf, nameVowelToneOf } from './letters';
import {
  elementOfNumber,
  hasMixedParity,
  numberKindOf,
  periodNumbersOf,
  threeElementsOf,
  wrapNameNumber,
} from './numbers';

const NUMBERS = getNamingRows('name-numbers');
const COUNTS = { wood: 2, fire: 2, earth: 2, metal: 1, water: 1 };
/** 용신을 정하지 않은 사주만 넣었을 때 */
const OWNER: NamePeople = {
  owner: { dayElement: 'wood', counts: COUNTS, eokbu: { status: 'undecided' } as never },
  parents: [],
};

/** 고른 한자의 획수와 오행 */
function lettersOf(readings: string, hanja: string): NameLetter[] {
  return Array.from(readings, (reading, index) => {
    const found = nameHanjaOf(reading).find((item) => item.hanja === hanja.charAt(index));
    if (found === undefined) throw new Error(`${reading} ${hanja}`);
    return found;
  });
}

describe('홀소리와 끝소리', () => {
  it('밝은 홀소리와 깊은 홀소리의 섞임을 가른다', () => {
    expect(nameVowelToneOf('가온')).toBe('bright');
    expect(nameVowelToneOf('유연')).toBe('dark');
    expect(nameVowelToneOf('도윤')).toBe('mixed');
    expect(nameVowelToneOf('은지')).toBe('plain');
    expect([nameEndingToneOf('도윤'), nameEndingToneOf('지우')]).toEqual(['closed', 'open']);
  });
});

describe('획수', () => {
  // 김(金 8) 건(健 11) 우(宇 6)
  const strokes = { surname: [8], given: [11, 6] };

  it('손으로 셈한 네 시기의 수: 金健宇', () => {
    expect(lettersOf('김건우', '金健宇').map((letter) => letter.strokes)).toEqual([8, 11, 6]);
    expect(periodNumbersOf(strokes, NUMBERS).map((item) => item.number)).toEqual([17, 19, 14, 25]);
    expect(periodNumbersOf(strokes, NUMBERS).map((item) => item.kind)).toEqual([
      'good',
      'care',
      'care',
      'good',
    ]);
  });

  it('외자 이름은 초년이 이름의 획수이고 나머지는 성과의 합이다. 석 자 이름은 뒤를 합친다', () => {
    const single = periodNumbersOf({ surname: [8], given: [11] }, NUMBERS);
    expect(single.map((item) => item.number)).toEqual([11, 19, 19, 19]);
    const triple = periodNumbersOf({ surname: [8], given: [3, 4, 5] }, NUMBERS);
    expect(triple.map((item) => item.number)).toEqual([12, 11, 17, 20]);
  });

  it('81을 넘으면 80을 빼고, 갈래는 자료 셋의 평균으로 정한다', () => {
    expect([wrapNameNumber(81), wrapNameNumber(82), wrapNameNumber(100)]).toEqual([81, 2, 20]);
    const count = (kind: string) => NUMBERS.filter((row) => numberKindOf(row) === kind).length;
    expect([count('good'), count('mixed'), count('care')]).toEqual([35, 11, 35]);
  });

  it('끝수의 오행과 삼원오행, 홀짝', () => {
    expect([1, 3, 5, 7, 9, 10, 20].map(elementOfNumber)).toEqual([
      'wood',
      'fire',
      'earth',
      'metal',
      'water',
      'water',
      'water',
    ]);
    // 천 9 수, 인 19 수, 지 17 금
    expect(threeElementsOf(strokes)).toEqual(['water', 'water', 'metal']);
    expect(hasMixedParity(strokes)).toBe(true);
    expect(hasMixedParity({ surname: [8], given: [6, 4] })).toBe(false);
  });
});

describe('점수', () => {
  it('무게의 합은 100이고, 다 채우면 100점이다. 없는 갈래는 빼고 다시 나눈다', () => {
    expect(Object.values(NAME_WEIGHTS).reduce((sum, value) => sum + value, 0)).toBe(100);
    const full = Object.fromEntries(Object.keys(NAME_WEIGHTS).map((key) => [key, 1]));
    expect(nameScoreOf(full)).toEqual({ score: 100, grade: 'great' });
    expect(nameScoreOf({ sound: 1, tone: 0 }).score).toBe(80);
  });

  it('한자를 고르기 전에는 소리만, 고르면 획수까지 본다', () => {
    const base = { surname: '김', given: '건우' };
    const plain = evaluateName({ ...base, letters: null }, OWNER, NUMBERS);
    expect(Object.keys(plain?.parts ?? {})).not.toContain('numbers');
    const letters = { surname: lettersOf('김', '金'), given: lettersOf('건우', '健宇') };
    const full = evaluateName({ ...base, letters }, OWNER, NUMBERS);
    expect(full?.periods).toHaveLength(4);
    expect(Object.keys(full?.parts ?? {})).toEqual(expect.arrayContaining(['numbers', 'three']));
    expect(evaluateName({ surname: '김', given: '', letters: null }, OWNER, NUMBERS)).toBeNull();
  });
});

describe('필요한 기운 (T11.9)', () => {
  it('성의 소리는 세지 않는다: 김(목)은 나무의 기운이 필요해도 채운 것이 아니다', () => {
    const roles = [{ role: 'yongsin', element: 'wood' }];
    const eokbu = { status: 'decided', provisional: false, roles } as never;
    const people: NamePeople = {
      owner: { dayElement: 'fire', counts: COUNTS, eokbu },
      parents: [],
    };
    const needOf = (given: string) =>
      evaluateName({ surname: '김', given, letters: null }, people, NUMBERS)?.need;
    expect(needOf('건우')).toBe('fills');
    expect(needOf('서진')).toBe('none');
  });
});

describe('사주 없이 (T11.8)', () => {
  const letters = { surname: lettersOf('김', '金'), given: lettersOf('건우', '健宇') };

  it('사주와 부모의 몫을 빼고 소리와 획수로만 셈한다', () => {
    const subject = { surname: '김', given: '건우', letters };
    const evaluation = evaluateName(subject, NO_PEOPLE, NUMBERS);
    expect(evaluation?.need).toBeNull();
    expect(evaluation?.comparison).toMatchObject({ needed: null, provisional: false, grades: [] });
    expect(Object.keys(evaluation?.parts ?? {}).sort()).toEqual([
      'numbers',
      'parity',
      'sound',
      'three',
      'tone',
    ]);
    expect([evaluation?.balance, evaluation?.family]).toEqual([null, null]);
    expect(evaluateName(subject, OWNER, NUMBERS)?.parts).toHaveProperty('balance');
  });
});
