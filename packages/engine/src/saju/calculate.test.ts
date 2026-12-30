import { describe, expect, it } from 'vitest';

import { formatGanji } from '../ganji/sexagenary';
import { birthPlaceOf, searchPlaces, type PlaceEntry } from '../place';
import { ULLEUNG_CODE } from '../place/places';
import type { LocalDateTime } from '../types/calendar';
import type { BirthInput } from '../types/input';
import type { FourPillars } from '../types/pillars';
import type { CalculationOptions } from '../types/options';
import { TRACE_STEPS, type CalculationResult } from '../types/result';
import { calculateSaju, supportedSolarDate } from './calculate';
import { resolveCalculationOptions } from './options';

const SEOUL_JONGNO = { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 } as const;
const BUSAN = { region: 'KR', name: '부산광역시 중구', longitude: 129.03 } as const;

/** 양력·시각을 아는 입력 */
function solarInput(local: LocalDateTime, place: BirthInput['place'] = SEOUL_JONGNO): BirthInput {
  const { hour, minute, ...date } = local;
  return {
    date: { calendar: 'solar', ...date },
    time: { known: true, hour, minute },
    sex: 'female',
    place,
  };
}

/** 계산 결과 (오류면 테스트 실패) */
function calculate(input: BirthInput, options?: CalculationOptions): CalculationResult {
  const outcome = calculateSaju(input, options);
  if (!outcome.ok) throw new Error(outcome.error.code);
  return outcome.result;
}

/** 사주를 '甲子 …'로 (시주 없으면 '-') */
function text(pillars: FourPillars): string {
  return [pillars.year, pillars.month, pillars.day, pillars.hour]
    .map((ganji) => (ganji === null ? '-' : formatGanji(ganji)))
    .join(' ');
}

