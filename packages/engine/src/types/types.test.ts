import { describe, expect, expectTypeOf, it } from 'vitest';

import { ganjiAt, type Ganji } from '../ganji/sexagenary';
import {
  BOUNDARY_KINDS,
  ENGINE_ERROR_CODES,
  PILLAR_POSITIONS,
  SOLAR_TERM_YEAR_RANGE,
  SUPPORTED_FIRST_BIRTH_DATE,
  SUPPORTED_LAST_BIRTH_DATE,
  TRACE_STEPS,
  type BirthDateInput,
  type BirthInput,
  type CalculationOutcome,
  type CalculationResult,
  type EngineError,
  type EngineErrorCode,
  type FourPillars,
  type InvalidDateReason,
  type PillarPosition,
} from './index';

const SEOUL = { region: 'KR', name: '서울특별시 종로구', longitude: 126.98 } as const;

/** 예시 결과: 시각을 모르는 경우 */
const RESULT_WITHOUT_HOUR: CalculationResult = {
  pillars: { year: ganjiAt(0), month: ganjiAt(2), day: ganjiAt(10), hour: null },
  dayDate: { year: 1990, month: 5, day: 10 },
  hourKnown: false,
  timeApproximate: false,
  placeReachMinutes: 0,
  timePeriod: null,
  possibleHours: [],
  boundaries: [],
  candidates: [],
  trace: [{ step: 'input', sources: [] }],
  options: {
    profileId: 'default',
    jasiRule: 'jeongJasi',
    trueSolarTime: 'longitude',
    overridden: [],
  },
  monthTiming: { elapsedDaysInMonth: 3.5, half: 'early' },
};

/** 결과에서 4주 또는 오류 코드를 꺼낸다 (유니온 좁히기 확인용) */
function describeOutcome(outcome: CalculationOutcome): FourPillars | EngineErrorCode {
  return outcome.ok ? outcome.result.pillars : outcome.error.code;
}

describe('공용 타입 — 입력', () => {
  it('양력·음력(윤달)·시각 모름 입력을 표현한다', () => {
    const solar: BirthInput = {
      date: { calendar: 'solar', year: 1990, month: 5, day: 10 },
      time: { known: true, hour: 23, minute: 30 },
      sex: 'male',
      place: SEOUL,
    };
    const lunar: BirthInput = {
      date: { calendar: 'lunar', year: 1990, month: 5, day: 10, isLeapMonth: true },
      time: { known: false },
      sex: 'female',
      place: SEOUL,
    };
    expect(solar.time.known).toBe(true);
    expect(lunar.date.calendar === 'lunar' && lunar.date.isLeapMonth).toBe(true);
  });

  it('음력 입력에는 윤달 여부가 필요하고, 시각을 알면 시·분이 필요하다 (컴파일 오류 확인)', () => {
    // @ts-expect-error 음력 날짜에 isLeapMonth가 없으면 타입 오류
    const missingLeap: BirthDateInput = { calendar: 'lunar', year: 1990, month: 5, day: 10 };
    // @ts-expect-error 시각을 안다고 하면서 분이 없으면 타입 오류
    const missingMinute: BirthInput['time'] = { known: true, hour: 23 };
    expect([missingLeap, missingMinute]).toHaveLength(2);
  });
});

describe('공용 타입 — 결과와 오류', () => {
  it('시각을 모르면 시주가 null일 수 있다 (FR-CAL-12)', () => {
    expectTypeOf<FourPillars['hour']>().toEqualTypeOf<Ganji | null>();
    expect(describeOutcome({ ok: true, result: RESULT_WITHOUT_HOUR })).toEqual(
      RESULT_WITHOUT_HOUR.pillars,
    );
  });

  it('결과 유니온은 ok로, 오류 유니온은 code로 좁혀진다', () => {
    expectTypeOf<
      Extract<CalculationOutcome, { ok: true }>['result']
    >().toEqualTypeOf<CalculationResult>();
    expectTypeOf<
      Extract<EngineError, { code: 'INVALID_DATE' }>['reason']
    >().toEqualTypeOf<InvalidDateReason>();
    const error: EngineError = {
      code: 'INVALID_DATE',
      reason: 'leap-month-not-found',
      input: { calendar: 'lunar', year: 2001, month: 1, day: 1, isLeapMonth: true },
    };
    expect(describeOutcome({ ok: false, error })).toBe('INVALID_DATE');
  });

  it('오류 코드는 지원 범위 밖·존재하지 않는 날짜·존재하지 않는 시각 세 가지다', () => {
    expect(ENGINE_ERROR_CODES).toEqual(['OUT_OF_RANGE', 'INVALID_DATE', 'NONEXISTENT_TIME']);
  });
});

describe('공용 상수', () => {
  it('기둥 자리는 연·월·일·시 순서다', () => {
    expect(PILLAR_POSITIONS).toEqual(['year', 'month', 'day', 'hour']);
    expectTypeOf<PillarPosition>().toEqualTypeOf<keyof FourPillars>();
  });

  it('계산 과정은 PRD 4.2의 보정 순서를 따르고, 경계 종류는 여섯 가지다', () => {
    const order = TRACE_STEPS.join(' → ');
    expect(order).toBe(
      'input → lunar-to-solar → standard-time → daylight-saving → utc → true-solar-time → solar-term → jasi → pillars',
    );
    expect(BOUNDARY_KINDS).toHaveLength(6);
  });

  it('지원 출생 범위(1908-04-01 ~ 2050-12-31)는 절입 시각 계산 범위(1900~2150) 안에 있다', () => {
    expect(SUPPORTED_FIRST_BIRTH_DATE).toEqual({ year: 1908, month: 4, day: 1 });
    expect(SUPPORTED_FIRST_BIRTH_DATE.year).toBeGreaterThanOrEqual(SOLAR_TERM_YEAR_RANGE.first);
    expect(SUPPORTED_LAST_BIRTH_DATE.year).toBeLessThanOrEqual(SOLAR_TERM_YEAR_RANGE.last);
  });
});
