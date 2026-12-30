/** 쉬운 모드의 새 칸들 (T20.1): 여덟 글자, 다섯 기운, 운의 하늘, 타고난 별, 문단 나누기 */
import { analyzeChart, calculateSaju, luckToneOfRole, type BirthInput } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { checkSentence, findHardWords } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { easyColumnsOf, elementBalanceText, ganjiWords } from './easy-chart';
import { easyStarsOf } from './easy-stars';
import { luckSkyOf } from './luck-sky';
import { readableParagraphs } from './readable';

/** 서울 종로에서 태어난 사람의 입력 */
function inputOf(year: number, month: number, day: number, hour: number | null): BirthInput {
  return {
    date: { calendar: 'solar', year, month, day },
    time: hour === null ? { known: false } : { known: true, hour, minute: 30 },
    sex: day % 2 === 0 ? 'male' : 'female',
    place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
  };
}

/** 그 사람의 계산 결과 */
function resultOf(year: number, month: number, day: number, hour: number | null) {
  const outcome = calculateSaju(inputOf(year, month, day, hour));
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

/** 서로 다른 여러 사람 */
const PEOPLE = Array.from({ length: 120 }, (_, index) =>
  resultOf(1950 + ((index * 7) % 70), (index % 12) + 1, (index % 27) + 1, index % 24),
);

describe('여덟 글자', () => {
  it('해·달·날·시의 차례로, 자연과 동물에 빗대 적는다', () => {
    const columns = easyColumnsOf(resultOf(1990, 5, 15, 14).pillars);
    expect(columns.map(({ label }) => label)).toEqual(['해', '달', '날', '시']);
    expect(columns.map(({ stem, branch }) => `${stem?.word ?? ''}·${branch?.word ?? ''}`)).toEqual([
      '무쇠·말',
      '보석·뱀',
      '무쇠·용',
      '봄비·양',
    ]);
    expect(columns[2]?.area).toBe('나·배우자');
    expect(ganjiWords({ stem: '戊', branch: '寅', index: 14 })).toBe('큰 산·호랑이');
  });

  it('궁합에서는 상대의 칸을 상대라고 부르고, 시각을 모르면 시의 칸이 비어 있다', () => {
    const columns = easyColumnsOf(resultOf(1988, 3, 12, null).pillars, '상대');
    expect(columns[2]?.area).toBe('상대·배우자');
    expect(columns[3]).toMatchObject({ stem: null, branch: null });
  });

  it('많은 기운과 없는 기운을 한 문장으로 말한다', () => {
    expect(elementBalanceText(resultOf(1990, 5, 15, 14).pillars)).toBe(
      '쇠가 3개로 가장 많고, 나무는 하나도 없어요.',
    );
    for (const { pillars } of PEOPLE) {
      const text = elementBalanceText(pillars);
      expect(findHardWords(text)).toEqual([]);
      expect(checkSentence(text)).toEqual([]);
    }
  });
});

describe('운의 하늘', () => {
  it('앞쪽과 뒤쪽의 역할을 날씨로 옮기고, 정하지 못한 사주는 비운다', () => {
    expect(luckSkyOf({ stemRole: 'yongsin', branchRole: 'huisin' })?.label).toBe('맑음');
    expect(luckSkyOf({ stemRole: 'yongsin', branchRole: 'gisin' })?.label).toBe('맑다 흐림');
    expect(luckSkyOf({ stemRole: 'gisin', branchRole: 'yongsin' })?.label).toBe('흐리다 맑음');
    expect(luckSkyOf({ stemRole: 'none', branchRole: 'none' })).toBeNull();
  });

  it('풀이와 같은 판단을 쓴다', () => {
    const sky = luckSkyOf({ stemRole: 'hansin', branchRole: 'gusin' });
    expect(sky).toMatchObject({ front: luckToneOfRole('hansin'), back: luckToneOfRole('gusin') });
  });
});

describe('타고난 별', () => {
  it('같은 별은 한 번만 적고, 어려운 말이 없다', () => {
    let count = 0;
    for (const { pillars, options } of PEOPLE) {
      const { tableVariants } = getSchoolProfile(options.profileId);
      const stars = easyStarsOf(analyzeChart(pillars, tableVariants));
      count += stars.length;
      expect(new Set(stars.map(({ id }) => id)).size).toBe(stars.length);
      for (const { headline, text, where } of stars) {
        expect(findHardWords(`${headline} ${text} ${where}`)).toEqual([]);
        expect(where).toMatch(/글자$/u);
      }
    }
    expect(count).toBeGreaterThan(PEOPLE.length);
  });
});

describe('문단 나누기', () => {
  it('문장의 차례와 글을 그대로 두고 짧게 묶는다', () => {
    const text = `${'가'.repeat(38)}요. ${'나'.repeat(38)}요. ${'다'.repeat(20)}요.`;
    const paragraphs = readableParagraphs(text);
    expect(paragraphs.length).toBeGreaterThan(1);
    expect(paragraphs.join(' ')).toBe(text);
  });
});
