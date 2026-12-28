import { describe, expect, it } from 'vitest';

import { checkRuleCardExpressions, checkSentence, EXPRESSION_RULES } from './expression';
import { listGunghapCards } from './gunghap';
import { nameHanjaOf } from './name-hanja';
import { getNamingRows, listNamingCards } from './naming';
import { listRuleCards } from './rules';
import { FIVE_ELEMENTS, SOUND_CLASSES } from './schema/constants';
import {
  NAME_BOND_TARGETS,
  NAME_BONDS,
  NAME_MOODS,
  NAME_TONES,
  NAME_TRAITS,
  NAME_VOWEL_TONES,
} from './schema/naming-facts';

const CARDS = listNamingCards();

describe('이름 풀이 카드 (T11.3)', () => {
  it('21장: 소리 사이 4, 필요한 기운 6, 보는 방식 2, 설명 9', () => {
    const count = (tag: string) => CARDS.filter((card) => card.then.tags.includes(tag)).length;
    expect([
      CARDS.length,
      count('flow'),
      count('needed-element'),
      count('method'),
      count('note'),
    ]).toEqual([21, 4, 6, 2, 9]);
  });

  it('개인 풀이·궁합 카드와 섞이지 않는다', () => {
    const others = new Set([...listRuleCards(), ...listGunghapCards()].map((card) => card.id));
    expect(CARDS.filter((card) => others.has(card.id))).toEqual([]);
  });

  it('모든 문장에 근거 자료 ID가 있고 확신은 낮음이며, 금지 표현이 없다', () => {
    for (const card of CARDS) {
      expect(card.sources.length, card.id).toBeGreaterThan(0);
      expect(card.confidence, card.id).toBe('low');
      expect(card.then.easy, card.id).toBeDefined();
    }
    expect(CARDS.flatMap((card) => checkRuleCardExpressions(card, EXPRESSION_RULES))).toEqual([]);
  });

  it('요즘 방식이면 그렇다고, 용신에 기대면 학파 차이가 있다고 밝힌다', () => {
    for (const card of CARDS.filter((item) => item.then.tags.includes('flow'))) {
      expect(card.then.statement, card.id).toContain('옛 글은 찾지 못했다');
    }
    for (const card of CARDS.filter((item) => item.then.tags.includes('needed-element'))) {
      expect(card.then.statement, card.id).toContain('학파');
    }
  });

  it('개명 권유와 겁주는 말이 없다 (FR-NM-05)', () => {
    const texts = CARDS.flatMap((card) => [card.then.easy ?? '', card.then.remedy ?? '']);
    for (const text of texts) {
      expect(text).not.toMatch(/개명|바꾸세요|흉한|불길|나쁜 이름이에요/);
    }
  });
});

