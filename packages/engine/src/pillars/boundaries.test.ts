import { describe, expect, it } from 'vitest';

import { solarTermsOfYear } from '../calendar/solar-terms';
import { formatGanji } from '../ganji/sexagenary';
import type { DayPeriod } from '../time/day-period';
import { resolveLocalTime, type LocalTimeResolution } from '../time/timezone';
import type { LocalDateTime } from '../types/calendar';
import type { FourPillars } from '../types/pillars';
import {
  analyzeKnownTime,
  analyzeUnknownTime,
  APPROXIMATE_TIME_MARGIN_MINUTES,
  CLOCK_BOUNDARY_MARGIN_MINUTES,
  type BirthPrecision,
} from './boundaries';
import type { PillarSettings } from './four-pillars';

const MINUTE_MS = 60_000;
const SEOUL = 126.98;

const JEONG: PillarSettings = { jasiRule: 'jeongJasi', trueSolarTime: 'off' };
const YA: PillarSettings = { jasiRule: 'yaJasi', trueSolarTime: 'off' };
const JEONG_LMT: PillarSettings = { jasiRule: 'jeongJasi', trueSolarTime: 'longitude' };
const YA_LMT: PillarSettings = { jasiRule: 'yaJasi', trueSolarTime: 'longitude' };

/** 현지 시각 해석 (T1.6) */
function resolve(local: LocalDateTime): LocalTimeResolution {
  const result = resolveLocalTime(local);
  if (!result.ok) throw new Error(result.error.code);
  return result.value;
}

/** 순간으로 만든 해석 (다른 해석 없음) */
function atInstant(epochMilliseconds: number): LocalTimeResolution {
  return {
    instant: { epochMilliseconds },
    offsetSeconds: 32_400,
    isDst: false,
    dstSeconds: 0,
    alternatives: [],
    sources: [],
  };
}

/** 사주를 '甲子 …'로 (시주 없으면 '-') */
function text(pillars: FourPillars): string {
  return [pillars.year, pillars.month, pillars.day, pillars.hour]
    .map((ganji) => (ganji === null ? '-' : formatGanji(ganji)))
    .join(' ');
}

/** 경계 안내를 [종류, 바뀌는 기둥, 경계까지 분] 목록으로 */
function notices(resolution: LocalTimeResolution, longitude: number, settings: PillarSettings) {
  return analyzeKnownTime(resolution, longitude, settings).boundaries.map((notice) => [
    notice.kind,
    notice.affects.join(','),
    notice.minutesFromBoundary,
  ]);
}

/** 그해의 절기 순간 (밀리초) */
function termInstant(year: number, id: string): number {
  const moment = solarTermsOfYear(year).find((term) => term.term.id === id);
  if (moment === undefined) throw new Error(id);
  return moment.instant.epochMilliseconds;
}

/** 2024년 입춘. KASI 값이라 판정 폭 1분 */
const ipchun = termInstant(2024, 'ipchun');

describe('절입 경계 (solar-term)', () => {
  it('입춘 순간 출생: 1밀리초 전의 사주(전해·丑월)를 후보로, 연주·월주가 바뀐다', () => {
    const analysis = analyzeKnownTime(atInstant(ipchun), 135, JEONG);
    expect(text(analysis.computation.pillars).slice(0, 5)).toBe('甲辰 丙寅');
    expect(analysis.boundaries).toMatchObject([
      {
        kind: 'solar-term',
        affects: ['year', 'month'],
        minutesFromBoundary: 0,
        sources: ['DV-D02'],
      },
    ]);
    expect(text(analysis.candidates[0]?.pillars ?? analysis.computation.pillars).slice(0, 5)).toBe(
      '癸卯 乙丑',
    );
  });

  it('KASI 값은 1분 안이면 안내, 2분이면 안내 없음 (앞뒤 모두)', () => {
    expect(notices(atInstant(ipchun + MINUTE_MS), 135, JEONG)).toEqual([
      ['solar-term', 'year,month', 1],
    ]);
    expect(notices(atInstant(ipchun - MINUTE_MS), 135, JEONG)).toEqual([
      ['solar-term', 'year,month', -1],
    ]);
    expect(notices(atInstant(ipchun + 2 * MINUTE_MS), 135, JEONG)).toEqual([]);
  });

  it('계산값(2100년 경칩)은 3분 안이면 안내, 4분이면 안내 없음, 월주만 바뀐다', () => {
    const gyeongchip = termInstant(2100, 'gyeongchip');
    expect(notices(atInstant(gyeongchip + 3 * MINUTE_MS), 135, JEONG)).toEqual([
      ['solar-term', 'month', 3],
    ]);
    expect(notices(atInstant(gyeongchip + 4 * MINUTE_MS), 135, JEONG)).toEqual([]);
    expect(analyzeKnownTime(atInstant(gyeongchip), 135, JEONG).boundaries[0]?.sources).toEqual([
      'DV-D25',
    ]);
  });
});

