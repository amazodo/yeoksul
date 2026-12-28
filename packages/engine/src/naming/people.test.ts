/**
 * 이름과 사람들 (T11.9·T11.10): 부모의 기운과 이름, 사주에 보태는 기운, 적은 기운, 겹치는 글자, 점수에 넣는 것.
 */
import { FIVE_ELEMENTS, NAME_BONDS, type FiveElement } from '@yeoksul/knowledge';
import { getNamingRows } from '@yeoksul/knowledge/naming';
import { describe, expect, it } from 'vitest';

import type { EokbuJudgment } from '../chart/special-structures';
import type { NameOwner } from './compare';
import { evaluateName } from './evaluate';
import {
  abundantOf,
  missingOf,
  nameBalanceOf,
  nameBondOf,
  nameFamilyOf,
  scarceElementsOf,
  type NameParent,
  type NamePeople,
  type NameTraits,
  type ParentRole,
} from './people';
import { nameSoundsOf } from './sounds';

const NUMBERS = getNamingRows('name-numbers');

/** 오행 수를 목 화 토 금 수 차례로 넣은 사주 */
function saju(
  dayElement: FiveElement,
  numbers: readonly [number, number, number, number, number],
  needed: FiveElement | null = null,
): NameOwner {
  const [wood, fire, earth, metal, water] = numbers;
  const eokbu = (needed === null
    ? { status: 'undecided' }
    : {
        status: 'decided',
        provisional: false,
        roles: [{ role: 'yongsin', element: needed }],
      }) as unknown as EokbuJudgment;
  return { dayElement, counts: { wood, fire, earth, metal, water }, eokbu };
}

/** 이름의 소리 (해례본) */
function soundsOf(name: string) {
  const sounds = nameSoundsOf(name);
  if (sounds === null) throw new Error(name);
  return sounds;
}

/** 이름에서 볼 것 */
function traits(name: string, hanja: NameTraits['hanja'] = []): NameTraits {
  return { sounds: soundsOf(name), hanja };
}

/** 부모 한 사람 */
function parent(role: ParentRole, who: NameOwner | null, name = ''): NameParent {
  return { role, saju: who, sounds: name === '' ? [] : soundsOf(name) };
}

describe('부모의 기운과 다른 기운', () => {
  it('어느 두 오행이든 다섯 사이 가운데 하나이고, 한 오행에서 다섯 사이가 한 번씩 나온다', () => {
    for (const element of FIVE_ELEMENTS) {
      const bonds = FIVE_ELEMENTS.map((other) => nameBondOf(element, other));
      expect([...bonds].sort()).toEqual([...NAME_BONDS].sort());
    }
    expect(nameBondOf('water', 'wood')).toBe('feeds');
    expect(nameBondOf('wood', 'water')).toBe('fed');
    expect(nameBondOf('wood', 'earth')).toBe('guides');
    expect(nameBondOf('wood', 'metal')).toBe('tempers');
  });
});

describe('사주에 이름이 보태는 기운', () => {
  const owner = saju('wood', [4, 2, 2, 0, 0], 'metal');

  it('셋부터 많은 기운, 하나도 없으면 없는 기운이다', () => {
    expect(abundantOf(owner)).toEqual(['wood']);
    expect(missingOf(owner)).toEqual(['metal', 'water']);
  });

  it('많은 기운을 또 더하면 낮고, 없던 기운을 더하면 높다. 필요한 기운은 많아도 짐이 아니다', () => {
    // 가 목, 아 수, 마 토
    expect(nameBalanceOf(owner, traits('가가'))).toMatchObject({ loads: ['wood'], gains: [] });
    expect(nameBalanceOf(owner, traits('아마'))).toMatchObject({ loads: [], gains: ['water'] });
    const rateOf = (name: string) => nameBalanceOf(owner, traits(name)).rate;
    expect(rateOf('아마')).toBeGreaterThan(rateOf('가아'));
    expect(rateOf('가아')).toBeGreaterThan(rateOf('가가'));
    const needy = saju('fire', [4, 1, 1, 1, 1], 'wood');
    expect(nameBalanceOf(needy, traits('가가')).loads).toEqual([]);
  });
});

describe('부모와 이름', () => {
  const father = saju('water', [1, 1, 0, 3, 3]);
  const mother = saju('fire', [2, 3, 1, 1, 1]);

  it('부모를 넣지 않으면 없고, 사주를 모아 가장 적은 기운을 이름이 담았는지 본다', () => {
    expect(nameFamilyOf({ owner: null, parents: [] }, traits('건우'))).toBeNull();
    expect(scarceElementsOf([father, mother])).toEqual(['earth']);
    const people = {
      owner: null,
      parents: [parent('father', father), parent('mother', mother)],
    };
    const filled = nameFamilyOf(people, traits('건우', ['wood', 'earth']));
    const empty = nameFamilyOf(people, traits('건우', ['wood', 'wood']));
    expect([filled?.scarce, filled?.filled, empty?.filled]).toEqual([['earth'], ['earth'], []]);
    expect(filled?.rate ?? 0).toBeGreaterThan(empty?.rate ?? 1);
    // 첫 글자의 한자(목): 물은 나무를 낳고, 나무는 불을 낳는다
    expect(filled?.parents.map((item) => item.toName)).toEqual(['feeds', 'fed']);
    expect(filled?.parents.map((item) => item.toChild)).toEqual([null, null]);
  });

  it('아이의 사주가 있으면 부모의 많은 기운이 필요한 기운을 채우는지 보고, 적은 기운은 묻지 않는다', () => {
    const child = saju('wood', [1, 3, 3, 1, 0], 'water');
    const people = { owner: child, parents: [parent('father', father)] };
    const family = nameFamilyOf(people, traits('건우'));
    expect(family?.parents[0]).toMatchObject({
      toChild: 'feeds',
      support: { element: 'water', grade: 'fills' },
    });
    expect(family?.scarce).toEqual([]);
  });

  it('이름만 넣은 부모는 겹치는 글자와 첫소리를 보고, 똑같은 이름은 0점이다', () => {
    const fitOf = (name: string) =>
      nameFamilyOf({ owner: null, parents: [parent('father', null, '건호')] }, traits(name));
    expect(fitOf('건우')?.parents[0]?.name).toMatchObject({ shared: ['건'], isSame: false });
    expect(fitOf('건호')).toMatchObject({ rate: 0, parents: [{ name: { isSame: true } }] });
    expect(fitOf('도윤')?.rate).toBe(1);
  });

  it('이름을 넣기 전에도 부모와 아이의 사이는 나오고, 점수의 몫은 없다', () => {
    const people = { owner: mother, parents: [parent('father', father)] };
    const family = nameFamilyOf(people, { sounds: [], hanja: [] });
    expect(family?.parents[0]).toMatchObject({ toChild: 'guides', toName: null, name: null });
    expect(family?.rate).toBeNull();
  });
});

describe('종합 점수', () => {
  it('사주와 부모를 넣은 만큼만 갈래가 늘어난다', () => {
    const subject = { surname: '김', given: '건우', letters: null };
    const partsOf = (people: NamePeople) =>
      Object.keys(evaluateName(subject, people, NUMBERS)?.parts ?? {}).sort();
    const owner = saju('wood', [1, 3, 3, 1, 0], 'water');
    const parents = [parent('mother', null, '서연')];
    expect(partsOf({ owner: null, parents: [] })).toEqual(['sound', 'tone']);
    expect(partsOf({ owner: null, parents })).toEqual(['family', 'sound', 'tone']);
    expect(partsOf({ owner, parents })).toEqual(['balance', 'family', 'need', 'sound', 'tone']);
  });
});
