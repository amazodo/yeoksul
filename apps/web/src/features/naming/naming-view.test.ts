/**
 * 이름 풀이 화면의 재료 (T11.4): 입력 검사, 견주기, 참고할 첫소리.
 */
import { calculateSaju, type CalculationResult, type NameOwner } from '@yeoksul/engine';
import { FIVE_ELEMENTS, SOUND_ELEMENT_VARIANTS } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { nameComparisonOf, nameOwnerOf, namePointsOf, suggestionOf } from './naming-view';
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
  eokbu: { status: 'undecided' },
} as unknown as NameOwner;

describe('이름 입력', () => {
  it('한글 성 한두 글자와 이름 네 글자까지, 이름은 비워도 된다', () => {
    const parse = (surname: string, givenName: string) =>
      nameFormSchema.safeParse({ surname, givenName });
    expect(parse(' 남궁 ', '민수'.normalize('NFD')).data).toEqual({
      surname: '남궁',
      givenName: '민수',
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

describe('이름 견주기', () => {
  it('대표 사례: 이름을 비우면 견주지 않고, 넣으면 소리 사이와 필요한 기운이 나온다', () => {
    const owner = nameOwnerOf(sampleResult());
    expect(owner.dayElement).toBe('metal');
    expect(nameComparisonOf({ surname: '김', givenName: '' }, owner, 'haerye')).toBeNull();
    const comparison = nameComparisonOf({ surname: '김', givenName: '도윤' }, owner, 'haerye');
    const ids = comparison === null ? [] : namePointsOf(comparison, 'easy').map((p) => p.cardId);
    // 김(목) 도(화) 윤(수): 돕고 누른다
    expect(ids[0]).toBe('naming-flow-mixed');
    expect(ids.filter((id) => id.startsWith('naming-needed'))).not.toEqual([]);
  });
});

describe('참고할 첫소리', () => {
  it('필요한 기운을 정하지 않은 사주는 성과 부딪치지 않는 세 오행을 보이고 차례는 내지 않는다', () => {
    const suggestion = suggestionOf({ surname: '김', givenName: '' }, UNDECIDED, 'haerye');
    expect(suggestion?.needed).toBeNull();
    expect(suggestion?.elements.map((item) => item.element)).toEqual(['wood', 'fire', 'water']);
    expect(suggestion?.orders).toEqual([]);
  });

  it('두 글자 성은 이름과 이웃한 뒤 글자를 쓴다', () => {
    const suggestion = suggestionOf({ surname: '남궁', givenName: '' }, UNDECIDED, 'haerye');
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
        const suggestion = suggestionOf({ surname: '박', givenName: '' }, owner, method);
        expect(suggestion?.orders.length).toBeGreaterThan(0);
        expect(suggestion?.elements.flatMap((item) => item.sounds).length).toBeGreaterThan(0);
        for (const order of suggestion?.orders ?? []) expect(order).toMatch(/[ㄱ-ㅎ] → .*[ㄱ-ㅎ]/);
      }
    }
  });
});