describe('시진 경계 (hour-branch)', () => {
  it(`사주 시계의 홀수 시에서 ${String(CLOCK_BOUNDARY_MARGIN_MINUTES)}분 안이면 시주 후보`, () => {
    const day = { year: 2000, month: 6, day: 15 };
    expect(notices(resolve({ ...day, hour: 13, minute: 2 }), 135, JEONG)).toEqual([
      ['hour-branch', 'hour', 2],
    ]);
    expect(notices(resolve({ ...day, hour: 12, minute: 57 }), 135, JEONG)).toEqual([
      ['hour-branch', 'hour', -3],
    ]);
    expect(notices(resolve({ ...day, hour: 13, minute: 4 }), 135, JEONG)).toEqual([]);
  });

  it('진태양시를 켜면 보정한 시계로 판정한다 (서울 표준시 13:34 → 진태양시 13:01:55)', () => {
    const local = { year: 2000, month: 6, day: 15, hour: 13, minute: 34 };
    const [notice] = analyzeKnownTime(resolve(local), SEOUL, JEONG_LMT).boundaries;
    expect(notice?.kind).toBe('hour-branch');
    expect(notice?.minutesFromBoundary).toBeCloseTo(1.92, 2);
    expect(notices(resolve(local), 135, JEONG)).toEqual([]);
  });
});

describe('출생지를 넓게 골랐을 때 (T18.10)', () => {
  const local = { year: 2000, month: 6, day: 15, hour: 13, minute: 6 };
  const wide = (precision: BirthPrecision) =>
    analyzeKnownTime(resolve(local), 135, JEONG, precision).boundaries.map(({ kind }) => kind);

  it('시진 경계를 그 지역의 동서 끝까지 더 본다 (6분 떨어짐, 폭 3분 + 3.7분)', () => {
    expect(wide({})).toEqual([]);
    expect(wide({ placeReachMinutes: 2.9 })).toEqual([]);
    expect(wide({ placeReachMinutes: 3.7 })).toEqual(['hour-branch']);
  });

  it('시각까지 대략이면 두 폭을 더한다. 절입 경계는 출생지와 상관없다', () => {
    const later = { ...local, minute: 13 };
    const both = { approximate: true, placeReachMinutes: 3.7 };
    expect(analyzeKnownTime(resolve(later), 135, JEONG, both).boundaries).toHaveLength(1);
    const afterIpchun = atInstant(ipchun + 4 * MINUTE_MS);
    const { boundaries } = analyzeKnownTime(afterIpchun, 135, JEONG, { placeReachMinutes: 3.7 });
    expect(boundaries.filter(({ kind }) => kind === 'solar-term')).toEqual([]);
  });
});

describe('자시 경계 (jasi)와 자시 규칙 (jasi-rule)', () => {
  const day = { year: 2000, month: 1, day: 1 }; // 戊午일, 다음 날 己未일

  it('정자시 22:58: 23시를 넘으면 일주·시주가 바뀐다', () => {
    const analysis = analyzeKnownTime(resolve({ ...day, hour: 22, minute: 58 }), 135, JEONG);
    expect(notices(resolve({ ...day, hour: 22, minute: 58 }), 135, JEONG)).toEqual([
      ['jasi', 'day,hour', -2],
    ]);
    expect(text(analysis.candidates[0]?.pillars ?? analysis.computation.pillars).slice(-5)).toBe(
      '己未 甲子',
    );
  });

  it('정자시 23:01: 23시 앞(亥시)과 야자시 해석(그날 일진) 두 후보', () => {
    const analysis = analyzeKnownTime(resolve({ ...day, hour: 23, minute: 1 }), 135, JEONG);
    expect(analysis.boundaries.map((notice) => [notice.kind, notice.affects.join(',')])).toEqual([
      ['jasi', 'day,hour'],
      ['jasi-rule', 'day'],
    ]);
    expect(analysis.candidates.map((candidate) => text(candidate.pillars).slice(-5))).toEqual([
      '戊午 癸亥',
      '戊午 甲子',
    ]);
    expect(analysis.boundaries[1]?.sources).toEqual(['CM-P02', 'CM-P04']);
  });

  it('23:30은 자시 규칙 안내만, 경계까지 30분', () => {
    expect(notices(resolve({ ...day, hour: 23, minute: 30 }), 135, JEONG)).toEqual([
      ['jasi-rule', 'day', 30],
    ]);
    expect(notices(resolve({ ...day, hour: 23, minute: 30 }), 135, YA)).toEqual([
      ['jasi-rule', 'day', 30],
    ]);
  });

  it('야자시 00:01: 자정 앞은 전날 일진이라 일주만 바뀐다. 정자시는 자정이 경계가 아니다', () => {
    const local = { year: 2000, month: 1, day: 2, hour: 0, minute: 1 };
    expect(notices(resolve(local), 135, YA)).toEqual([['jasi', 'day', 1]]);
    expect(notices(resolve(local), 135, JEONG)).toEqual([]);
  });
});

