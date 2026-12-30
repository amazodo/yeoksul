/**
 * 궁합 화면 재료 (T10.5): 두 계산 결과의 비교와 풀이, 오행 이름, 용신을 쓰지 않은 까닭, 시각 모름·경계 안내,
 * 전문가 모드의 비교한 글자, 안내 문장의 표현 검사.
 */
import { calculateSaju, type BirthInput } from '@yeoksul/engine';
import { checkSentence } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import {
  comparedRowsOf,
  comparisonOf,
  elementNotesOf,
  gunghapEvidenceOf,
  gunghapReadingOf,
  hourUnknownNote,
  neededElementsOf,
  pillarChangeNote,
  type GunghapResults,
} from './gunghap-view';

/** e2e 기본 입력과 같은 1990-05-15 14:30 여자 종로: 庚午 辛巳 庚辰 癸未 */
const MINE: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};

/** 결과 화면과 같은 계산 결과 */
function resultOf(input: BirthInput) {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

/** 양력 날짜만 다른 상대 */
function partnerOn(year: number, month: number, day: number, hour: number | null): BirthInput {
  return {
    ...MINE,
    sex: 'male',
    date: { calendar: 'solar', year, month, day },
    time: hour === null ? { known: false } : { known: true, hour, minute: 0 },
  };
}

/** 나(기본 입력)와 상대의 결과 */
function pairWith(partner: BirthInput): GunghapResults {
  return { mine: resultOf(MINE), partner: resultOf(partner) };
}

/** 1980~2000년의 여러 날에서 고른 상대들 */
const PARTNERS = [1981, 1984, 1987, 1988, 1991, 1993, 1996, 1999].flatMap((year) =>
  [1, 4, 6, 9, 11].flatMap((month) => [3, 8, 17, 24].map((day) => partnerOn(year, month, day, 10))),
);

describe('궁합 비교', () => {
  it('일간·일지를 두 사람 순서대로 적고, 전문가 모드는 등급 이름까지 보인다', () => {
    const results = pairWith(partnerOn(1988, 3, 12, 9));
    const rows = comparedRowsOf(results, comparisonOf(results));
    expect(rows.map((row) => `${row.label} | ${row.lines.join(' / ')}`)).toMatchInlineSnapshot(`
      [
        "필요한 기운 (나) | 내 용신 화(火) / 상대에게 많은 목(木) 3글자: 북돋움 / 상대에게 많은 토(土) 3글자: 뚜렷하지 않음",
        "필요한 기운 (상대) | 상대 용신 금(金) / 내게 많은 금(金) 3글자: 채워 줌",
        "일지 (배우자 자리) | 나 辰 · 상대 寅: 합·충·형 없음",
        "일간 | 나 庚 · 상대 丙: 합·충 없음",
        "없는 오행 (나) | 목(木) (지장간에는 있음), 상대에게 3글자: 북돋움",
        "없는 오행 (상대) | 금(金), 내게 3글자: 채워 줌",
      ]
    `);
  });

  it('파·해·원진은 이름만 적고 풀이 카드로는 나오지 않는다 (FR-GH-03)', () => {
    // 나 辰 · 상대 亥: 원진
    const results = pairWith(partnerOn(1980, 1, 3, 8));
    const comparison = comparisonOf(results);
    const row = comparedRowsOf(results, comparison).find((item) => item.label.startsWith('일지'));
    expect(row?.lines).toEqual([
      '나 辰 · 상대 亥: 합·충·형 없음',
      '원진 (이름만 보이고 풀이하지 않아요)',
    ]);
    const cardIds = gunghapReadingOf(comparison, 'expert').sections.flatMap((section) =>
      section.points.flatMap((point) => point.cardIds),
    );
    expect(cardIds.filter((id) => id.includes('day-branch'))).toEqual([]);
  });

  it('오행 이름: 내가 받는 쪽은 상대가 가진 기운, 상대가 받는 쪽은 내가 가진 기운', () => {
    expect(elementNotesOf({ mine: ['wood', 'fire'], partner: [] }, 'expert')).toEqual([
      '상대가 가진 기운: 목(木)·화(火)',
    ]);
    expect(elementNotesOf({ mine: ['water'], partner: ['metal'] }, 'expert')).toEqual([
      '상대가 가진 기운: 수(水)',
      '내가 가진 기운: 금(金)',
    ]);
    expect(elementNotesOf({ mine: [], partner: [] }, 'expert')).toEqual([]);
  });

  it('여러 상대와 견줘도 풀이가 있고, 점마다 근거 카드와 옛 책 자료가 있다 (FR-GH-07)', () => {
    for (const partner of PARTNERS) {
      const comparison = comparisonOf(pairWith(partner));
      for (const mode of ['easy', 'expert'] as const) {
        const points = gunghapReadingOf(comparison, mode).sections.flatMap((item) => item.points);
        expect(points.length).toBeGreaterThan(0);
        for (const { cardIds } of points) {
          const cards = gunghapEvidenceOf(cardIds);
          expect(cards.map((card) => card.id)).toEqual(cardIds);
          expect(cards.every((card) => card.citations !== '')).toBe(true);
        }
      }
    }
  });
});

describe('궁합 안내', () => {
  it('용신을 정하지 않은 사람은 견주지 않은 까닭을 알린다', () => {
    const results = pairWith(partnerOn(1980, 1, 11, 8));
    expect(neededElementsOf(results, 'expert')).toEqual([
      { party: 'mine', element: '화(火)', reason: null },
      {
        party: 'partner',
        element: null,
        reason:
          '사주의 힘이 한쪽으로 크게 치우쳐, 필요한 기운을 보통의 방법으로 정하지 않은 사주예요. 그래서 내가 이 기운을 채우는지는 견주지 않았어요. 나쁘다는 뜻은 아니에요.',
      },
    ]);
    const swapped = neededElementsOf({ mine: results.partner, partner: results.mine }, 'expert');
    expect(swapped[0]?.reason).toContain('그래서 상대가 이 기운을');
  });

  it('시각을 모르는 사람이 누구인지 알린다', () => {
    const known = resultOf(MINE);
    const unknown = resultOf(partnerOn(1988, 3, 12, null));
    expect(hourUnknownNote({ mine: known, partner: known }, 'expert')).toBeNull();
    expect(hourUnknownNote({ mine: known, partner: unknown }, 'expert')).toMatch(
      /^상대의 태어난 시각을 몰라/u,
    );
    expect(hourUnknownNote({ mine: unknown, partner: known }, 'expert')).toMatch(
      /^내 태어난 시각을 몰라/u,
    );
    expect(hourUnknownNote({ mine: unknown, partner: unknown }, 'expert')).toMatch(
      /^두 사람의 태어난 시각을 몰라/u,
    );
  });

  it('경계 근처면 달라질 수 있는 기둥을 알린다 (FR-CAL-11)', () => {
    expect(pillarChangeNote(resultOf(MINE), 'mine', 'expert')).toBeNull();
    expect(pillarChangeNote(resultOf(partnerOn(1980, 1, 3, null)), 'partner', 'expert')).toBe(
      '태어난 시각에 따라 상대 일주가 달라질 수 있어요. 달라지면 궁합 풀이도 달라져요.',
    );
    // 진태양시 보정(약 32분) 뒤 13:00이 되는 때: 시진 경계
    const near = resultOf({
      ...MINE,
      time: { known: true, hour: 13, minute: 28, approximate: true },
    });
    expect(pillarChangeNote(near, 'mine', 'expert')).toBe(
      '시간 경계 가까이에 태어나 내 시주가 달라질 수 있어요. 달라지면 궁합 풀이도 달라져요.',
    );
  });

  it('화면이 만든 문장은 표현 검사를 통과한다 (PRD 7.2·7.3)', () => {
    const notes = [...PARTNERS, partnerOn(1980, 1, 3, null)].flatMap((partner) => {
      const results = pairWith(partner);
      return [
        ...neededElementsOf(results, 'expert').map((item) => item.reason),
        hourUnknownNote(results, 'expert'),
        pillarChangeNote(results.partner, 'partner', 'expert'),
      ];
    });
    const texts = [...new Set(notes.filter((note) => note !== null))];
    expect(texts.length).toBeGreaterThan(2);
    expect(texts.flatMap((text) => checkSentence(text, 'user'))).toEqual([]);
  });
});
