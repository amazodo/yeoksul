/**
 * 궁합 이미지 내용 (T10.6, FR-GH-10): 기본은 두 사람의 생년월일시와 여덟 글자가 없고, 고른 사람 것만 넣는다.
 * 풀이는 화면의 쉬운 모드와 같고, 시각 모름·경계·용신 보류를 알린다. 문장의 표현 검사.
 */
import { calculateSaju, type BirthInput } from '@yeoksul/engine';
import { checkSentence, findHardWords } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { describeInput } from '@/features/saju/input-summary';
import type { ViewMode } from '@/stores/view-mode-store';

import { gunghapCardOf, NO_BIRTH, type GunghapCard, type GunghapInputs } from './gunghap-card';
import { comparisonOf, gunghapLineOf, gunghapReadingOf, type GunghapResults } from './gunghap-view';

/** e2e 기본 입력과 같은 1990-05-15 14:30 여자 종로: 庚午 辛巳 庚辰 癸未 */
const MINE: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};
/** e2e 상대와 같은 1988-03-12 09:10 남자 해운대: 戊辰 乙卯 丙寅 */
const PARTNER: BirthInput = {
  date: { calendar: 'solar', year: 1988, month: 3, day: 12 },
  time: { known: true, hour: 9, minute: 10 },
  sex: 'male',
  place: { region: 'KR', name: '부산광역시 해운대구', longitude: 129.163594 },
};
/** 입력이 새면 보이는 글 (연도·월일·시각·성별·출생지) */
const MINE_LEAK = /1990|5월 15일|14:30|오후 2시|종로|서울|· 여 ·/;
const PARTNER_LEAK = /1988|3월 12일|0?9:10|해운대|부산|· 남 ·/;
/** 이미지에 있어도 되는 한자: 두 사람의 일주와 오행 이름 */
const ALLOWED_HANJA = /[庚辰丙寅木火土金水]/u;