describe('표준시·서머타임 해석 (standard-time, daylight-saving)', () => {
  it('1954-03-20 23:31(두 번 있는 시각): 뒤 해석은 진태양시 23:28이라 정자시 일주가 바뀐다', () => {
    const resolution = resolve({ year: 1954, month: 3, day: 20, hour: 23, minute: 31 });
    const analysis = analyzeKnownTime(resolution, SEOUL, JEONG_LMT);
    const notice = analysis.boundaries.find((item) => item.kind === 'standard-time');
    expect(notice?.affects).toEqual(['day', 'hour']);
    expect(notice?.minutesFromBoundary).toBe(-30);
  });

  it('1952-07-01 23:30(서머타임 불확실 기간): 서머타임으로 보면 22:30이라 일주·시주가 바뀐다', () => {
    const resolution = resolve({ year: 1952, month: 7, day: 1, hour: 23, minute: 30 });
    const analysis = analyzeKnownTime(resolution, 135, JEONG);
    const notice = analysis.boundaries.find((item) => item.kind === 'daylight-saving');
    expect(notice?.affects).toEqual(['day', 'hour']);
    expect(notice?.sources).toContain('DV-D08');
  });

  it('1987-05-10 02:30(건너뛴 시각): 두 해석 모두 丑시라 안내 없음', () => {
    const resolution = resolve({ year: 1987, month: 5, day: 10, hour: 2, minute: 30 });
    expect(resolution.alternatives).toHaveLength(1);
    expect(notices(resolution, 135, JEONG)).toEqual([]);
  });
});

describe('시각 모름 (FR-CAL-12)', () => {
  it('보통 날, 정자시: 시주 없이 삼주, 23시 이후면 다음 날 일진일 수 있다', () => {
    const result = analyzeUnknownTime({ year: 2000, month: 1, day: 1 }, 135, JEONG);
    if (!result.ok) throw new Error(result.error.code);
    expect(text(result.value.pillars)).toBe('己卯 丙子 戊午 -');
    expect(result.value.boundaries).toMatchObject([
      { kind: 'jasi', affects: ['day'], minutesFromBoundary: -660 },
    ]);
    expect(result.value.candidates.map((candidate) => text(candidate.pillars))).toEqual([
      '己卯 丙子 己未 -',
    ]);
  });

  it('보통 날, 야자시(표준시): 일주가 바뀌지 않으므로 후보 없음', () => {
    const result = analyzeUnknownTime({ year: 2000, month: 1, day: 1 }, 135, YA);
    expect(result.ok && result.value.candidates).toEqual([]);
  });

  it('야자시 + 진태양시(서울): 표준시 0시~0시 32분은 진태양시 전날이라 전날 일진일 수 있다', () => {
    const result = analyzeUnknownTime({ year: 2000, month: 1, day: 2 }, SEOUL, YA_LMT);
    if (!result.ok) throw new Error(result.error.code);
    expect(result.value.candidates.map((candidate) => text(candidate.pillars))).toEqual([
      '己卯 丙子 戊午 -',
    ]);
    expect(result.value.boundaries[0]?.kind).toBe('jasi');
    // 경계는 진태양시 자정 = UTC 2000-01-01 15:32:04.8 (경도 126.98° → UTC+8:27:55.2)
    expect(result.value.boundaries[0]?.at.epochMilliseconds).toBe(
      Date.UTC(2000, 0, 1, 15, 32, 4, 800),
    );
  });

  it('입춘 날(2024-02-04 17:27): 정오 기준 癸卯년 乙丑월, 입춘 뒤와 23시 뒤가 후보', () => {
    const result = analyzeUnknownTime({ year: 2024, month: 2, day: 4 }, 135, JEONG);
    if (!result.ok) throw new Error(result.error.code);
    expect(text(result.value.pillars).slice(0, 5)).toBe('癸卯 乙丑');
    expect(
      result.value.boundaries.map((notice) => [notice.kind, notice.affects.join(',')]),
    ).toEqual([
      ['solar-term', 'year,month'],
      ['solar-term', 'year,month,day'],
    ]);
    expect(result.value.boundaries[0]?.at.epochMilliseconds).toBe(termInstant(2024, 'ipchun'));
  });

  it('때를 알면 그 때 안에서 달라지는 것만 보고, 될 수 있는 시지를 함께 낸다 (T18.9)', () => {
    const day = { year: 2024, month: 2, day: 4 };
    const read = (period: DayPeriod) => {
      const result = analyzeUnknownTime(day, SEOUL, JEONG_LMT, period);
      if (!result.ok) throw new Error(result.error.code);
      const { pillars, boundaries, possibleHours } = result.value;
      return [
        text(pillars),
        boundaries.map(({ affects }) => affects.join(',')),
        possibleHours.join(''),
      ];
    };
    // 입춘은 17시 27분, 서울의 사주 시계는 표준시보다 32분 늦다
    expect(read('dawn')).toEqual(['癸卯 乙丑 戊戌 -', [], '子丑寅卯']);
    expect(read('daytime')).toEqual(['癸卯 乙丑 戊戌 -', [], '巳午未申']);
    expect(read('evening')).toEqual(['甲辰 丙寅 戊戌 -', ['year,month'], '申酉戌']);
    expect(read('night')).toEqual(['甲辰 丙寅 戊戌 -', ['day'], '戌亥子']);
  });

  it('없는 날짜는 INVALID_DATE', () => {
    const result = analyzeUnknownTime({ year: 2001, month: 2, day: 29 }, 135, JEONG);
    expect(result.ok ? null : result.error.code).toBe('INVALID_DATE');
  });
});

