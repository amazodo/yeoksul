import { analyzeChart, calculateSaju, type BirthInput, type UtcInstant } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';
import { describe, expect, it } from 'vitest';

import {
  alternativeLines,
  daeunMethodLines,
  daeunSummary,
  ganjiText,
  luckRelationLines,
  roleLine,
  versusLines,
} from './luck-labels';
import {
  daeunReadingOf,
  daeunViewOf,
  easyLines,
  initialSeunYear,
  luckContextOf,
  seunViewOf,
  seunYearRangeOf,
  shownSeunYears,
  type DaeunView,
} from './luck-view';

const SEOUL = { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 } as const;

/** e2e 기본 입력과 같은 1990-05-15 14:30 여자 종로 */
const SAMPLE: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: SEOUL,
};

/** UTC 시각 */
function at(year: number, month: number, day: number, hour = 0): UtcInstant {
  return { epochMilliseconds: Date.UTC(year, month - 1, day, hour) };
}

/** 2026-12-25 정오(한국) */
const NOW = at(2026, 12, 25, 3);

/** 대운 보기 (지원 범위 안이라고 보고) */
function viewOf(input: BirthInput, now: UtcInstant): DaeunView {
  const view = daeunViewOf(input, now);
  if (view === null) throw new Error('대운 계산 실패');
  return view;
}

/** 결과 화면과 같은 바탕 */
function contextOf(input: BirthInput) {
  const outcome = calculateSaju(input);
  if (!outcome.ok) throw new Error(outcome.error.code);
  const { result } = outcome;
  const variants = getSchoolProfile(result.options.profileId).tableVariants;
  return luckContextOf(result, analyzeChart(result.pillars, variants));
}

describe('대운 보기 (T4.8)', () => {
  it('요약·대운표·지금 대운: 庚午년 여자는 역행, 만 3세 교운', () => {
    const view = viewOf(SAMPLE, NOW);
    expect(daeunSummary(view)).toBe(
      '대운은 만 3세(1993년 7월)부터 10년마다 바뀝니다(역행). 지금은 丁丑 대운(만 33~42세)입니다.',
    );
    expect(view.calculation.primary.pillars.map((p) => ganjiText(p.ganji))).toEqual([
      ...['庚辰', '己卯', '戊寅', '丁丑', '丙子', '乙亥', '甲戌', '癸酉', '壬申', '辛未'],
    ]);
  });

  it('첫 교운 전이면 지금 대운이 없다', () => {
    const view = viewOf(SAMPLE, at(1991, 1, 1));
    expect(view.current).toBeNull();
    expect(daeunSummary(view)).toMatch(/아직 첫 대운이 들기 전입니다\.$/u);
  });

  it('전문가 계산 방식: 순역·기준 절·거리·환산·대운수·첫 교운', () => {
    const lines = daeunMethodLines(viewOf(SAMPLE, NOW).calculation.primary, 'female');
    expect(lines).toHaveLength(6);
    expect(lines[0]).toContain('연간 庚(양) · 여자 → 역행');
    expect(lines[1]).toContain('입하 1990년 5월 6일 03:35');
    expect(lines[2]).toBe('출생부터 절입까지: 9일 10시간 55분');
    expect(lines[3]).toContain('3년 1개월 24일 14시간');
    expect(lines[4]).toBe('대운수: 만 3세 (반올림, 버림이면 만 3세)');
    expect(lines[5]).toContain('1993년 7월 10일 04:30');
  });

  it('지금 대운과 원국: 역할 줄, 원진은 빼고 관계 줄, 운 카드만', () => {
    const context = contextOf(SAMPLE);
    const current = viewOf(SAMPLE, NOW).current;
    if (current === null) throw new Error('지금 대운 없음');
    const reading = daeunReadingOf(context, current);
    expect(roleLine(reading.interaction)).toBe('천간 丁 화(火) 용신 · 지지 丑 토(土) 한신');
    expect(reading.interaction.branchRelations.some((r) => r.relation.kind === 'wonjin')).toBe(
      true,
    );
    const lines = luckRelationLines(reading.interaction);
    expect(lines).toContain('운 丑 · 시지 未: 충');
    expect(lines.some((line) => line.includes('원진'))).toBe(false);
    expect(reading.cards.map((card) => card.id)).toEqual(['luck-role-yongsin', 'luck-role-hansin']);
  });

  it('시각 모름 + 입춘 날 출생은 다른 해석의 대운을 한 줄로', () => {
    const input: BirthInput = {
      ...SAMPLE,
      date: { calendar: 'solar', year: 1990, month: 2, day: 4 },
      time: { known: false },
    };
    expect(alternativeLines(viewOf(input, NOW).calculation)).toEqual([
      '월주 丁丑 · 순행 · 만 1세부터 (戊寅 己卯 庚辰 …)',
    ]);
    expect(
      alternativeLines(viewOf({ ...SAMPLE, time: { known: false } }, NOW).calculation),
    ).toEqual([]);
  });

  it('억부를 보류한 사주(1985-02-03 12:00, 화기 戊癸化火)는 운의 역할도 보류', () => {
    const input: BirthInput = {
      ...SAMPLE,
      date: { calendar: 'solar', year: 1985, month: 2, day: 3 },
      time: { known: true, hour: 12, minute: 0 },
    };
    const context = contextOf(input);
    expect(context.eokbu.status).not.toBe('decided');
    const current = viewOf(input, NOW).current;
    if (current === null) throw new Error('지금 대운 없음');
    const reading = daeunReadingOf(context, current);
    expect(roleLine(reading.interaction)).toMatch(
      /^천간 . .\(.\) 역할 보류 · 지지 . .\(.\) 역할 보류$/u,
    );
    expect(reading.cards.some((card) => card.id.startsWith('luck-role-'))).toBe(false);
  });
});

