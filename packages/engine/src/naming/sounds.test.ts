/**
 * 이름의 소리 오행 (T11.2): 첫소리 나누기, 배속 두 가지, 손으로 센 이름의 관계, 한글이 아닌 입력.
 */
import { FIVE_ELEMENTS, INITIAL_SOUNDS, SOUND_ELEMENT_VARIANTS } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import {
  initialsOfElement,
  initialSoundOf,
  nameSoundsOf,
  soundRelationOf,
  soundRelationsOf,
} from './sounds';

describe('첫소리 나누기', () => {
  it('첫소리 19개를 순서대로 찾고, 줄의 첫 글자와 끝 글자가 같은 소리다', () => {
    expect(Array.from('가까나다따라마바빠사싸아자짜차카타파하', initialSoundOf)).toEqual([
      ...INITIAL_SOUNDS,
    ]);
    expect(Array.from('깋낗닣딯띻맇밓빟삫싷앃잏짛찧칳킿팋핗힣', initialSoundOf)).toEqual([
      ...INITIAL_SOUNDS,
    ]);
  });

  it('한글 한 글자가 아니면 null이다', () => {
    for (const text of ['', 'A', '金', 'ㄱ', '1', ' ', '가나']) {
      expect(initialSoundOf(text), text).toBeNull();
    }
  });
});

describe('소리 오행', () => {
  it('해례본: 어금니 목, 혀 화, 입술 토, 이 금, 목구멍 수', () => {
    const letters = FIVE_ELEMENTS.map((element) => [element, initialsOfElement(element).join('')]);
    expect(Object.fromEntries(letters)).toEqual({
      wood: 'ㄱㄲㅋ',
      fire: 'ㄴㄷㄸㅌㄹ',
      earth: 'ㅁㅂㅃㅍ',
      metal: 'ㅅㅆㅈㅉㅊ',
      water: 'ㅇㅎ',
    });
  });

  it('요즘 배속은 물과 흙만 서로 바뀐다', () => {
    const at = (variant: (typeof SOUND_ELEMENT_VARIANTS)[number]) =>
      FIVE_ELEMENTS.map((element) => initialsOfElement(element, variant).join(''));
    const [wood, fire, earth, metal, water] = at('haerye');
    expect(at('modern-naming')).toEqual([wood, fire, water, metal, earth]);
  });

  it('두 배속 모두 첫소리 19개가 한 번씩 나온다', () => {
    for (const variant of SOUND_ELEMENT_VARIANTS) {
      const all = FIVE_ELEMENTS.flatMap((element) => initialsOfElement(element, variant));
      expect([...all].sort()).toEqual([...INITIAL_SOUNDS].sort());
    }
  });
});

describe('이름 읽기', () => {
  /** 이름의 오행과 이웃한 관계 */
  function read(name: string, variant: (typeof SOUND_ELEMENT_VARIANTS)[number] = 'haerye') {
    const sounds = nameSoundsOf(name, variant);
    if (sounds === null) return null;
    return { elements: sounds.map((s) => s.element), relations: soundRelationsOf(sounds) };
  }

  it('손으로 센 이름과 같고, 배속을 바꾸면 ㅇㅎㅁㅂㅍ만 달라진다', () => {
    // 홍(ㅎ 수) 길(ㄱ 목) 동(ㄷ 화): 수생목, 목생화
    expect(read('홍길동')).toEqual({
      elements: ['water', 'wood', 'fire'],
      relations: ['generating', 'generating'],
    });
    // 요즘 배속이면 홍이 토: 목극토
    expect(read('홍길동', 'modern-naming')).toEqual({
      elements: ['earth', 'wood', 'fire'],
      relations: ['controlling', 'generating'],
    });
    // 성춘향: 금 금 수 / 외자 이름: 관계 하나
    expect(read('성춘향')?.relations).toEqual(['same', 'generating']);
    expect(read('허준')?.relations).toEqual(['generating']);
  });

  it('풀어 쓴 한글(NFD)도 읽고, 한글이 아닌 글자가 섞이면 null이다', () => {
    expect(read('홍길동'.normalize('NFD'))).toEqual(read('홍길동'));
    for (const text of ['', '홍 길동', '洪길동', 'Kim', 'ㅎㄱㄷ']) expect(read(text)).toBeNull();
  });

  it('두 오행의 관계는 순서를 바꿔도 같고, 같음 5·낳음 10·누름 10이다', () => {
    const pairs = FIVE_ELEMENTS.flatMap((a) => FIVE_ELEMENTS.map((b) => [a, b] as const));
    const relations = pairs.map(([a, b]) => soundRelationOf(a, b));
    expect(relations).toEqual(pairs.map(([a, b]) => soundRelationOf(b, a)));
    const count = (kind: string) => relations.filter((relation) => relation === kind).length;
    expect([count('same'), count('generating'), count('controlling')]).toEqual([5, 10, 10]);
  });
});
