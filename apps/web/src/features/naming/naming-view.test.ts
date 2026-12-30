/**
 * 이름 풀이 화면의 재료 (T11.4): 입력 검사, 한자, 종합 풀이, 이름 후보, 어울리는 첫소리.
 */
import {
  calculateSaju,
  NO_PEOPLE,
  type CalculationResult,
  type NameOwner,
  type NamePeople,
} from '@yeoksul/engine';
import { FIVE_ELEMENTS, SOUND_ELEMENT_VARIANTS } from '@yeoksul/knowledge';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { candidatesOf, whoOf } from './name-candidates';
import {
  chosenHanjaOf,
  hanjaLabel,
  hanjaOptionsOf,
  initialChoiceOf,
  nameSubjectOf,
} from './name-letters';
import { POINT_SENTENCES, POINT_TIPS } from './name-points';
import { HANJA_HINT, NAME_SUMMARIES, nameReportOf, namingReferenceOf } from './name-report';
import { nameOwnerOf, NAMING_CAUTION, NO_SAJU_NOTE, suggestionOf } from './naming-view';
import { namePeopleOf } from './people';
import { nameFormSchema } from './schema';

/** 1990-05-15 14:30 서울 종로 (대표 사례) */
function sampleResult(): CalculationResult {
  const outcome = calculateSaju({
    date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
    time: { known: true, hour: 14, minute: 30 },
    sex: 'female',
    place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
  });
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

/** 용신을 정하지 않은 사주 */
const UNDECIDED = {
  dayElement: 'wood',
  counts: { wood: 2, fire: 2, earth: 2, metal: 1, water: 1 },
  eokbu: { status: 'undecided' },
} as unknown as NameOwner;

/** 이름 주인의 사주만 넣었을 때 */
function peopleWith(owner: NameOwner): NamePeople {
  return { owner, parents: [] };
}

describe('이름 입력', () => {
  it('한글 성 한두 글자와 이름 네 글자까지, 이름은 비워도 된다', () => {
    const parse = (surname: string, givenName: string) =>
      nameFormSchema.safeParse({ surname, givenName, fatherName: '', motherName: '' });
    expect(parse(' 남궁 ', '민수'.normalize('NFD')).data).toEqual({
      surname: '남궁',
      givenName: '민수',
      fatherName: '',
      motherName: '',
    });
    expect(parse('김', '').success).toBe(true);
    for (const [surname, givenName] of [
      ['', '민수'],
      ['金', '민수'],
      ['김', 'Minsu'],
      ['김', '민 수'],
      ['김', 'ㅁㅅ'],
      ['김수한', ''],
      ['김', '가나다라마'],
    ] as const) {
      expect(parse(surname, givenName).success, `${surname}/${givenName}`).toBe(false);
    }
  });
});

describe('한자', () => {
  it('성은 흔한 한자를 처음에 고르고, 이름은 비워 둔다. 다 골라야 획수로 본다', () => {
    const entry = { surname: '남궁', givenName: '건우' };
    expect(initialChoiceOf(entry)).toEqual(['南', '宮', '', '']);
    expect(chosenHanjaOf(entry, initialChoiceOf(entry))).toBeNull();
    expect(nameSubjectOf(entry, initialChoiceOf(entry)).letters).toBeNull();
    const chosen = nameSubjectOf(entry, initialChoiceOf(entry, '健宇')).letters;
    expect(chosen?.surname.map((letter) => letter.strokes)).toEqual([9, 10]);
    expect(chosen?.given.map((letter) => letter.strokes)).toEqual([11, 6]);
  });

  it('뜻을 적어 둔 글자가 앞에 오고, 뜻이 어두운 글자는 뒤로 가며 표시가 붙는다', () => {
    const { common, others } = hanjaOptionsOf('사');
    const dark = others.find((item) => item.hanja === '死');
    expect(common.some((item) => item.hanja === '死')).toBe(false);
    expect(dark && hanjaLabel(dark)).toBe('死 죽을 사 (6획) · 뜻이 어두워요');
    expect(hanjaOptionsOf('건').common[0]?.meaning).not.toBeNull();
  });
});

describe('종합 풀이', () => {
  const entry = { surname: '김', givenName: '건우' };

  it('이름을 비우면 풀이가 없고, 한자를 고르면 뜻과 네 시기가 더해진다', () => {
    const owner = peopleWith(nameOwnerOf(sampleResult()));
    const empty = { surname: '김', givenName: '' };
    expect(nameReportOf(empty, initialChoiceOf(empty), owner, 'haerye')).toBeNull();
    const plain = nameReportOf(entry, initialChoiceOf(entry), owner, 'haerye');
    expect([plain?.meaning, plain?.periods, plain?.balance]).toEqual([null, [], null]);
    const full = nameReportOf(entry, initialChoiceOf(entry, '健宇'), owner, 'haerye');
    expect(full?.title).toBe('김건우 (金健宇)');
    expect(full?.meaning).toMatch(/^健\(굳셀 건\), 宇\(집 우\) 글자로 이룬 이름이에요\. 튼튼한/);
    expect(full?.periods.map((item) => item.number)).toEqual([17, 19, 14, 25]);
    expect(full?.flows.map((item) => item.letters)).toEqual(['김·건', '건·우']);
  });

  it('참고에 셈한 내역과 방법의 설명이 있고, 용신을 정하지 않아도 풀이가 나온다', () => {
    const report = nameReportOf(
      entry,
      initialChoiceOf(entry, '健宇'),
      peopleWith(UNDECIDED),
      'haerye',
    );
    const { basis, parts, cards } = namingReferenceOf(report, peopleWith(UNDECIDED));
    expect(basis).toContain('이 서비스가 정한 기준');
    expect(parts).toHaveLength(6);
    expect(cards.map((card) => card.id)).toContain('naming-note-numbers');
    expect(namingReferenceOf(null, NO_PEOPLE).basis).toBeNull();
  });

  it('화면의 문장에 금지 표현이 없다', () => {
    const owner = peopleWith(nameOwnerOf(sampleResult()));
    for (const [givenName, hanja] of [
      ['건우', '健宇'],
      ['서연', '瑞姸'],
      ['사라', '死羅'],
      ['솔', ''],
    ] as const) {
      const target = { surname: '박', givenName };
      const report = nameReportOf(target, initialChoiceOf(target, hanja), owner, 'modern-naming');
      if (report === null) throw new Error(givenName);
      const { basis, notes } = namingReferenceOf(report, owner);
      const texts = [
        ...[NAMING_CAUTION, NO_SAJU_NOTE, HANJA_HINT, ...Object.values(NAME_SUMMARIES)],
        ...[report.impression, report.meaning ?? '', report.balance ?? ''],
        ...[basis ?? '', report.flowTip ?? '', ...notes.map((note) => note.text)],
        ...[...Object.values(POINT_SENTENCES), ...Object.values(POINT_TIPS)],
        ...[...report.points.goods, ...report.points.lacks].map((point) => point.text),
      ];
      for (const text of texts) expect(checkSentence(text), text).toEqual([]);
    }
  });
});

describe('이름 후보', () => {
  it('필요한 기운을 담은 이름이 먼저, 그 안에서는 점수가 높은 차례로 보이고, 성에 따라 달라진다', () => {
    const owner = peopleWith(nameOwnerOf(sampleResult()));
    const listOf = (surname: string, hanja: string, who: 'boy' | 'girl' | 'both') =>
      candidatesOf({ surname, surnameHanja: [hanja], trait: 'wisdom', who }, owner, 'haerye');
    const kim = listOf('김', '金', 'both');
    expect(kim).toHaveLength(26);
    // 앞에 오는 이름(기운을 담고 70점부터)에 100을 더하면 전체가 높은 차례다
    const ranks = kim.map(({ carries, result: { score } }) =>
      carries !== null && score >= 70 ? score + 100 : score,
    );
    expect(ranks[0]).toBeGreaterThan(100);
    expect(ranks).toEqual([...ranks].sort((a, b) => b - a));
    expect(kim.map((item) => item.name)).not.toEqual(
      listOf('박', '朴', 'both').map((item) => item.name),
    );
    expect(listOf('김', '金', 'boy').map((item) => item.name)).not.toContain('지혜');
    expect(listOf('김', '金', 'girl').map((item) => item.name)).toContain('지혜');
  });
});

describe('이름을 추천하는 규칙 (T18.8)', () => {
  const queryOf = (surname: string, hanja: string) =>
    ({ surname, surnameHanja: [hanja], trait: 'all', who: 'girl' }) as const;

  it('이름 주인의 성별을 따라가고, 모르면 모두를 보인다', () => {
    expect([whoOf('female'), whoOf('male'), whoOf(null)]).toEqual(['girl', 'boy', 'both']);
  });

  it('전체는 바람을 가리지 않고 모으고, 딸을 고르면 남자 이름이 없다', () => {
    const names = candidatesOf(queryOf('김', '金'), NO_PEOPLE, 'haerye').map((item) => item.name);
    expect(names.length).toBeGreaterThan(100);
    expect(names).toContain('지혜');
    expect(names).not.toContain('건우');
  });

  it('성과 첫 글자가 겹치는 이름은 권하지 않는다 (정정은)', () => {
    for (const [surname, hanja] of [
      ['정', '鄭'],
      ['서', '徐'],
      ['유', '柳'],
      ['하', '河'],
    ] as const) {
      const names = candidatesOf(queryOf(surname, hanja), NO_PEOPLE, 'haerye');
      expect(names.filter((item) => item.name.startsWith(surname))).toEqual([]);
      expect(names.length).toBeGreaterThan(50);
    }
  });

  it('부모와 똑같은 이름은 권하지 않는다', () => {
    const query = { ...queryOf('김', '金'), who: 'both' } as const;
    const parents = namePeopleOf(
      { owner: null, father: null, mother: null },
      { fatherName: '건우', motherName: '' },
      'haerye',
    );
    const namesOf = (people: NamePeople) =>
      candidatesOf(query, people, 'haerye').map((item) => item.name);
    expect(namesOf(NO_PEOPLE)).toContain('건우');
    expect(namesOf(parents)).not.toContain('건우');
  });
});

describe('좋은 점과 아쉬운 점 (T18.8)', () => {
  const owner = peopleWith(nameOwnerOf(sampleResult()));
  const reportOf = (hanja: string) => {
    const entry = { surname: '정', givenName: '서윤' };
    const report = nameReportOf(entry, initialChoiceOf(entry, hanja), owner, 'haerye');
    if (report === null) throw new Error(hanja);
    return report;
  };

  it('같은 이름이라도 한자에 따라 점수가 다르면 말도 다르다', () => {
    const reports = ['瑞潤', '書允', '瑞允', '序奫'].map(reportOf);
    const scores = new Set(reports.map((report) => report.evaluation.result.score));
    const texts = new Set(reports.map((report) => JSON.stringify(report.points)));
    expect(scores.size).toBeGreaterThan(1);
    expect(texts.size).toBeGreaterThanOrEqual(scores.size);
  });

  it('같은 갈래가 좋은 점과 아쉬운 점에 함께 나오면 서로 다른 글자 사이나 시기를 말한다', () => {
    const candidates = candidatesOf(
      { surname: '정', surnameHanja: ['鄭'], trait: 'all', who: 'both' },
      owner,
      'haerye',
    );
    for (const { name, points } of candidates) {
      const lacks = new Map(points.lacks.map((point) => [point.part, point.text]));
      for (const { part, text } of points.goods.filter((point) => lacks.has(point.part))) {
        expect(['sound', 'numbers'], name).toContain(part);
        const spots = text.match(/초년|청년|중년|말년|'[^']+'/gu) ?? [];
        expect(spots.length, text).toBeGreaterThan(0);
        expect(spots.filter((spot) => lacks.get(part)?.includes(spot))).toEqual([]);
      }
      expect(points.goods.length + points.lacks.length, name).toBeGreaterThan(0);
      expect(points.tip === null, name).toBe(points.lacks.length === 0);
    }
  });
});

describe('참고할 첫소리', () => {
  it('필요한 기운을 정하지 않은 사주는 성과 부딪치지 않는 세 오행을 보이고 차례는 내지 않는다', () => {
    const suggestion = suggestionOf({ surname: '김', givenName: '' }, UNDECIDED, {
      method: 'haerye',
      mode: 'expert',
    });
    expect(suggestion?.needed).toBeNull();
    expect(suggestion?.elements.map((item) => item.element)).toEqual(['wood', 'fire', 'water']);
    expect(suggestion?.orders).toEqual([]);
  });

  it('두 글자 성은 이름과 이웃한 뒤 글자를 쓴다', () => {
    const suggestion = suggestionOf({ surname: '남궁', givenName: '' }, UNDECIDED, {
      method: 'haerye',
      mode: 'expert',
    });
    expect(suggestion?.surname).toBe('궁(ㄱ) 목(木)');
  });

  it('용신마다 차례가 하나 이상이고, 오행마다 글자 예가 있다', () => {
    for (const needed of FIVE_ELEMENTS) {
      const eokbu = {
        status: 'decided',
        provisional: false,
        roles: [{ role: 'yongsin', element: needed }],
      };
      const owner = { dayElement: 'wood', eokbu } as unknown as NameOwner;
      for (const method of SOUND_ELEMENT_VARIANTS) {
        const suggestion = suggestionOf({ surname: '박', givenName: '' }, owner, {
          method,
          mode: 'easy',
        });
        expect(suggestion?.orders.length).toBeGreaterThan(0);
        expect(suggestion?.elements.flatMap((item) => item.sounds).length).toBeGreaterThan(0);
        for (const order of suggestion?.orders ?? []) expect(order).toMatch(/[ㄱ-ㅎ] → .*[ㄱ-ㅎ]/);
      }
    }
  });
});

describe('사주 없이 (T11.8, FR-NM-12)', () => {
  const entry = { surname: '김', givenName: '건우' };
  const choice = initialChoiceOf(entry, '健宇');

  it('종합 풀이에 나와 견준 말이 없고, 참고에도 사주를 봤다는 카드가 없다', () => {
    const report = nameReportOf(entry, choice, NO_PEOPLE, 'haerye');
    expect(report?.evaluation.need).toBeNull();
    expect(report?.periods).toHaveLength(4);
    const cards = namingReferenceOf(report, NO_PEOPLE).cards.map((card) => card.id);
    expect(cards.filter((id) => id.startsWith('naming-needed'))).toEqual([]);
    const undecided = namingReferenceOf(
      nameReportOf(entry, choice, peopleWith(UNDECIDED), 'haerye'),
      peopleWith(UNDECIDED),
    );
    expect(undecided.cards.map((card) => card.id)).toContain('naming-needed-unread');
  });

  it('이름 후보와 어울리는 첫소리도 나온다', () => {
    const props = { surname: '김', surnameHanja: ['金'], trait: 'wisdom', who: 'both' } as const;
    expect(candidatesOf(props, NO_PEOPLE, 'haerye').length).toBeGreaterThan(0);
    const suggestion = suggestionOf(entry, null, { method: 'haerye', mode: 'easy' });
    expect(suggestion).toMatchObject({ hasOwner: false, needed: null, orders: [] });
  });
});
