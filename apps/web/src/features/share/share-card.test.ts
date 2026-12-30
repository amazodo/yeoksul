/**
 * 결과 이미지 내용 (T6.3, FR-SHARE-01): 기본은 생년월일시·성별·출생지가 없고, 고를 때만 넣는다.
 * 원국표 차례·일주 표시, 오행 수, 시각 모름·경계 출생 안내, 요약 문장의 표현 검사.
 */
import { analyzeChart, calculateSaju, type BirthInput } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { checkSentence, findHardWords } from '@yeoksul/knowledge/expression';
import { describe, expect, it } from 'vitest';

import { describeInput } from '@/features/saju/input-summary';

import { shareCardOf } from './share-card';
import { cardHanja } from './share-image';

import type { ViewMode } from '@/stores/view-mode-store';

/** 풀이 네 줄 (고르는 것은 share-lines.test.ts가 본다) */
const LINES = [
  { label: '나는', headline: '무쇠처럼 맺고 끊음이 또렷한 사람' },
  { label: '일할 때는', headline: '스스로 서서 제 몫을 해내는 일꾼' },
];

/** e2e 기본 입력과 같은 1990-05-15 14:30 여자 종로 */
const SAMPLE: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};

/** 입력이 새면 보이는 글 (연도·월일·시각·성별·출생지) */
const LEAK = /1990|5월 15일|14:30|오후 2시|종로|서울|여자|· 여 ·/;

/** 결과 화면과 같은 계산과 분석으로 이미지 내용을 만든다 */
function cardOf(input: BirthInput, includeBirth = false, mode: ViewMode = 'expert') {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  const { result } = outcome;
  const variants = getSchoolProfile(result.options.profileId).tableVariants;
  return shareCardOf(input, result, analyzeChart(result.pillars, variants), {
    includeBirth,
    lines: LINES,
    mode,
  });
}

describe('결과 이미지 내용', () => {
  it('기본은 생년월일시·성별·출생지를 넣지 않는다 (NFR-PRIV-01)', () => {
    const card = cardOf(SAMPLE);
    expect(card.birthLine).toBeNull();
    expect(JSON.stringify(card)).not.toMatch(LEAK);
  });

  it('넣기로 고르면 입력 요약 한 줄을 넣는다', () => {
    const card = cardOf(SAMPLE, true);
    expect(card.birthLine).toBe(describeInput(SAMPLE));
    expect(card.birthLine).toMatch(/1990년 5월 15일 오후 2시 30분/);
  });

  it('원국표는 시·일·월·연 차례, 일주만 표시하고 오행은 8글자', () => {
    const card = cardOf(SAMPLE);
    expect(card.columns.map((column) => column.label)).toEqual(['시주', '일주', '월주', '연주']);
    expect(card.columns.map((column) => column.isDay)).toEqual([false, true, false, false]);
    expect(card.columns.map((column) => column.stem?.char).join('')).toBe('癸庚辛庚');
    expect(card.columns[1]?.stem?.detail).toBe('양 · 금(金)');
    expect(card.elements.reduce((sum, item) => sum + item.count, 0)).toBe(8);
    expect(card.summary[0]).toBe('일간(나를 나타내는 글자): 庚(경) · 양 · 금(金)');
    expect(card.summary.at(-1)).toContain('목(木)은 없어요');
    expect(card.settings).toMatch(/^계산 기준: 기본 프로파일 · 자시 /);
    expect(card).toMatchObject({ title: '사주 풀이', lines: LINES, address: 'yeoksul.vercel.app' });
  });

  it('쉬운 모드는 해·달·날·시 차례로, 빗댄 말과 기운으로 적고 계산 기준은 뺀다 (T20.2)', () => {
    const cards = [SAMPLE, { ...SAMPLE, time: { known: false } } as const].map((input) =>
      cardOf(input, false, 'easy'),
    );
    const [card] = cards;
    expect(card?.columns.map((column) => column.label)).toEqual(['해', '달', '날', '시']);
    expect(card?.columns[2]?.stem).toMatchObject({
      char: '庚',
      korean: '무쇠',
      detail: '쇠의 기운',
    });
    expect(card?.elements.map((item) => item.label)).toEqual(['나무', '불', '흙', '쇠', '물']);
    expect(card?.summary[1]).toBe('내 힘: 강한 편 · 도움이 되는 기운: 불, 나무');
    expect(card?.settings).toBeNull();
    for (const { summary, notes, elementCaption } of cards) {
      const text = [...summary, ...notes, elementCaption].join(' ');
      expect(findHardWords(text), text).toEqual([]);
      expect(summary.flatMap((sentence) => checkSentence(sentence, 'user'))).toEqual([]);
    }
  });

  it('시각을 모르면 시주를 비우고 안내한다, 입춘 날이면 경계 안내도', () => {
    const card = cardOf({
      ...SAMPLE,
      date: { ...SAMPLE.date, year: 2024, month: 2, day: 4 },
      time: { known: false },
    });
    expect(card.columns[0]?.stem).toBeNull();
    expect(card.columns[0]?.branch).toBeNull();
    expect(card.elements.reduce((sum, item) => sum + item.count, 0)).toBe(6);
    expect(card.notes).toHaveLength(2);
    expect(card.notes[0]).toContain('시주는 비워');
  });

  it('특수 구조로 용신 판단을 보류하면 요약에 밝힌다', () => {
    const held: BirthInput = {
      ...SAMPLE,
      date: { calendar: 'solar', year: 1985, month: 2, day: 3 },
      time: { known: true, hour: 12, minute: 0 },
    };
    expect(cardOf(held).summary[1]).toContain('용신 판단은 보류');
  });

  it('요약·안내 문장은 표현 검사를 통과한다 (경고 포함)', () => {
    const cards = [cardOf(SAMPLE), cardOf({ ...SAMPLE, time: { known: false } })];
    const sentences = cards.flatMap((card) => [...card.summary, ...card.notes, card.disclaimer]);
    expect(sentences.flatMap((sentence) => checkSentence(sentence, 'user'))).toEqual([]);
  });

  it('웹폰트로 받을 글자는 원국표 칸의 간지뿐이다 (같은 글자는 한 번, 시각 모름은 빈 칸)', () => {
    expect(cardHanja(cardOf(SAMPLE))).toBe('癸未庚辰辛巳午');
    expect(cardHanja(cardOf({ ...SAMPLE, time: { known: false } }))).toBe('庚辰辛巳午');
  });
});