/** 현지 시각 'YYYY-MM-DD HH:MM' */
function localText(local: LocalDateTime | undefined): string {
  if (local === undefined) return '';
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${String(local.year)}-${pad(local.month)}-${pad(local.day)} ${pad(local.hour)}:${pad(local.minute)}`;
}

/** 스냅샷용 요약: 사주, 옵션, 경계, 후보, 계산 과정 한 줄씩 */
function summary(result: CalculationResult): string {
  const { options } = result;
  const lines = [
    `사주 ${text(result.pillars)} (시각 ${result.hourKnown ? '앎' : '모름'})`,
    `옵션 ${options.profileId} ${options.jasiRule} ${options.trueSolarTime} 덮어씀=[${options.overridden.join(',')}]`,
    ...result.boundaries.map(
      (notice) =>
        `경계 ${notice.kind} [${notice.affects.join(',')}] ${notice.minutesFromBoundary.toFixed(2)}분 (${notice.sources.join(',')})`,
    ),
    ...result.candidates.map(
      (candidate) => `후보 ${text(candidate.pillars)} ← ${candidate.boundary}`,
    ),
    ...result.trace.map((step) => {
      const parts = [
        step.step,
        localText(step.local),
        step.instant === undefined ? '' : new Date(step.instant.epochMilliseconds).toISOString(),
        step.offsetMinutes === undefined ? '' : `${step.offsetMinutes.toFixed(2)}분`,
        step.detail ?? '',
        step.sources.join(','),
      ];
      return `  ${parts.filter((part) => part !== '').join(' | ')}`;
    }),
  ];
  return lines.join('\n');
}

describe('계산 옵션 풀기 (PRD 6.1)', () => {
  it('기본 프로파일: 정자시·진태양시(경도), 덮어쓴 항목 없음', () => {
    expect(resolveCalculationOptions()).toEqual({
      profileId: 'default',
      jasiRule: 'jeongJasi',
      trueSolarTime: 'longitude',
      overridden: [],
    });
  });

  it('프로파일과 다른 값만 덮어쓴 항목으로 센다', () => {
    expect(resolveCalculationOptions({ jasiRule: 'jeongJasi' }).overridden).toEqual([]);
    expect(
      resolveCalculationOptions({ jasiRule: 'yaJasi', trueSolarTime: 'off' }).overridden,
    ).toEqual(['jasiRule', 'trueSolarTime']);
  });

  it('없는 프로파일은 예외 (프로그래밍 오류)', () => {
    expect(() => resolveCalculationOptions({ profileId: 'none' })).toThrow();
  });
});

describe('대표 사례 스냅샷 (FR-CAL-13)', () => {
  it.each<[string, BirthInput, CalculationOptions | undefined]>([
    [
      '양력 서울 1990-05-15 14:30 기본 옵션',
      solarInput({ year: 1990, month: 5, day: 15, hour: 14, minute: 30 }),
      undefined,
    ],
    [
      '음력 1987 윤6월 15일 08:10 서울',
      {
        date: { calendar: 'lunar', year: 1987, month: 6, day: 15, isLeapMonth: true },
        time: { known: true, hour: 8, minute: 10 },
        sex: 'male',
        place: SEOUL_JONGNO,
      },
      undefined,
    ],
    [
      '시각 모름 2024-02-04(입춘 날) 서울',
      {
        date: { calendar: 'solar', year: 2024, month: 2, day: 4 },
        time: { known: false },
        sex: 'male',
        place: SEOUL_JONGNO,
      },
      undefined,
    ],
    [
      '서머타임 1988-07-01 10:00 부산',
      solarInput({ year: 1988, month: 7, day: 1, hour: 10, minute: 0 }, BUSAN),
      undefined,
    ],
    [
      'UTC+8:30 시기 1958-03-01 06:00 서울, 진태양시 끔',
      solarInput({ year: 1958, month: 3, day: 1, hour: 6, minute: 0 }),
      { trueSolarTime: 'off' },
    ],
    [
      '자시 2000-01-02 00:10 서울, 야자시 (진태양시로 전날 23:37)',
      solarInput({ year: 2000, month: 1, day: 2, hour: 0, minute: 10 }),
      { jasiRule: 'yaJasi' },
    ],
    [
      '두 번 있는 시각 1954-03-20 23:31 서울',
      solarInput({ year: 1954, month: 3, day: 20, hour: 23, minute: 31 }),
      undefined,
    ],
  ])('%s', (_, input, options) => {
    expect(summary(calculate(input, options))).toMatchSnapshot();
  });
});

describe('입력 오류 (FR-IN-06)', () => {
  const time = { known: true, hour: 12, minute: 0 } as const;

  it.each([
    ['1908-03-31 (표준시 도입 전)', { calendar: 'solar', year: 1908, month: 3, day: 31 }],
    ['2051-01-01', { calendar: 'solar', year: 2051, month: 1, day: 1 }],
    [
      '음력 1907-12-01 (음력 표 밖)',
      { calendar: 'lunar', year: 1907, month: 12, day: 1, isLeapMonth: false },
    ],
  ] as const)('지원 범위 밖: %s → OUT_OF_RANGE, 범위는 1908-04-01 ~ 2050-12-31', (_, date) => {
    const outcome = calculateSaju({ date, time, sex: 'male', place: SEOUL_JONGNO });
    expect(outcome).toEqual({
      ok: false,
      error: {
        code: 'OUT_OF_RANGE',
        input: date,
        supportedFrom: { year: 1908, month: 4, day: 1 },
        supportedTo: { year: 2050, month: 12, day: 31 },
      },
    });
  });

  it('없는 날짜·없는 윤달·없는 시각', () => {
    const base = { time, sex: 'male', place: SEOUL_JONGNO } as const;
    const invalid = calculateSaju({
      ...base,
      date: { calendar: 'solar', year: 2001, month: 2, day: 29 },
    });
    const noLeap = calculateSaju({
      ...base,
      date: { calendar: 'lunar', year: 2000, month: 3, day: 1, isLeapMonth: true },
    });
    const badHour = calculateSaju(
      solarInput({ year: 2000, month: 1, day: 1, hour: 24, minute: 0 }),
    );
    expect(
      invalid.ok
        ? null
        : [invalid.error.code, 'reason' in invalid.error ? invalid.error.reason : ''],
    ).toEqual(['INVALID_DATE', 'day-out-of-range']);
    expect(
      noLeap.ok ? null : [noLeap.error.code, 'reason' in noLeap.error ? noLeap.error.reason : ''],
    ).toEqual(['INVALID_DATE', 'leap-month-not-found']);
    expect(badHour.ok ? null : badHour.error.code).toBe('NONEXISTENT_TIME');
  });

  it('입력 폼용 날짜 확인 supportedSolarDate: 범위 양 끝 안쪽은 양력 날짜, 밖은 OUT_OF_RANGE', () => {
    expect(supportedSolarDate({ calendar: 'solar', year: 1908, month: 4, day: 1 })).toEqual({
      ok: true,
      value: { year: 1908, month: 4, day: 1 },
    });
    expect(supportedSolarDate({ calendar: 'solar', year: 2050, month: 12, day: 31 }).ok).toBe(true);
    const lunarAfter = supportedSolarDate({
      calendar: 'lunar',
      year: 2050,
      month: 12,
      day: 1,
      isLeapMonth: false,
    });
    expect(lunarAfter.ok ? null : lunarAfter.error.code).toBe('OUT_OF_RANGE');
  });
});

describe('모든 계산 결과에 trace (PLAN T1.10 완료 조건)', () => {
  /** 1908-04-01부터 2050-12-31까지 61일 간격, 시각은 날마다 다르게, 다섯 번에 한 번은 시각 모름 */
  function sampleInputs(): BirthInput[] {
    const inputs: BirthInput[] = [];
    const first = Date.UTC(1908, 3, 1);
    const last = Date.UTC(2050, 11, 31);
    for (let day = first, index = 0; day <= last; day += 61 * 86_400_000, index += 1) {
      const date = new Date(day);
      const local = {
        year: date.getUTCFullYear(),
        month: date.getUTCMonth() + 1,
        day: date.getUTCDate(),
        hour: (index * 7) % 24,
        minute: (index * 13) % 60,
      };
      const input = solarInput(local, index % 2 === 0 ? SEOUL_JONGNO : BUSAN);
      inputs.push(index % 5 === 0 ? { ...input, time: { known: false } } : input);
    }
    return inputs;
  }

  it('표본 855건: 단계가 PRD 4.2 순서이고 4주로 끝나며, 마지막 단계의 4주가 결과와 같다', () => {
    const inputs = sampleInputs();
    expect(inputs).toHaveLength(855);
    for (const input of inputs) {
      for (const options of [undefined, { jasiRule: 'yaJasi', trueSolarTime: 'off' }] as const) {
        const result = calculate(input, options);
        const steps = result.trace.map((step) => step.step);
        expect(steps).toEqual(TRACE_STEPS.filter((step) => step !== 'lunar-to-solar'));
        const hour = result.pillars.hour === null ? 'unknown' : formatGanji(result.pillars.hour);
        expect(result.trace.at(-1)?.detail).toBe(
          `year=${formatGanji(result.pillars.year)} month=${formatGanji(result.pillars.month)} day=${formatGanji(result.pillars.day)} hour=${hour}`,
        );
        expect(result.hourKnown).toBe(input.time.known);
      }
    }
  });

  it('같은 입력·옵션이면 같은 결과 (NFR-ACC-05)', () => {
    const input = solarInput({ year: 1990, month: 5, day: 15, hour: 14, minute: 30 });
    expect(calculate(input)).toEqual(calculate(input));
  });
});

describe('때만 아는 출생 (T18.9)', () => {
  it('시주는 비우고, 고른 때와 될 수 있는 시지, 계산 과정에 그 때를 남긴다', () => {
    const base = solarInput({ year: 2000, month: 6, day: 15, hour: 0, minute: 0 });
    const result = calculate({ ...base, time: { known: false, period: 'dawn' } });
    expect(result.pillars.hour).toBeNull();
    expect([result.hourKnown, result.timePeriod]).toEqual([false, 'dawn']);
    expect(result.possibleHours.join('')).toBe('子丑寅卯');
    expect(result.boundaries).toEqual([]);
    expect(result.trace[0]?.detail).toContain('time=unknown(dawn)');
    const whole = calculate({ ...base, time: { known: false } });
    expect([whole.timePeriod, whole.possibleHours]).toEqual([null, []]);
  });
});

describe('출생지를 넓게 골랐을 때 (T18.10)', () => {
  /** 그 출생지에서 그 시각에 태어난 사주 */
  const calculateAt = (place: PlaceEntry, time: { hour: number; minute: number }) =>
    calculate({
      ...solarInput({ year: 1990, month: 5, day: 15, ...time }),
      place: birthPlaceOf(place),
    });
  const placeOf = (query: string) => {
    const [place] = searchPlaces(query);
    if (place === undefined) throw new Error(query);
    return place;
  };
  /** 오후 9시~11시 59분. 시진이 바뀌는 때와 밤 11시(사주 시계)가 모두 들어 있다 */
  const times = Array.from({ length: 180 }, (_, index) => ({
    hour: 21 + Math.floor(index / 60),
    minute: index % 60,
  }));

  it.each(['강원', '경북', '전남', '경기', '수원', '광주광역시'])(
    '%s: 그 안 어느 시·군의 사주든 지금 결과이거나 후보에 있다',
    (query) => {
      const area = placeOf(query);
      const inside = searchPlaces(area.district ?? area.province, 100).filter(
        ({ code, province, longitudeReach }) =>
          code !== ULLEUNG_CODE && province === area.province && longitudeReach === 0,
      );
      expect(inside.length).toBeGreaterThan(3);
      for (const time of times) {
        const wide = calculateAt(area, time);
        const known = [wide.pillars, ...wide.candidates.map(({ pillars }) => pillars)].map(text);
        for (const place of inside) expect(known).toContain(text(calculateAt(place, time).pillars));
      }
    },
  );

  it('폭은 결과에 담고, 진태양시를 쓰지 않으면 0', () => {
    const input = {
      ...solarInput({ year: 1990, month: 5, day: 15, hour: 15, minute: 40 }),
      place: birthPlaceOf(placeOf('강원')),
    };
    expect(calculate(input).placeReachMinutes).toBeCloseTo(3.7, 1);
    expect(calculate(input, { trueSolarTime: 'off' }).placeReachMinutes).toBe(0);
    expect(calculate(solarInput({ ...input.date, hour: 15, minute: 40 })).placeReachMinutes).toBe(
      0,
    );
  });
});

describe('출생 시각 대략 (T2.5)', () => {
  // 서울 종로 15:40 → 진태양시 15:07:56, 申시 경계(15:00)에서 7.93분 뒤
  const local = { year: 1990, month: 5, day: 15, hour: 15, minute: 40 };

  it('기본(정확한 시각): 판정 폭 3분 밖이라 경계 안내 없음', () => {
    const result = calculate(solarInput(local));
    expect(result.timeApproximate).toBe(false);
    expect(result.boundaries).toEqual([]);
  });

  it('대략: 申시 경계 10분 안이라 未시 사주를 후보로, 계산 과정 입력 단계에 approximate=true', () => {
    const base = solarInput(local);
    const result = calculate({
      ...base,
      time: { known: true, hour: 15, minute: 40, approximate: true },
    });
    expect(result.timeApproximate).toBe(true);
    expect(text(result.pillars)).toBe('庚午 辛巳 庚辰 甲申');
    expect(result.boundaries.map((notice) => [notice.kind, notice.affects])).toEqual([
      ['hour-branch', ['hour']],
    ]);
    expect(result.boundaries[0]?.minutesFromBoundary).toBeCloseTo(7.93, 2);
    expect(result.candidates.map((candidate) => text(candidate.pillars))).toEqual([
      '庚午 辛巳 庚辰 癸未',
    ]);
    expect(result.trace[0]?.detail).toContain('time=15:40 approximate=true');
  });
});
