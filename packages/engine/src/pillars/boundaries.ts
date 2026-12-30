/**
 * 경계 출생 감지와 시각 모름 (FR-CAL-11·12, NFR-ACC-04·06, T1.9).
 * 출생 순간이 경계에 가까우면 경계 너머의 사주를 후보로 만들고, 바뀌는 기둥과 이유(경계 종류)를 함께 돌려준다.
 * - solar-term: 절입 순간에서 절입 표 오차 폭(KASI 1분, 계산값 3분) 안 → 연주·월주. 시각이 대략(T2.5)이면 시진·자시와 함께 10분
 * - hour-branch·jasi: 사주 시계의 시진 경계(홀수 시)·자정에서 3분 안 → 시주, 일진이 바뀌면 jasi.
 *   출생지를 시·도나 시로 넓게 골랐으면 그 지역의 동서 끝까지 더한다 (T18.10)
 * - jasi-rule: 사주 시계 23시대 → 다른 자시 규칙의 일주
 * - standard-time·daylight-saving: 건너뛴·두 번 있는 시각, 출처마다 서머타임이 다른 기간의 다른 해석 (T1.6)
 * 경계 너머의 사주가 같으면 안내하지 않는다.
 */
import type { Branch, JasiRule } from '@yeoksul/knowledge';

import { calendarDateOf, epochDayOf } from '../calendar/gregorian';
import {
  nextJeolAfter,
  SOLAR_TERM_BOUNDARY_MARGIN_MINUTES,
  SOLAR_TERM_SOURCE_IDS,
} from '../calendar/solar-terms';
import { hourRangeOf, middleHourOf, type DayPeriod } from '../time/day-period';
import {
  resolveLocalTime,
  type AlternativeInterpretation,
  type LocalTimeResolution,
} from '../time/timezone';
import { sajuClockOf } from '../time/true-solar-time';
import type { CalendarDate, UtcInstant } from '../types/calendar';
import type { EngineResult } from '../types/errors';
import { PILLAR_POSITIONS, type FourPillars, type PillarPosition } from '../types/pillars';
import type { BoundaryKind, BoundaryNotice, PillarCandidate } from '../types/result';
import { fourPillarsOf, type PillarComputation, type PillarSettings } from './four-pillars';

const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;
const HOURS_PER_DAY = 24;

/** 시진 하나의 길이 (2시간, 밀리초) */
const BRANCH_MS = 7_200_000;

/** 자시가 시작되는 시각 (23시, 하루 안의 밀리초) */
const JASI_START_MS = 82_800_000;

/**
 * 시진·자시 경계 판정 폭 (분).
 * 시·군·구 대표 좌표와 읍면동 좌표의 경도 차이가 99%는 1.1분 이내(DV-D30 읍면동 3,565곳)이고,
 * 입력 시각의 초 버림이 최대 1분이라 그 합(약 2.1분)보다 넓게 잡는다.
 */
export const CLOCK_BOUNDARY_MARGIN_MINUTES = 3;

/**
 * 출생 시각이 대략일 때의 경계 판정 폭 (분, T2.5).
 * T1.14 결정: 기본 폭 3분은 두고, 입력에서 '대략(±10분)'을 고르면 시진·자시와 절입 경계를 10분 안까지 본다.
 */
export const APPROXIMATE_TIME_MARGIN_MINUTES = 10;

/** 입력이 얼마나 정확한지: 시각이 대략인지(T2.5), 출생지를 넓게 골랐는지(T18.10) */
export interface BirthPrecision {
  readonly approximate?: boolean;
  /** 고른 지역 안 어디냐에 따라 사주 시계가 달라지는 폭 (분, 한쪽) */
  readonly placeReachMinutes?: number;
}

/** 시진·자시 경계 판정 폭 (분): 출생지를 넓게 골랐으면 그 지역의 동서 끝까지 더 본다 */
function clockMarginMinutes({ approximate, placeReachMinutes = 0 }: BirthPrecision): number {
  const base =
    approximate === true ? APPROXIMATE_TIME_MARGIN_MINUTES : CLOCK_BOUNDARY_MARGIN_MINUTES;
  return base + placeReachMinutes;
}

/** 절입 경계 판정 폭 (분): 절입 표 오차 폭, 시각이 대략이면 10분과 큰 쪽 */
export function solarTermMarginMinutes(
  source: keyof typeof SOLAR_TERM_BOUNDARY_MARGIN_MINUTES,
  approximate: boolean,
): number {
  const table = SOLAR_TERM_BOUNDARY_MARGIN_MINUTES[source];
  return approximate ? Math.max(table, APPROXIMATE_TIME_MARGIN_MINUTES) : table;
}

/** 자시 규칙 논의의 근거 자료 ID */
export const JASI_RULE_SOURCE_IDS = ['CM-P02', 'CM-P04'] as const;