describe('출생 시각이 대략일 때 (T2.5): 판정 폭 3분 → 10분', () => {
  const day = { year: 2000, month: 6, day: 15 };

  /** 대략으로 넣은 시각의 경계 안내 */
  function approximate(resolution: LocalTimeResolution) {
    return analyzeKnownTime(resolution, 135, JEONG, { approximate: true }).boundaries.map(
      (notice) => [notice.kind, notice.affects.join(','), notice.minutesFromBoundary],
    );
  }

  it('시진 경계 7분: 기본 폭이면 안내 없음, 대략이면 시주 후보', () => {
    expect(notices(resolve({ ...day, hour: 13, minute: 7 }), 135, JEONG)).toEqual([]);
    expect(approximate(resolve({ ...day, hour: 13, minute: 7 }))).toEqual([
      ['hour-branch', 'hour', 7],
    ]);
  });

  it(`대략은 경계 앞뒤 ${String(APPROXIMATE_TIME_MARGIN_MINUTES)}분까지 (11분이면 안내 없음)`, () => {
    expect(approximate(resolve({ ...day, hour: 13, minute: 10 }))).toEqual([
      ['hour-branch', 'hour', 10],
    ]);
    expect(approximate(resolve({ ...day, hour: 12, minute: 50 }))).toEqual([
      ['hour-branch', 'hour', -10],
    ]);
    expect(approximate(resolve({ ...day, hour: 13, minute: 11 }))).toEqual([]);
    expect(approximate(resolve({ ...day, hour: 12, minute: 49 }))).toEqual([]);
  });

  it('자시 경계: 정자시 22:52는 대략이면 23시 너머(일주·시주가 바뀜)를 후보로', () => {
    expect(notices(resolve({ ...day, hour: 22, minute: 52 }), 135, JEONG)).toEqual([]);
    expect(approximate(resolve({ ...day, hour: 22, minute: 52 }))).toEqual([
      ['jasi', 'day,hour', -8],
    ]);
  });

  it('절입: KASI 값(판정 폭 1분)도 대략이면 10분까지 연주·월주 후보', () => {
    const ipchun = termInstant(2024, 'ipchun');
    const at = (minutes: number) => atInstant(ipchun + minutes * MINUTE_MS);
    expect(notices(at(5), 135, JEONG)).toEqual([]);
    expect(approximate(at(5))).toEqual([['solar-term', 'year,month', 5]]);
    expect(approximate(at(-10))).toEqual([['solar-term', 'year,month', -10]]);
    expect(approximate(at(11))).toEqual([]);
  });
});
