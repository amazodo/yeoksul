/**
 * 사주와 부모님을 이름과 묶은 풀이 (T11.9·T11.10): 넣은 만큼만 나오고, 문장에 금지 표현이 없고, 필요한 기운을 담은 이름이 먼저 온다.
 */
import {
  calculateSaju,
  nameSoundsOf,
  NO_PEOPLE,
  type BirthInput,
  type CalculationResult,
  type EokbuJudgment,
  type NameOwner,
  type NamePeople,
} from '@yeoksul/engine';
import { FIVE_ELEMENTS, NAME_TRAITS, type FiveElement } from '@yeoksul/knowledge';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { candidatesOf } from './name-candidates';
import { initialChoiceOf } from './name-letters';
import { nameReportOf, namingReferenceOf } from './name-report';
import { nameOwnerOf } from './naming-view';
import { namePeopleOf, orderTextOf } from './people';
import { PEOPLE_SENTENCES, peopleReportOf, type PeopleReport } from './people-report';
import { nameFormSchema } from './schema';

const SEOUL = { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 } as const;
const NO_NAMES = { fatherName: '', motherName: '' };

/** 서울에서 태어난 사람의 결과 */
function resultOf(
  [year, month, day]: readonly [number, number, number],
  sex: BirthInput['sex'],
  time: BirthInput['time'] = { known: true, hour: 14, minute: 30 },
): CalculationResult {
  const date = { calendar: 'solar', year, month, day } as const;
  const outcome = calculateSaju({ date, time, sex, place: SEOUL });
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

const CHILD = resultOf([2026, 12, 1], 'female');
const FATHER = resultOf([1988, 3, 12], 'male');
const MOTHER = resultOf([1990, 5, 15], 'female');

/** 필요한 기운만 정한 사주 */
function needing(needed: FiveElement): NameOwner {
  const counts = { wood: 2, fire: 2, earth: 2, metal: 1, water: 1 };
  const roles = [{ role: 'yongsin', element: needed }];
  const eokbu = { status: 'decided', provisional: false, roles } as unknown as EokbuJudgment;
  return { dayElement: 'wood', counts, eokbu };
}

/** 이름과 사람들의 풀이 */
function reportOf(people: NamePeople, givenName: string, hanja = ''): PeopleReport {
  const entry = { surname: '김', givenName };
  const report = nameReportOf(entry, initialChoiceOf(entry, hanja), people, 'haerye');
  return peopleReportOf(people, report?.evaluation ?? null, givenName);
}

/** 풀이의 모든 문장 */
function textsOf({ saju, match, family, direction }: PeopleReport): string[] {
  return [
    ...(saju === null ? [] : [saju.text, saju.note ?? '']),
    ...match.map((item) => item.text),
    ...(family?.parents.map((item) => item.text) ?? []),
    family?.scarce ?? '',
    direction ?? '',
  ].filter((text) => text !== '');
}

describe('함께 볼 사람', () => {
  it('넣지 않은 부모는 빠지고, 이름만 넣은 부모도 들어간다. 부모 이름은 비워도 된다', () => {
    const results = { owner: null, father: null, mother: MOTHER };
    const people = namePeopleOf(results, { ...NO_NAMES, fatherName: '건호' }, 'haerye');
    expect(people.owner).toBeNull();
    expect(people.parents.map(({ role, saju }) => [role, saju === null])).toEqual([
      ['father', true],
      ['mother', false],
    ]);
    const none = namePeopleOf({ owner: null, father: null, mother: null }, NO_NAMES, 'haerye');
    expect(none).toEqual(NO_PEOPLE);
    const values = { surname: '김', givenName: '', fatherName: '김 건호', motherName: '' };
    expect(nameFormSchema.safeParse(values).success).toBe(false);
  });

  it('추천 차례의 말은 넣은 사람을 따른다', () => {
    const owner = nameOwnerOf(CHILD);
    const parents = [{ role: 'father', saju: null, sounds: nameSoundsOf('건호') ?? [] }] as const;
    expect(orderTextOf(NO_PEOPLE, false)).toBe('성과 잘 어울리는 차례로 보여 드려요.');
    expect(orderTextOf({ owner, parents: [] }, true)).toContain('성과 사주를 함께 보고');
    expect(orderTextOf({ owner: null, parents }, false)).toContain('성과 부모님을 함께 보고');
    expect(orderTextOf({ owner, parents }, true)).toContain('성과 사주, 부모님을 함께 보고');
  });
});

describe('넣은 만큼의 풀이', () => {
  const all = namePeopleOf({ owner: CHILD, father: FATHER, mother: MOTHER }, NO_NAMES, 'haerye');

  it('아무도 넣지 않으면 비어 있어, 이름만 본 풀이와 같다', () => {
    const empty = { saju: null, match: [], family: null, direction: null };
    expect(reportOf(NO_PEOPLE, '건우', '健宇')).toEqual(empty);
    expect(reportOf(NO_PEOPLE, '')).toEqual(empty);
  });

  it('사주를 넣으면 오행의 수와 성향, 이름과의 풀이 셋이 나오고, 시각을 모르면 알린다', () => {
    const people = { owner: nameOwnerOf(CHILD), parents: [] };
    const { saju, match, family, direction } = reportOf(people, '건우', '健宇');
    expect(saju?.chips.reduce((sum, { count }) => sum + count, 0)).toBe(8);
    expect(saju?.note).toBeNull();
    expect(match.map((item) => item.label)).toEqual(['필요한 기운', '기운의 균형', '성향과 울림']);
    expect([family, direction]).toEqual([null, null]);
    const unknown = nameOwnerOf(resultOf([2026, 12, 1], 'female', { known: false }));
    expect(reportOf({ owner: unknown, parents: [] }, '건우').saju?.note).toContain('여섯 글자');
  });

  it('부모님만 넣어도 적은 기운과 담으면 좋은 기운이 나온다', () => {
    const people = { ...all, owner: null };
    const before = reportOf(people, '');
    expect(before.family?.scarce).toContain('두 분의 사주를 보면');
    expect(before.family?.parents[0]?.text).toMatch(/^아버지는 .+성향이에요\.$/u);
    expect(before.direction).toMatch(/기운을 담으면 균형이 좋아져요/);
    const after = reportOf(people, '건우', '健宇');
    expect(after.family?.parents.map((item) => item.role)).toEqual(['father', 'mother']);
    expect(after.direction).toBeNull();
    const single = reportOf({ owner: null, parents: all.parents.slice(0, 1) }, '건우');
    expect(single.family?.scarce).toContain('아버지의 사주를 보면');
  });

  it('부모와 이름이 같거나 글자가 겹치면 알린다', () => {
    const namedOf = (fatherName: string) =>
      namePeopleOf(
        { owner: null, father: null, mother: null },
        { ...NO_NAMES, fatherName },
        'haerye',
      );
    expect(reportOf(namedOf('건우'), '건우').family?.parents[0]?.text).toContain('이름이 똑같아요');
    expect(reportOf(namedOf('건호'), '건우').family?.parents[0]?.text).toContain("'건' 글자가");
    expect(reportOf(namedOf('도윤'), '건우').family?.parents[0]?.text).toContain('첫소리가');
  });

  it('참고에는 넣은 사람의 설명만 붙는다', () => {
    const idsOf = (people: NamePeople) =>
      namingReferenceOf(null, people).cards.map((card) => card.id);
    expect(idsOf(all)).toEqual(expect.arrayContaining(['naming-note-saju', 'naming-note-family']));
    expect(idsOf(NO_PEOPLE).filter((id) => /note-(?:saju|family)/u.test(id))).toEqual([]);
  });

  it('화면의 문장에 금지 표현과 비어 있는 자리가 없다', () => {
    const names = [
      ['건우', '健宇'],
      ['서연', '瑞姸'],
      ['솔', ''],
      ['', ''],
    ] as const;
    const groups = [
      all,
      { ...all, owner: null },
      ...FIVE_ELEMENTS.map((needed) => ({ ...all, owner: needing(needed) })),
      namePeopleOf(
        { owner: CHILD, father: FATHER, mother: null },
        { fatherName: '건호', motherName: '서연' },
        'haerye',
      ),
    ];
    const texts = [
      ...Object.values(PEOPLE_SENTENCES),
      ...groups.flatMap((people) => [
        orderTextOf(people, true),
        orderTextOf(people, false),
        ...names.flatMap(([name, hanja]) => textsOf(reportOf(people, name, hanja))),
      ]),
    ];
    for (const text of new Set(texts)) {
      expect(checkSentence(text), text).toEqual([]);
      expect(text).not.toMatch(/undefined|null| {2}|DV-D|상극|용신/u);
    }
  });
});

describe('사주에 맞춘 추천 (FR-NM-13)', () => {
  it('어느 바람과 어느 기운이든, 위의 셋은 필요한 기운을 담았다', () => {
    for (const trait of NAME_TRAITS) {
      for (const needed of FIVE_ELEMENTS) {
        const people = { owner: needing(needed), parents: [] };
        const props = { surname: '김', surnameHanja: ['金'], trait, who: 'both' } as const;
        const top = candidatesOf(props, people, 'haerye').slice(0, 3);
        const carried = top.filter((item) => item.carries !== null && item.result.score >= 70);
        expect(carried.length, `${trait} ${needed}`).toBe(3);
      }
    }
  });

  it('부모님만 넣으면 두 분에게 적은 기운을 담은 이름을 알린다', () => {
    const people = namePeopleOf(
      { owner: null, father: FATHER, mother: MOTHER },
      NO_NAMES,
      'haerye',
    );
    const props = { surname: '김', surnameHanja: ['金'], trait: 'health', who: 'both' } as const;
    const carried = candidatesOf(props, people, 'haerye').filter((item) => item.carries !== null);
    expect(carried.length).toBeGreaterThan(0);
    expect(carried[0]?.carries).toContain('부모님에게 적은');
  });
});