/** 결과 화면과 같은 계산 결과 */
function resultOf(input: BirthInput) {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

/** 나와 상대의 이미지 내용 */
function cardOf(
  partner: BirthInput = PARTNER,
  birth = NO_BIRTH,
  mine: BirthInput = MINE,
  mode: ViewMode = 'expert',
) {
  const inputs: GunghapInputs = { mine, partner };
  const results: GunghapResults = { mine: resultOf(mine), partner: resultOf(partner) };
  return { card: gunghapCardOf(inputs, results, { birth, mode }), results };
}

/** 이미지에 그릴 글 전부 */
function textsOf(card: GunghapCard): string[] {
  const points = card.sections.flatMap((section) => section.points);
  return [
    ...points.flatMap((point) => [point.reading, ...(point.remedy === null ? [] : [point.remedy])]),
    ...card.notes,
  ];
}

/** 1980~2000년의 여러 날에서 고른 상대들 */
const PARTNERS: readonly BirthInput[] = [1981, 1984, 1987, 1991, 1996, 1999].flatMap((year) =>
  [1, 4, 8, 11].flatMap((month) =>
    [3, 17, 24].map((day): BirthInput => ({
      ...PARTNER,
      date: { calendar: 'solar', year, month, day },
    })),
  ),
);

describe('궁합 이미지의 개인정보 (NFR-PRIV-01)', () => {
  it('기본은 두 사람의 생년월일시·성별·출생지를 넣지 않는다', () => {
    const { card } = cardOf();
    expect(card.birthLines).toEqual([]);
    expect(JSON.stringify(card)).not.toMatch(MINE_LEAK);
    expect(JSON.stringify(card)).not.toMatch(PARTNER_LEAK);
  });

  it('생일을 거꾸로 찾지 못하게 연·월·시주는 없고 일주 두 글자만 있다', () => {
    const { card } = cardOf();
    expect(card.parties.map(({ stem, branch }) => stem.char + branch.char)).toEqual([
      '庚辰',
      '丙寅',
    ]);
    const hanja = JSON.stringify(card).match(/\p{Script=Han}/gu) ?? [];
    expect(hanja.filter((char) => !ALLOWED_HANJA.test(char))).toEqual([]);
  });

  it('내 것과 상대 것을 따로 고르고, 고른 사람 것만 넣는다', () => {
    const mineOnly = JSON.stringify(cardOf(PARTNER, { mine: true, partner: false }).card);
    expect(mineOnly).toMatch(MINE_LEAK);
    expect(mineOnly).not.toMatch(PARTNER_LEAK);
    const partnerOnly = JSON.stringify(cardOf(PARTNER, { mine: false, partner: true }).card);
    expect(partnerOnly).not.toMatch(MINE_LEAK);
    expect(partnerOnly).toMatch(PARTNER_LEAK);
    expect(cardOf(PARTNER, { mine: true, partner: true }).card.birthLines).toEqual([
      `나: ${describeInput(MINE)}`,
      `상대: ${describeInput(PARTNER)}`,
    ]);
  });
});

describe('궁합 이미지의 내용', () => {
  it('필요한 기운과, 화면의 쉬운 모드와 같은 풀이를 차례대로 넣는다', () => {
    const { card, results } = cardOf();
    expect(card.parties.map((party) => `${party.name} ${party.needed}`)).toEqual([
      '나 필요한 기운: 화(火)',
      '상대 필요한 기운: 금(金)',
    ]);
    const { sections } = gunghapReadingOf(comparisonOf(results), 'easy');
    expect(card.sections.map((section) => section.title)).toEqual(sections.map((s) => s.title));
    expect(card.sections.map((section) => section.points.length)).toEqual(
      sections.map((section) => section.points.length),
    );
    expect(card.sections[0]?.points[0]?.elements).toBe(
      '상대가 가진 기운: 목(木) · 내가 가진 기운: 금(金)',
    );
  });

  it('쉬운 모드는 글자와 기운을 한자 이름 없이 적는다 (T20.2)', () => {
    const { card } = cardOf(PARTNER, NO_BIRTH, MINE, 'easy');
    expect(
      card.parties.map(({ stem, branch, needed }) => [stem.korean, branch.korean, needed]),
    ).toEqual([
      ['무쇠', '용', '필요한 기운: 불'],
      ['해', '호랑이', '필요한 기운: 쇠'],
    ]);
    expect(card.settings).toBeNull();
    const elements = card.sections.flatMap((section) =>
      section.points.map((p) => p.elements ?? ''),
    );
    expect(findHardWords([...elements, ...textsOf(card)].join(' '))).toEqual([]);
  });

  it('화면과 같은 한 줄과 해 볼 일, 찾아올 주소를 넣는다 (T18.7)', () => {
    const { card, results } = cardOf();
    expect(card.line).toEqual(gunghapLineOf(comparisonOf(results)));
    expect(card.line.headline).toMatch(/ 사이$/u);
    expect(card.address).toBe('yeoksul.vercel.app');
    const headlines = new Set(PARTNERS.map((partner) => cardOf(partner).card.line.headline));
    expect(headlines.size).toBeGreaterThan(8);
  });

  it('맞춰 갈 점에는 언제나 해 볼 방법이 있고, 점수로 읽힐 글은 없다 (FR-GH-06·07)', () => {
    const cards = PARTNERS.map((partner) => cardOf(partner).card);
    const adjust = cards.flatMap((card) =>
      card.sections.filter((section) => section.title === '맞춰 갈 점'),
    );
    expect(adjust.length).toBeGreaterThan(0);
    expect(adjust.flatMap((section) => section.points.map((point) => point.remedy))).not.toContain(
      null,
    );
    expect(cards.flatMap(textsOf).filter((text) => /\d+\s*(점|%)/u.test(text))).toEqual([]);
  });

  it('재미와 참고 안내가 늘 있고, 시각을 모르면 빠진 것과 달라질 수 있음을 알린다', () => {
    const known = cardOf().card;
    expect(known.notes).toHaveLength(2);
    expect(known.notes[0]).toContain('재미와 참고');
    const { card } = cardOf({ ...PARTNER, time: { known: false } });
    expect(card.notes).toHaveLength(4);
    expect(card.notes[2]).toContain('상대의 태어난 시각을 몰라');
    expect(card.notes[3]).toContain('태어난 때에 따라');
  });

  it('용신을 견주지 않은 사람은 그렇게 적는다', () => {
    // 특수 구조라 용신 판단을 보류하는 사주 (share-card.test.ts와 같다)
    const held: BirthInput = {
      ...PARTNER,
      date: { calendar: 'solar', year: 1985, month: 2, day: 3 },
      time: { known: true, hour: 12, minute: 0 },
    };
    expect(cardOf(held).card.parties[1]?.needed).toBe('필요한 기운: 견주지 않음');
  });

  it('이미지의 문장은 표현 검사를 통과한다 (경고 포함)', () => {
    const texts = new Set(PARTNERS.flatMap((partner) => textsOf(cardOf(partner).card)));
    expect([...texts].flatMap((text) => checkSentence(text, 'user'))).toEqual([]);
  });
});
