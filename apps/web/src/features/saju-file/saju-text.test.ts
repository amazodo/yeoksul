/** 내려받는 글 (T17.3): 묶음과 차례, 화면과 같은 풀이, 넣지 않는 것 */
import { analyzeChart, calculateSaju, type BirthInput } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { displayTopicsOf } from '../refine/display';
import { interpretationOf } from '../saju/interpretation-view';
import { daeunViewOf, luckContextOf, seunYearRangeOf } from '../saju/luck-view';
import { momentReadingsOf } from '../saju/moment-luck';
import { sajuFileNameOf, sajuTextOf } from './saju-text';
import type { SajuTextSource } from './saju-text-parts';

/** e2e 표본과 같은 입력 (1990-05-15 14:30 여, 서울 종로구) */
const INPUT: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};
/** 2026-12-29 12:00 KST */
const NOW = { epochMilliseconds: Date.UTC(2026, 11, 29, 3) };

/** 입력에서 글의 재료를 만든다 */
function sourceOf(input: BirthInput): SajuTextSource {
  const outcome = calculateSaju(input);
  const view = daeunViewOf(input, NOW);
  if (!outcome.ok || view === null) throw new Error('계산 실패');
  const { result } = outcome;
  const variants = getSchoolProfile(result.options.profileId).tableVariants;
  const analysis = analyzeChart(result.pillars, variants);
  const luck = luckContextOf(result, analysis);
  const range = seunYearRangeOf(view.calculation.primary.start.birth);
  const timeline = {
    now: NOW,
    view,
    range,
    currentYear: 2026,
    thisYear: 2026,
    nextYear: 2027,
    year: 2026,
    selectYear: () => undefined,
  };
  const topics = displayTopicsOf(interpretationOf(input, result, NOW, 'easy'), null);
  const moments = momentReadingsOf(luck, NOW);
  return { result, analysis, timeline, luck, moments, topics, southern: false };
}

const SOURCE = sourceOf(INPUT);
const TEXT = sajuTextOf(SOURCE);

describe('내려받는 사주 풀이 글', () => {
  it('쓰는 법과 부탁을 먼저 두고, 화면의 풀이를 차례대로 담는다', () => {
    const titles = [...TEXT.matchAll(/^\[(.+)\]$/gmu)].map((match) => match[1]);
    expect(titles).toEqual([
      '이 파일을 쓰는 법',
      'AI에게 주는 부탁',
      '한눈에 보기',
      '여덟 글자',
      expect.stringMatching(/^오늘의 운 \(12월 29일 화요일, 丁丑 정축일\)$/),
      expect.stringMatching(/^이번 달의 운 \(12월 7일부터/),
      '성격',
      '적성·직업',
      '재물',
      '관계',
      '건강 관리',
      '올해 운 (2026년)',
      '강약과 용신',
      '대운 (10년마다 바뀌는 운)',
      '세운 (해마다의 운, 입춘에 바뀜)',
      '2026년의 월운 (절기에 바뀜)',
      '글자의 뜻',
      ...titles.filter((title) => title?.startsWith('신살')),
      '안내',
    ]);
  });

  it('AI가 다시 셈하지 않아도 되게 계산 결과를 적는다', () => {
    expect(TEXT).toContain('연주: 庚午(경오)');
    expect(TEXT).toContain('시주: 癸未(계미)');
    expect(TEXT).toContain('화(火)가 용신');
    expect(TEXT).toMatch(/丁丑\(정축\) ← 지금/);
    expect(TEXT).toContain('2035년 乙卯(을묘)');
    for (const topic of SOURCE.topics) {
      for (const sentence of topic.sentences) expect(TEXT).toContain(sentence.text);
    }
  });

  it('생년월일시·성별·출생지, 책 이름과 카드 ID·자료 ID는 넣지 않는다 (NFR-PRIV-01, T17.1)', () => {
    for (const text of [
      '1990',
      '5월 15일',
      '14:30',
      '14시',
      '오후 2시',
      '종로',
      '서울',
      '126.98',
      '여자',
    ]) {
      expect(TEXT, text).not.toContain(text);
    }
    expect(TEXT).not.toMatch(/\b(?:DV|SJ|CM)-[A-Z]\d+|[『「]|근거/u);
    expect(TEXT).not.toContain('undefined');
  });

  it('시각을 모르면 시주를 비웠다고 적는다', () => {
    const text = sajuTextOf(sourceOf({ ...INPUT, time: { known: false } }));
    expect(text).toContain('시주: 태어난 시각을 몰라 비움');
  });

  it('파일 이름에는 만든 날만 있다', () => {
    expect(sajuFileNameOf(SOURCE)).toBe('kodosa-saju-20261229.txt');
  });
});
