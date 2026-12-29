/**
 * 대운 산식 (T4.5): 순역, 4,320분 = 1년 환산, 대운수 반올림·버림, 교운 순간, 대운표, 시각 모름·경계 출생.
 * 공개 구현·고전 사례 대조는 daeun-cases.test.ts가 맡는다.
 */
import { describe, expect, it } from 'vitest';

import { formatGanji, ganjiIndex, ganjiAt } from '../ganji/sexagenary';
import type { BirthInput } from '../types/input';
import { calculateDaeun, type DaeunCalculation } from './birth-daeun';
import {
  addLocalSpan,
  daeunAt,
  daeunDirectionOf,
  daeunHalfAt,
  daeunPillarsOf,
  daeunSpanOf,
  daeunStartAgeOf,
  type Daeun,
} from './daeun';

const SEOUL_JONGNO = { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 } as const;
const KST_SECONDS = 9 * 3600;
const HOUR_MS = 3_600_000;

/** 한국 표준시 시각 → UTC 순간 */
function kst(year: number, month: number, day: number, hour = 0, minute = 0) {
  return { epochMilliseconds: Date.UTC(year, month - 1, day, hour, minute) - KST_SECONDS * 1000 };
}

/** 대운 한 줄 요약: 순역 연주/월주 대운수 첫 대운 셋 */
function summary(daeun: Daeun): string {
  const first = daeun.pillars.slice(0, 3).map((pillar) => formatGanji(pillar.ganji));
  const pillars = `${formatGanji(daeun.yearPillar)}/${formatGanji(daeun.monthPillar)}`;
  return `${daeun.start.direction} ${pillars} ${String(daeun.start.startAge)} ${first.join(' ')}`;
}

/** 양력 출생 입력으로 대운 (오류면 테스트 실패) */
function daeunOf(date: [number, number, number], time: BirthInput['time']): DaeunCalculation {
  const [year, month, day] = date;
  const result = calculateDaeun({
    date: { calendar: 'solar', year, month, day },
    time,
    sex: 'male',
    place: SEOUL_JONGNO,
  });
  if (!result.ok) throw new Error(result.error.code);
  return result.value;
}

describe('순역 (양남음녀 순행)', () => {
  it('연간이 양이면 남자 순행·여자 역행, 음이면 반대', () => {
    expect(daeunDirectionOf('甲', 'male')).toBe('forward');
    expect(daeunDirectionOf('甲', 'female')).toBe('backward');
    expect(daeunDirectionOf('乙', 'male')).toBe('backward');
    expect(daeunDirectionOf('乙', 'female')).toBe('forward');
  });
});

describe('거리 환산 (三日為一年·一日為四月·一時為十日)', () => {
  it('『三命通會』 예: 5일 3시진(7,560분)은 1년 9개월', () => {
    expect(daeunSpanOf(5 * 1440 + 3 * 120)).toEqual({ years: 1, months: 9, days: 0, hours: 0 });
  });

  it('하루 = 4개월, 1시진 = 10일, 1분 = 2시간', () => {
    expect(daeunSpanOf(1440)).toEqual({ years: 0, months: 4, days: 0, hours: 0 });
    expect(daeunSpanOf(120)).toEqual({ years: 0, months: 0, days: 10, hours: 0 });
    expect(daeunSpanOf(12 + 1.5)).toEqual({ years: 0, months: 0, days: 1, hours: 3 });
  });

  it('대운수 반올림은 0.5년(1.5일)에서 올리고 최소 1, 버림은 0도 낸다', () => {
    expect(daeunStartAgeOf(8640, 'round')).toBe(2);
    expect(daeunStartAgeOf(6480, 'round')).toBe(2);
    expect(daeunStartAgeOf(6479, 'round')).toBe(1);
    expect(daeunStartAgeOf(360, 'round')).toBe(1);
    expect(daeunStartAgeOf(6480, 'floor')).toBe(1);
    expect(daeunStartAgeOf(360, 'floor')).toBe(0);
  });
});