describe('이름 표 (T11.5~T11.7)', () => {
  const candidates = getNamingRows('name-candidates');
  const characters = getNamingRows('name-characters');
  const glossed = new Set(characters.map(({ reading, hanja }) => `${reading}${hanja}`));

  it('81수, 오행의 짝 열다섯, 소리의 자리와 느낌이 빠짐없이 하나씩 있다', () => {
    expect(getNamingRows('name-numbers').map((row) => row.number)).toEqual(
      Array.from({ length: 81 }, (_, index) => index + 1),
    );
    const pairs = getNamingRows('name-flows').map(({ pair }) => [...pair].sort().join(' '));
    expect(new Set(pairs).size).toBe(15);
    expect(pairs).toHaveLength(15);
    expect(getNamingRows('name-elements').map((row) => row.element)).toEqual([...FIVE_ELEMENTS]);
    expect(
      getNamingRows('name-voices')
        .map((row) => row.soundClass)
        .sort(),
    ).toEqual([...SOUND_CLASSES].sort());
    expect(getNamingRows('name-tones').map((row) => row.tone)).toEqual([...NAME_TONES]);
    expect(getNamingRows('name-traits').map((row) => row.id)).toEqual([...NAME_TRAITS]);
  });

  it('이름 후보는 바람마다 스물여섯이고, 한자가 모두 인명용 목록에 있으며 뜻이 적혀 있다', () => {
    for (const trait of NAME_TRAITS) {
      expect(
        candidates.filter((row) => row.trait === trait),
        trait,
      ).toHaveLength(26);
    }
    for (const { name, hanja } of candidates) {
      Array.from(name).forEach((reading, index) => {
        const letter = Array.from(hanja)[index] ?? '';
        expect(
          nameHanjaOf(reading).some((item) => item.hanja === letter),
          `${name} ${letter}`,
        ).toBe(true);
        expect(glossed.has(`${reading}${letter}`), `${name} ${letter}`).toBe(true);
      });
    }
    const names = candidates.map((row) => `${row.name}${row.hanja}`);
    expect(new Set(names).size).toBe(names.length);
  });

  it('성씨와 뜻을 적은 글자가 모두 인명용 목록에 있고, 후보에 뜻이 어두운 글자가 없다', () => {
    const rows = [
      ...characters,
      ...getNamingRows('name-surnames').flatMap(({ surname, hanja }) =>
        Array.from(surname, (reading, index) => ({ reading, hanja: hanja.charAt(index) })),
      ),
    ];
    for (const { reading, hanja } of rows) {
      expect(
        nameHanjaOf(reading).map((item) => item.hanja),
        reading,
      ).toContain(hanja);
    }
    const dark = new Set(characters.filter((row) => row.care).map((row) => row.hanja));
    expect(
      candidates.flatMap((row) => Array.from(row.hanja)).filter((item) => dark.has(item)),
    ).toEqual([]);
  });

  it('성향, 울림, 부모와의 사이가 빠짐없이 하나씩 있고, 오행의 글자 예가 그 오행이다 (T11.9)', () => {
    expect(getNamingRows('name-natures').map((row) => row.element)).toEqual([...FIVE_ELEMENTS]);
    expect(getNamingRows('name-echoes').map((row) => `${row.mood} ${row.tone}`)).toEqual(
      NAME_MOODS.flatMap((mood) => NAME_VOWEL_TONES.map((tone) => `${mood} ${tone}`)),
    );
    expect(getNamingRows('name-bonds').map((row) => `${row.target} ${row.bond}`)).toEqual(
      NAME_BOND_TARGETS.flatMap((target) => NAME_BONDS.map((bond) => `${target} ${bond}`)),
    );
    for (const { element, letters } of getNamingRows('name-elements')) {
      for (const [reading, hanja] of letters) {
        const found = nameHanjaOf(reading).find((item) => item.hanja === hanja);
        expect(found?.element, `${reading} ${hanja}`).toBe(element);
      }
    }
  });

  it('바람마다 다섯 기운의 한자가 든 후보가 셋씩은 있다 (T11.9)', () => {
    const elementsOf = (name: string, hanja: string) =>
      Array.from(
        name,
        (reading, index) =>
          nameHanjaOf(reading).find((item) => item.hanja === hanja.charAt(index))?.element,
      );
    for (const trait of NAME_TRAITS) {
      const rows = candidates.filter((row) => row.trait === trait);
      for (const element of FIVE_ELEMENTS) {
        const found = rows.filter((row) => elementsOf(row.name, row.hanja).includes(element));
        expect(found.length, `${trait} ${element}`).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('원획: 물 수 변은 4획, 풀 초 머리는 6획으로 센다', () => {
    const strokesOf = (reading: string, hanja: string) =>
      nameHanjaOf(reading).find((item) => item.hanja === hanja);
    expect(strokesOf('하', '河')).toEqual({
      hanja: '河',
      strokes: 9,
      element: 'water',
      common: true,
    });
    expect(strokesOf('영', '英')?.strokes).toBe(11);
    expect(strokesOf('김', '金')).toMatchObject({ strokes: 8, element: 'metal' });
  });

  it('표의 문장에 금지 표현이 없다', () => {
    const texts = [
      ...getNamingRows('name-numbers').map((row) => row.text),
      ...getNamingRows('name-flows').map((row) => row.text),
      ...getNamingRows('name-elements').map((row) => row.text),
      ...getNamingRows('name-voices').map((row) => row.text),
      ...getNamingRows('name-tones').map((row) => row.text),
      ...candidates.map((row) => `${row.wish} 바라는 이름이에요.`),
      ...getNamingRows('name-natures').flatMap((row) => [row.nature, row.many, row.missing]),
      ...getNamingRows('name-echoes').map((row) => row.text),
      ...getNamingRows('name-bonds').map((row) => row.text),
    ];
    for (const text of texts) expect(checkSentence(text), text).toEqual([]);
    expect(new Set(texts).size).toBe(texts.length);
  });
});