/** 다른 자시 규칙 */
const OTHER_JASI_RULE: Readonly<Record<JasiRule, JasiRule>> = {
  jeongJasi: 'yaJasi',
  yaJasi: 'jeongJasi',
};

/** 경계 안내와 후보 */
export interface BoundaryAnalysis {
  readonly boundaries: readonly BoundaryNotice[];
  readonly candidates: readonly PillarCandidate[];
}

/** 시각을 알 때의 결과: 4주와 근거, 경계 안내와 후보 */
export interface KnownTimeAnalysis extends BoundaryAnalysis {
  readonly computation: PillarComputation;
}

/** 시각을 모를 때의 결과: 시주 없는 삼주(그날 정오, 때를 알면 그 가운데 기준), 경계 안내와 후보 */
export interface UnknownTimeAnalysis extends BoundaryAnalysis {
  readonly pillars: FourPillars;
  /** 대표로 삼은 시각(현지 시계)으로 낸 4주와 근거 */
  readonly middle: PillarComputation;
  /** 새벽·아침처럼 때를 알 때 될 수 있는 시지 (시간 순서). 때도 모르면 빈 배열 */
  readonly possibleHours: readonly Branch[];
}

/** 경계 하나: 종류, 경계 순간, 경계 너머의 사주, 근거 */
interface Crossing {
  readonly kind: BoundaryKind;
  readonly at: UtcInstant;
  readonly pillars: FourPillars;
  readonly sources: readonly string[];
}

/** 두 사주에서 다른 기둥 */
function changedPositions(primary: FourPillars, other: FourPillars): PillarPosition[] {
  return PILLAR_POSITIONS.filter((position) => primary[position]?.index !== other[position]?.index);
}

/** 경계들을 안내와 후보로 (바뀌는 기둥이 없으면 빼고, 같은 사주 후보는 하나만) */
function collect(
  primary: FourPillars,
  birth: UtcInstant,
  crossings: readonly Crossing[],
): BoundaryAnalysis {
  const boundaries: BoundaryNotice[] = [];
  const candidates: PillarCandidate[] = [];
  for (const crossing of crossings) {
    const affects = changedPositions(primary, crossing.pillars);
    if (affects.length === 0) continue;
    const minutesFromBoundary =
      (birth.epochMilliseconds - crossing.at.epochMilliseconds) / MINUTE_MS;
    boundaries.push({ ...crossing, minutesFromBoundary, affects });
    const known = candidates.some((candidate) => {
      return changedPositions(candidate.pillars, crossing.pillars).length === 0;
    });
    if (!known) candidates.push({ pillars: crossing.pillars, boundary: crossing.kind });
  }
  return { boundaries, candidates };
}

/** 경계 너머의 순간: 출생이 경계와 같거나 뒤면 경계 1밀리초 전, 앞이면 경계 순간 */
function otherSide(birth: UtcInstant, at: number): UtcInstant {
  return { epochMilliseconds: birth.epochMilliseconds >= at ? at - 1 : at };
}

/** 출생 순간 앞뒤의 절입 중 판정 폭 안의 것 */
function solarTermCrossings(
  birth: UtcInstant,
  computation: PillarComputation,
  longitude: number,
  settings: PillarSettings,
  approximate: boolean,
): Crossing[] {
  return [computation.jeol, nextJeolAfter(birth)].flatMap((jeol) => {
    const at = jeol.instant.epochMilliseconds;
    const marginMs = solarTermMarginMinutes(jeol.source, approximate) * MINUTE_MS;
    if (Math.abs(birth.epochMilliseconds - at) > marginMs) return [];
    const { pillars } = fourPillarsOf(otherSide(birth, at), longitude, settings);
    const sources = SOLAR_TERM_SOURCE_IDS[jeol.source];
    return [{ kind: 'solar-term' as const, at: jeol.instant, pillars, sources }];
  });
}

/** 사주 시계의 시진 경계(홀수 시)와 자정 중 판정 폭 안의 것 */
function clockCrossings(
  birth: UtcInstant,
  computation: PillarComputation,
  longitude: number,
  settings: PillarSettings,
  precision: BirthPrecision,
): Crossing[] {
  const { clockMilliseconds, offsetMilliseconds } = computation.clock;
  const branchStart = Math.floor((clockMilliseconds - HOUR_MS) / BRANCH_MS) * BRANCH_MS + HOUR_MS;
  const dayStart = Math.floor(clockMilliseconds / DAY_MS) * DAY_MS;
  const marks = [branchStart, branchStart + BRANCH_MS, dayStart, dayStart + DAY_MS];
  const marginMs = clockMarginMinutes(precision) * MINUTE_MS;
  return marks.flatMap((mark) => {
    if (Math.abs(clockMilliseconds - mark) > marginMs) return [];
    const at = mark - offsetMilliseconds;
    const { pillars } = fourPillarsOf(otherSide(birth, at), longitude, settings);
    const kind = pillars.day.index === computation.pillars.day.index ? 'hour-branch' : 'jasi';
    return [{ kind, at: { epochMilliseconds: at }, pillars, sources: [] }];
  });
}