describe('교운 순간과 대운표', () => {
  it('출생 현지 달력에 년 → 개월 → 일 → 시간 순서로 더하고, 없는 날은 말일로 맞춘다', () => {
    const span = { years: 1, months: 2, days: 3, hours: 4 };
    expect(addLocalSpan(kst(2024, 1, 10, 6), KST_SECONDS, span)).toEqual(kst(2025, 3, 13, 10));
    const oneYear = { years: 1, months: 0, days: 0, hours: 0 };
    expect(addLocalSpan(kst(2024, 2, 29, 12), KST_SECONDS, oneYear)).toEqual(kst(2025, 2, 28, 12));
    const oneMonth = { years: 0, months: 1, days: 0, hours: 0 };
    expect(addLocalSpan(kst(2024, 1, 31, 8), KST_SECONDS, oneMonth)).toEqual(kst(2024, 2, 29, 8));
    const lateHours = { years: 0, months: 0, days: 0, hours: 20 };
    expect(addLocalSpan(kst(2024, 12, 31, 23), KST_SECONDS, lateHours)).toEqual(
      kst(2025, 1, 1, 19),
    );
  });

  it('월주에서 한 칸씩, 10년마다: 역행은 甲子 앞으로 癸亥', () => {
    const daeun = daeunAt(kst(2024, 3, 7, 12), 'male', KST_SECONDS);
    expect(summary(daeun)).toBe('forward 甲辰/丁卯 9 戊辰 己巳 庚午');
    expect(daeun.pillars).toHaveLength(10);
    expect(daeun.pillars.map((pillar) => pillar.startAge)).toEqual([
      9, 19, 29, 39, 49, 59, 69, 79, 89, 99,
    ]);
    // 세는 나이: 2033년 교운이면 2033 − 2024 + 1 = 10 (만 나이 대운수는 9)
    expect(daeun.pillars.slice(0, 2).map((pillar) => pillar.koreanAge)).toEqual([10, 20]);
    const tenth = daeun.pillars[9]?.handover.epochMilliseconds ?? 0;
    const first = daeun.start.handover.epochMilliseconds;
    expect(new Date(tenth).getUTCFullYear() - new Date(first).getUTCFullYear()).toBe(90);
    const gapja = ganjiAt(ganjiIndex('乙', '丑') ?? 0);
    const backward = daeunPillarsOf(gapja, { ...daeun.start, direction: 'backward' }, 2);
    expect(backward.map((pillar) => formatGanji(pillar.ganji))).toEqual(['甲子', '癸亥']);
  });

  it('첫 교운 순간은 출생 + 거리 환산이고 대운수와 1년 안쪽으로 맞는다', () => {
    const daeun = daeunAt(kst(2024, 3, 7, 12), 'male', KST_SECONDS);
    const years =
      (daeun.start.handover.epochMilliseconds - kst(2024, 3, 7, 12).epochMilliseconds) /
      (365.2425 * 24 * HOUR_MS);
    expect(Math.abs(years - daeun.start.exactYears)).toBeLessThan(0.01);
    expect(Math.abs(daeun.start.startAge - daeun.start.exactYears)).toBeLessThanOrEqual(0.5);
  });
});

describe('대운의 앞쪽과 뒤쪽 다섯 해 (T18.5)', () => {
  const start = { offsetSeconds: KST_SECONDS };
  const pillar = { handover: kst(2023, 8, 20, 6) };

  it('다섯 해가 되는 순간부터 뒤쪽이고, 끝은 앞쪽은 다섯 해, 뒤쪽은 열 해 뒤다', () => {
    const middle = kst(2028, 8, 20, 6);
    const before = { epochMilliseconds: middle.epochMilliseconds - 1 };
    expect(daeunHalfAt(start, pillar, pillar.handover)).toEqual({ half: 'front', until: middle });
    expect(daeunHalfAt(start, pillar, before).half).toBe('front');
    expect(daeunHalfAt(start, pillar, middle)).toEqual({
      half: 'back',
      until: kst(2033, 8, 20, 6),
    });
  });
});

describe('출생 입력의 대운 (시각 모름·경계 출생)', () => {
  it('시각을 알고 경계가 아니면 출생 순간 하나', () => {
    const result = daeunOf([2024, 2, 4], { known: true, hour: 17, minute: 0 });
    expect(result.basis).toBe('birth-time');
    expect(summary(result.primary)).toBe('backward 癸卯/乙丑 10 甲子 癸亥 壬戌');
    expect(result.alternatives).toEqual([]);
  });

  it("'대략'으로 입춘(17:27) 10분 안이면 입춘 뒤 대운도 낸다", () => {
    const result = daeunOf([2024, 2, 4], { known: true, hour: 17, minute: 20, approximate: true });
    expect(result.approximate).toBe(true);
    expect(result.alternatives.map(summary)).toEqual(['forward 甲辰/丙寅 10 丁卯 戊辰 己巳']);
  });

  it('시각 모름이면 정오를 대표로 하고, 그날 입춘이 들면 순역·월주가 다른 대운을 함께 낸다', () => {
    const result = daeunOf([2024, 2, 4], { known: false });
    expect(result.basis).toBe('day-range');
    expect(summary(result.primary)).toBe('backward 癸卯/乙丑 10 甲子 癸亥 壬戌');
    expect(result.alternatives.map(summary)).toEqual(['forward 甲辰/丙寅 10 丁卯 戊辰 己巳']);
  });

  it('시각 모름으로 하루 안에서 대운수가 갈리면 둘 다 낸다 (2024-03-07: 9·10)', () => {
    const result = daeunOf([2024, 3, 7], { known: false });
    expect(summary(result.primary)).toBe('forward 甲辰/丁卯 9 戊辰 己巳 庚午');
    expect(result.alternatives.map(summary)).toEqual(['forward 甲辰/丁卯 10 戊辰 己巳 庚午']);
  });

  it('때를 알면 그 때의 가운데를 대표로 하고, 그 때에 절입이 없으면 다른 대운도 없다 (T18.9)', () => {
    const dawn = daeunOf([2024, 2, 4], { known: false, period: 'dawn' });
    expect(summary(dawn.primary)).toBe('backward 癸卯/乙丑 10 甲子 癸亥 壬戌');
    expect(dawn.alternatives).toEqual([]);
    const night = daeunOf([2024, 2, 4], { known: false, period: 'night' });
    expect(summary(night.primary)).toBe('forward 甲辰/丙寅 10 丁卯 戊辰 己巳');
  });

  it('지원 범위 밖 날짜는 사주 계산과 같은 오류', () => {
    const result = calculateDaeun({
      date: { calendar: 'solar', year: 1900, month: 1, day: 1 },
      time: { known: false },
      sex: 'female',
      place: SEOUL_JONGNO,
    });
    expect(result.ok).toBe(false);
  });
});