describe('세운 보기 (T4.8)', () => {
  it('고를 수 있는 해: 태어난 해부터 100년, 절입 표 끝(2149)에서 자른다', () => {
    expect(seunYearRangeOf(at(1990, 5, 15))).toEqual({ first: 1990, last: 2090 });
    expect(seunYearRangeOf(at(2100, 3, 1))).toEqual({ first: 2100, last: 2149 });
  });

  it('처음 해는 입춘 기준 올해, 범위 밖이면 가까운 끝', () => {
    const range = { first: 1990, last: 2090 };
    expect(initialSeunYear(range, NOW)).toBe(2026);
    expect(initialSeunYear(range, at(2026, 1, 15))).toBe(2025);
    expect(initialSeunYear(range, at(1980, 6, 1))).toBe(1990);
    expect(initialSeunYear(range, at(2200, 6, 1))).toBe(2090);
  });

  it('고른 해와 다음 해, 범위 끝이면 한 해', () => {
    expect(shownSeunYears(2026, { last: 2090 })).toEqual([2026, 2027]);
    expect(shownSeunYears(2090, { last: 2090 })).toEqual([2090]);
  });

  it('2027 丁未: 입춘에 흐르는 대운 丁丑과 충·형, 「歲運論」 카드', () => {
    const view = viewOf(SAMPLE, NOW);
    const seun = seunViewOf(contextOf(SAMPLE), view.calculation.primary, 2027);
    expect(ganjiText(seun.seun.ganji)).toBe('丁未');
    if (seun.daeun === null || seun.versus === null) throw new Error('대운 없음');
    expect(ganjiText(seun.daeun.ganji)).toBe('丁丑');
    expect(versusLines(seun.daeun, seun.seun.ganji, seun.versus)).toEqual([
      '대운 丁丑 · 세운 丁未: 충',
      '대운 丁丑 · 세운 丁未: 형',
    ]);
    expect(seun.cards.map((card) => card.id)).toContain('luck-versus-clash');
    expect(seun.cards.every((card) => card.id.startsWith('luck-'))).toBe(true);
  });

  it('첫 교운 전 해는 대운과의 관계가 없다', () => {
    const view = viewOf(SAMPLE, NOW);
    const seun = seunViewOf(contextOf(SAMPLE), view.calculation.primary, 1991);
    expect(seun.daeun).toBeNull();
    expect(seun.versus).toBeNull();
  });
});

describe('easyLines — 쉬운 모드 카드 문장', () => {
  const cardsOf = (...ids: string[]) => listRuleCards().filter((card) => ids.includes(card.id));

  it('약점 카드는 쉬운 문장 바로 뒤에 보완 문장을 붙인다 (FR-INT-06), 같은 문장은 한 번만', () => {
    const lines = easyLines([
      ...cardsOf('luck-role-gisin'),
      ...cardsOf('luck-role-gisin', 'luck-role-hansin'),
    ]);
    expect(lines).toEqual([
      '이 운에는 사주가 꺼리는 기운이 들어와요.',
      '원국에 그 기운을 눌러 주는 글자가 있으면 부담이 줄어들 수 있어요. 조심할 부분을 미리 살펴보면 좋아요.',
      '이 운의 기운은 좋고 나쁨이 뚜렷하지 않아요.',
    ]);
  });
});