/** 23시대 출생이면 다른 자시 규칙의 사주 */
function jasiRuleCrossings(
  birth: UtcInstant,
  computation: PillarComputation,
  longitude: number,
  settings: PillarSettings,
): Crossing[] {
  if (!computation.isLateJasi) return [];
  const { clockMilliseconds, offsetMilliseconds } = computation.clock;
  const jasiStart = Math.floor(clockMilliseconds / DAY_MS) * DAY_MS + JASI_START_MS;
  const other = { ...settings, jasiRule: OTHER_JASI_RULE[settings.jasiRule] };
  const { pillars } = fourPillarsOf(birth, longitude, other);
  const at = { epochMilliseconds: jasiStart - offsetMilliseconds };
  return [{ kind: 'jasi-rule', at, pillars, sources: JASI_RULE_SOURCE_IDS }];
}

/**
 * 다른 시각 해석의 경계 종류: 서머타임 여부가 갈리면 daylight-saving, 아니면 standard-time.
 * 서머타임 불확실 기간의 해석(uncertain-dst)은 늘 서머타임 여부를 뒤집으므로 daylight-saving이다.
 */
function interpretationKind(
  resolution: LocalTimeResolution,
  alternative: AlternativeInterpretation,
): BoundaryKind {
  return alternative.isDst === resolution.isDst ? 'standard-time' : 'daylight-saving';
}

/** 건너뛴·두 번 있는 시각, 서머타임 불확실 기간의 다른 해석 */
function interpretationCrossings(
  resolution: LocalTimeResolution,
  longitude: number,
  settings: PillarSettings,
): Crossing[] {
  return resolution.alternatives.map((alternative) => ({
    kind: interpretationKind(resolution, alternative),
    at: alternative.instant,
    pillars: fourPillarsOf(alternative.instant, longitude, settings).pillars,
    sources: resolution.sources,
  }));
}

/**
 * 시각을 알 때: 현지 시각 해석(T1.6)의 기본 순간으로 4주를 내고 경계를 살핀다 (FR-CAL-11).
 * 경계 너머 후보는 경계 하나씩만 넘긴 사주다 (두 경계를 함께 넘긴 조합은 만들지 않는다).
 * 시각이 대략이면 시진·자시·절입 경계를 10분 안까지 본다 (T2.5).
 * 출생지를 넓게 골랐으면 시진·자시 경계를 그 지역의 동서 끝까지 더 본다 (T18.10).
 */
export function analyzeKnownTime(
  resolution: LocalTimeResolution,
  longitude: number,
  settings: PillarSettings,
  precision: BirthPrecision = {},
): KnownTimeAnalysis {
  const { approximate = false } = precision;
  const birth = resolution.instant;
  const computation = fourPillarsOf(birth, longitude, settings);
  const crossings = [
    ...solarTermCrossings(birth, computation, longitude, settings, approximate),
    ...clockCrossings(birth, computation, longitude, settings, precision),
    ...jasiRuleCrossings(birth, computation, longitude, settings),
    ...interpretationCrossings(resolution, longitude, settings),
  ];
  return { computation, ...collect(computation.pillars, birth, crossings) };
}

/** 시주를 뺀 사주 */
function withoutHour(pillars: FourPillars): FourPillars {
  return { ...pillars, hour: null };
}

/** 하루 구간 안에서 삼주가 바뀔 수 있는 순간들: 절입, 사주 시계의 23시·자정, 오프셋 변경 */
function changePoints(start: number, end: number, longitude: number, settings: PillarSettings) {
  const points = new Set<number>([start]);
  for (let jeol = nextJeolAfter({ epochMilliseconds: start - 1 }); ;) {
    if (jeol.instant.epochMilliseconds >= end) break;
    points.add(jeol.instant.epochMilliseconds);
    jeol = nextJeolAfter(jeol.instant);
  }
  const offsetAt = (instant: number) =>
    sajuClockOf(
      { epochMilliseconds: instant },
      longitude,
      settings.trueSolarTime,
      settings.timeZone,
    ).offsetMilliseconds;
  // 그날 안에서 시계 오프셋이 바뀌면 두 오프셋의 23시·자정을 모두 본다 (지금 자료의 표준시 전이는 모두 현지 자정)
  for (const offset of new Set([offsetAt(start), offsetAt(end - 1)])) {
    const firstDay = Math.floor((start + offset) / DAY_MS) - 1;
    for (let day = firstDay; day * DAY_MS - offset < end; day += 1) {
      for (const mark of [day * DAY_MS, day * DAY_MS + JASI_START_MS]) {
        const instant = mark - offset;
        if (instant > start && instant < end) points.add(instant);
      }
    }
  }
  return [...points].sort((a, b) => a - b);
}

