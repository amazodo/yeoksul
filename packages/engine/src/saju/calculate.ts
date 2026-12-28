/**
 * 사주 계산 진입점 (T1.10): 출생 입력 → 양력 날짜 → 현지 시각 해석 → 4주·경계 후보 → 계산 과정.
 * 입력 때문에 계산할 수 없으면 오류를 값으로 돌려준다 (FR-IN-06). 같은 입력·옵션이면 늘 같은 결과다 (NFR-ACC-05).
 */
import { epochDayOf } from '../calendar/gregorian';
import { monthTimingOf } from '../calendar/solar-terms';
import { toSolarDate } from '../calendar/lunar';
import { analyzeKnownTime, analyzeUnknownTime, type BoundaryAnalysis } from '../pillars/boundaries';
import type { PillarComputation, PillarSettings } from '../pillars/four-pillars';
import { birthTimeZoneOf, resolveLocalTime, type LocalTimeResolution } from '../time/timezone';
import type { CalendarDate, LocalDateTime } from '../types/calendar';
import type { EngineError, EngineResult } from '../types/errors';
import type { BirthDateInput, BirthInput } from '../types/input';
import type { FourPillars } from '../types/pillars';
import { SUPPORTED_FIRST_BIRTH_DATE, SUPPORTED_LAST_BIRTH_DATE } from '../types/range';
import type { CalculateSaju, CalculationOutcome } from '../types/result';
import { resolveCalculationOptions } from './options';
import { buildTrace } from './trace';

/** 시각을 모를 때 기준으로 삼는 시각 (정오) */
const NOON_HOUR = 12;

/** 시각 해석과 4주·경계 분석을 묶은 중간 결과 */
interface Analysis extends BoundaryAnalysis {
  readonly local: LocalDateTime;
  readonly resolution: LocalTimeResolution;
  readonly computation: PillarComputation;
  readonly pillars: FourPillars;
}

/** 지원 범위 밖 오류 (Q2) */
function outOfRange(date: BirthDateInput): EngineError {
  return {
    code: 'OUT_OF_RANGE',
    input: date,
    supportedFrom: SUPPORTED_FIRST_BIRTH_DATE,
    supportedTo: SUPPORTED_LAST_BIRTH_DATE,
  };
}

/**
 * 생년월일을 양력으로 바꾸고 지원 범위(1908-04-01~2050-12-31)를 확인한다.
 * 입력 폼이 계산 전에 날짜만 미리 확인할 때도 쓴다 (FR-IN-06, T1.12)
 */
export function supportedSolarDate(date: BirthDateInput): EngineResult<CalendarDate> {
  const solar = toSolarDate(date);
  if (!solar.ok) {
    // 음력 표 범위 밖 오류도 지원 범위로 바꿔 알린다
    return solar.error.code === 'OUT_OF_RANGE' ? { ok: false, error: outOfRange(date) } : solar;
  }
  const day = epochDayOf(solar.value);
  const inRange =
    day >= epochDayOf(SUPPORTED_FIRST_BIRTH_DATE) && day <= epochDayOf(SUPPORTED_LAST_BIRTH_DATE);
  return inRange ? solar : { ok: false, error: outOfRange(date) };
}

/** 시각을 알 때: 그 시각으로 4주와 경계 후보 (시각이 대략이면 경계 판정 폭 10분, T2.5) */
function analyzeKnown(
  local: LocalDateTime,
  longitude: number,
  settings: PillarSettings,
  approximate: boolean,
): EngineResult<Analysis> {
  const resolution = resolveLocalTime(local, settings.timeZone);
  if (!resolution.ok) return resolution;
  const analysis = analyzeKnownTime(resolution.value, longitude, settings, approximate);
  const { computation } = analysis;
  return {
    ok: true,
    value: { ...analysis, local, resolution: resolution.value, pillars: computation.pillars },
  };
}

/** 시각을 모를 때: 정오 기준 삼주와 그날 안의 후보 */
function analyzeUnknown(
  date: CalendarDate,
  longitude: number,
  settings: PillarSettings,
): EngineResult<Analysis> {
  const local = { ...date, hour: NOON_HOUR, minute: 0 };
  const resolution = resolveLocalTime(local, settings.timeZone);
  const analysis = analyzeUnknownTime(date, longitude, settings);
  if (!resolution.ok) return resolution;
  if (!analysis.ok) return analysis;
  const { noon, ...rest } = analysis.value;
  return { ok: true, value: { ...rest, local, resolution: resolution.value, computation: noon } };
}

/** 입력 시각(앎·대략·모름)에 따라 4주와 경계 후보 */
function analyzeInput(
  input: BirthInput,
  date: CalendarDate,
  settings: PillarSettings,
): EngineResult<Analysis> {
  const { longitude } = input.place;
  if (!input.time.known) return analyzeUnknown(date, longitude, settings);
  const { hour, minute, approximate = false } = input.time;
  return analyzeKnown({ ...date, hour, minute }, longitude, settings, approximate);
}

/** 사주를 계산한다 (FR-CAL-01~13) */
export const calculateSaju: CalculateSaju = (input, options): CalculationOutcome => {
  const resolved = resolveCalculationOptions(options);
  const solar = supportedSolarDate(input.date);
  if (!solar.ok) return solar;
  const settings = {
    jasiRule: resolved.jasiRule,
    trueSolarTime: resolved.trueSolarTime,
    timeZone: birthTimeZoneOf(input.place),
  };
  const analysis = analyzeInput(input, solar.value, settings);
  if (!analysis.ok) return analysis;
  const { local, resolution, computation, pillars, boundaries, candidates } = analysis.value;
  const hourKnown = input.time.known;
  const context = { input, options: resolved, solarDate: solar.value, local, resolution };
  const result = {
    pillars,
    dayDate: computation.dayDate,
    hourKnown,
    timeApproximate: input.time.known && input.time.approximate === true,
    boundaries,
    candidates,
    trace: buildTrace({ ...context, computation, hourKnown }),
    options: resolved,
    monthTiming: monthTimingOf(resolution.instant),
  };
  return { ok: true, result };
};