/** 바뀌는 순간마다의 삼주 구간 (같은 삼주가 이어지면 합친다) */
function segments(points: readonly number[], longitude: number, settings: PillarSettings) {
  const result: { start: number; pillars: FourPillars }[] = [];
  for (const point of points) {
    const instant = { epochMilliseconds: point };
    const pillars = withoutHour(fourPillarsOf(instant, longitude, settings).pillars);
    const last = result.at(-1);
    if (last === undefined || changedPositions(last.pillars, pillars).length > 0) {
      result.push({ start: point, pillars });
    }
  }
  return result;
}

/** 대표 시각의 구간과 다른 구간을 경계로: 앞 구간은 다음 구간의 시작, 뒤 구간은 자기 시작이 경계 */
function unknownTimeCrossings(
  parts: readonly { start: number; pillars: FourPillars }[],
  middle: PillarComputation,
  middleMs: number,
): Crossing[] {
  return parts.flatMap((part, index) => {
    if (changedPositions(middle.pillars, part.pillars).every((position) => position === 'hour'))
      return [];
    const boundary = part.start < middleMs ? (parts[index + 1]?.start ?? part.start) : part.start;
    const affects = changedPositions(withoutHour(middle.pillars), part.pillars);
    const kind: BoundaryKind =
      affects.includes('year') || affects.includes('month') ? 'solar-term' : 'jasi';
    const sources = kind === 'solar-term' ? SOLAR_TERM_SOURCE_IDS[middle.jeol.source] : [];
    return [{ kind, at: { epochMilliseconds: boundary }, pillars: part.pillars, sources }];
  });
}

/** 구간 안에서 될 수 있는 시지: 시작과, 그 뒤 두 시간마다 바뀌는 때 */
function hourBranchesBetween(
  start: number,
  end: number,
  longitude: number,
  settings: PillarSettings,
): Branch[] {
  const { clock } = fourPillarsOf({ epochMilliseconds: start }, longitude, settings);
  const sinceMark = (((clock.clockMilliseconds - HOUR_MS) % BRANCH_MS) + BRANCH_MS) % BRANCH_MS;
  const branches: Branch[] = [];
  for (let at = start; at < end; at += at === start ? BRANCH_MS - sinceMark : BRANCH_MS) {
    const { pillars } = fourPillarsOf({ epochMilliseconds: at }, longitude, settings);
    branches.push(pillars.hour.branch);
  }
  return branches;
}

/** 현지 날짜의 시각 해석 (기본 순간). 24시는 다음 날 0시다 */
function localInstant(
  date: CalendarDate,
  hour: number,
  settings: PillarSettings,
): EngineResult<UtcInstant> {
  const isNextDay = hour === HOURS_PER_DAY;
  const day = isNextDay ? calendarDateOf(epochDayOf(date) + 1) : date;
  const local = { ...day, hour: isNextDay ? 0 : hour, minute: 0 };
  const resolved = resolveLocalTime(local, settings.timeZone);
  return resolved.ok ? { ok: true, value: resolved.value.instant } : resolved;
}

/**
 * 시각을 모를 때 (FR-CAL-12): 시주 없이 그날 정오 기준 삼주를 내고,
 * 그날(현지 0시~다음 날 0시) 안에서 절입이나 자시 때문에 삼주가 달라질 수 있으면 후보로 돌려준다.
 * 새벽·아침처럼 때를 알면 그 때의 가운데를 기준으로, 그 때 안에서 달라지는 것만 본다 (T18.9).
 */
export function analyzeUnknownTime(
  date: CalendarDate,
  longitude: number,
  settings: PillarSettings,
  period?: DayPeriod,
): EngineResult<UnknownTimeAnalysis> {
  const range = hourRangeOf(period);
  const start = localInstant(date, range.start, settings);
  if (!start.ok) return start;
  const birth = localInstant(date, middleHourOf(range), settings);
  const end = localInstant(date, range.end, settings);
  if (!birth.ok) return birth;
  if (!end.ok) return end;
  const span = [start.value.epochMilliseconds, end.value.epochMilliseconds] as const;
  const middle = fourPillarsOf(birth.value, longitude, settings);
  const parts = segments(changePoints(...span, longitude, settings), longitude, settings);
  const crossings = unknownTimeCrossings(parts, middle, birth.value.epochMilliseconds);
  const pillars = withoutHour(middle.pillars);
  const possibleHours =
    period === undefined ? [] : hourBranchesBetween(...span, longitude, settings);
  const found = collect(pillars, birth.value, crossings);
  return { ok: true, value: { pillars, middle, possibleHours, ...found } };
}
