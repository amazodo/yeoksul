import { epochDayOf, gregorianDateProblem } from '../calendar/gregorian';
import { TIMEZONE_TABLE } from '../generated/timezone-table';
import type { CalendarDate, LocalDateTime, UtcInstant } from '../types/calendar';
import type { EngineError, EngineResult } from '../types/errors';
import type { BirthPlace } from '../types/input';
import type { TimeZoneTable } from '../types/time-zone';

const SECOND_MS = 1000;
const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;
const HOURS_PER_DAY = 24;
const MINUTES_PER_HOUR = 60;
const DATE_KEY_YEAR = 10_000;
const DATE_KEY_MONTH = 100;

/** 다른 해석의 이유: 건너뛴 시각, 두 번 있는 시각, 출처끼리 서머타임 시행 여부가 다른 기간 */
export type AlternativeReason = 'skipped' | 'repeated' | 'uncertain-dst';

/** 현지 시계 시각의 해석 하나 */
export interface TimeInterpretation {
  readonly instant: UtcInstant;
  /** 그 시각에 적용한 UTC 오프셋 (초) */
  readonly offsetSeconds: number;
  readonly isDst: boolean;
  /** 그 오프셋에 든 서머타임 보정량 (초, 0이면 표준시) */
  readonly dstSeconds: number;
}

/** 기본 해석 대신 가능한 해석 */
export interface AlternativeInterpretation extends TimeInterpretation {
  readonly reason: AlternativeReason;
}

/** 현지 시계 시각 → UTC 결과 (FR-CAL-01·02, NFR-ACC-05·06) */
export interface LocalTimeResolution extends TimeInterpretation {
  readonly alternatives: readonly AlternativeInterpretation[];
  /** 근거 자료 ID (docs/sources) */
  readonly sources: readonly string[];
}

/** UTC 순간의 오프셋 */
export interface UtcOffset {
  readonly offsetSeconds: number;
  readonly isDst: boolean;
}

/** 오프셋이 하나인 구간 [startMs, endMs). dstSeconds: 서머타임 보정량 (초) */
interface OffsetSegment extends UtcOffset {
  readonly startMs: number;
  readonly endMs: number;
  readonly dstSeconds: number;
}

/** 출처끼리 서머타임 시행 여부가 다른 기간 (현지 날짜, 양 끝 포함). shiftSeconds: 대안 해석의 오프셋 차이 */
interface UncertainDstWindow {
  readonly from: CalendarDate;
  readonly to: CalendarDate;
  readonly shiftSeconds: number;
}

/** 기본 근거: tzdata Asia/Seoul, Wikipedia 시간 변경 목록 */
const BASE_SOURCES = ['DV-D24', 'DV-D07'] as const;
/** 한국 표의 서머타임은 늘 1시간 */
const KOREA_DST_SECONDS = 3600;
const SECONDS_PER_MINUTE = 60;
const PAD_DIGITS = 2;

/** 국내 출생의 시간대 표 (tzdata Asia/Seoul, T1.6) */
export const KOREA_TIME_ZONE: TimeZoneTable = {
  id: 'Asia/Seoul',
  initialOffsetSeconds: TIMEZONE_TABLE.initialOffsetSeconds,
  transitions: TIMEZONE_TABLE.transitions.map(
    ([utcSeconds, offsetSeconds, isDst]) =>
      [utcSeconds, offsetSeconds, isDst ? KOREA_DST_SECONDS : 0] as const,
  ),
  sources: BASE_SOURCES,
};
/** 출처 불일치 근거: 국가기록원 */
const UNCERTAIN_SOURCE = 'DV-D08';

/** timezone-transitions/meta.yaml discrepancies를 기간으로 정리한 것 (T1.6 설계 표) */
const UNCERTAIN_DST_WINDOWS: readonly UncertainDstWindow[] = [
  {
    from: { year: 1945, month: 5, day: 1 },
    to: { year: 1945, month: 9, day: 30 },
    shiftSeconds: 3600,
  },
  {
    from: { year: 1948, month: 6, day: 1 },
    to: { year: 1948, month: 9, day: 12 },
    shiftSeconds: -3600,
  },
  {
    from: { year: 1952, month: 5, day: 1 },
    to: { year: 1952, month: 9, day: 30 },
    shiftSeconds: 3600,
  },
  {
    from: { year: 1953, month: 5, day: 1 },
    to: { year: 1953, month: 9, day: 30 },
    shiftSeconds: 3600,
  },
  {
    from: { year: 1954, month: 5, day: 1 },
    to: { year: 1954, month: 9, day: 30 },
    shiftSeconds: 3600,
  },
  {
    from: { year: 1961, month: 5, day: 1 },
    to: { year: 1961, month: 8, day: 9 },
    shiftSeconds: 3600,
  },
];

/** 전이 표를 구간 목록으로 푼다 (첫 구간은 첫 오프셋, 마지막 구간은 끝이 없다) */
function buildSegments(zone: TimeZoneTable): OffsetSegment[] {
  const segments: OffsetSegment[] = [];
  let startMs = Number.NEGATIVE_INFINITY;
  let current = { offsetSeconds: zone.initialOffsetSeconds, isDst: false, dstSeconds: 0 };
  for (const [utcSeconds, offsetSeconds, dstSeconds] of zone.transitions) {
    const endMs = utcSeconds * SECOND_MS;
    segments.push({ ...current, startMs, endMs });
    startMs = endMs;
    current = { offsetSeconds, isDst: dstSeconds > 0, dstSeconds };
  }
  segments.push({ ...current, startMs, endMs: Number.POSITIVE_INFINITY });
  return segments;
}

/** 시간대마다 한 번 푼 구간 */
const SEGMENT_CACHE = new WeakMap<TimeZoneTable, readonly OffsetSegment[]>();

/** 시간대의 오프셋 구간 */
function segmentsOf(zone: TimeZoneTable): readonly OffsetSegment[] {
  const cached = SEGMENT_CACHE.get(zone);
  if (cached !== undefined) return cached;
  const segments = buildSegments(zone);
  SEGMENT_CACHE.set(zone, segments);
  return segments;
}

/** UTC 순간이 든 구간 */
function segmentAt(instant: UtcInstant, zone: TimeZoneTable): OffsetSegment {
  const segment = segmentsOf(zone).find(
    (entry) =>
      entry.startMs <= instant.epochMilliseconds && instant.epochMilliseconds < entry.endMs,
  );
  if (segment === undefined) throw new RangeError('UTC 순간이 올바르지 않습니다');
  return segment;
}

/** UTC 순간의 오프셋·서머타임 여부 (zone 생략: 국내) */
export function utcOffsetAt(instant: UtcInstant, zone: TimeZoneTable = KOREA_TIME_ZONE): UtcOffset {
  const { offsetSeconds, isDst } = segmentAt(instant, zone);
  return { offsetSeconds, isDst };
}

/** UTC 순간의 당시 표준시 오프셋 (초, 서머타임 보정량을 뺀 값) */
export function standardOffsetSecondsAt(
  instant: UtcInstant,
  zone: TimeZoneTable = KOREA_TIME_ZONE,
): number {
  const { offsetSeconds, dstSeconds } = segmentAt(instant, zone);
  return offsetSeconds - dstSeconds;
}

/** 출생지의 시간대 표: 국내는 Asia/Seoul, 해외는 고른 시간대(또는 직접 정한 표준시) */
export function birthTimeZoneOf(place: BirthPlace): TimeZoneTable {
  return place.region === 'KR' ? KOREA_TIME_ZONE : place.timeZone;
}

/** 'UTC+08:00' 꼴 이름 */
function offsetLabel(offsetSeconds: number): string {
  const sign = offsetSeconds < 0 ? '−' : '+';
  const minutes = Math.abs(offsetSeconds) / SECONDS_PER_MINUTE;
  const hh = String(Math.floor(minutes / SECONDS_PER_MINUTE)).padStart(PAD_DIGITS, '0');
  const mm = String(minutes % SECONDS_PER_MINUTE).padStart(PAD_DIGITS, '0');
  return `UTC${sign}${hh}:${mm}`;
}

/** 직접 정한 표준시: 서머타임 없이 늘 같은 오프셋 (1970년 이전 합쳐진 시간대를 고칠 때, T6.4) */
export function fixedOffsetTimeZone(offsetSeconds: number): TimeZoneTable {
  if (!Number.isInteger(offsetSeconds)) throw new RangeError('오프셋은 정수(초)여야 합니다');
  return {
    id: offsetLabel(offsetSeconds),
    initialOffsetSeconds: offsetSeconds,
    transitions: [],
    sources: [],
  };
}

/** 현지 시계 시각을 오프셋으로 해석한다 */
function interpret(
  localMs: number,
  offset: UtcOffset & { readonly dstSeconds: number },
): TimeInterpretation {
  return {
    instant: { epochMilliseconds: localMs - offset.offsetSeconds * SECOND_MS },
    offsetSeconds: offset.offsetSeconds,
    isDst: offset.isDst,
    dstSeconds: offset.dstSeconds,
  };
}

/** 현지 시계 시각이 들어맞는 구간들 (0개: 건너뛴 시각, 2개: 두 번 있는 시각) */
function matchingSegments(localMs: number, segments: readonly OffsetSegment[]): OffsetSegment[] {
  return segments.filter((segment) => {
    const utcMs = localMs - segment.offsetSeconds * SECOND_MS;
    return segment.startMs <= utcMs && utcMs < segment.endMs;
  });
}

/** 시계가 앞으로 뛴 전이 중 현지 시각이 그 틈에 든 것의 앞·뒤 구간 */
function skippedAround(
  localMs: number,
  segments: readonly OffsetSegment[],
): [OffsetSegment, OffsetSegment] | undefined {
  for (const [index, before] of segments.entries()) {
    const after = segments[index + 1];
    if (after === undefined) return undefined;
    const gapStart = before.endMs + before.offsetSeconds * SECOND_MS;
    const gapEnd = before.endMs + after.offsetSeconds * SECOND_MS;
    if (gapStart <= localMs && localMs < gapEnd) return [before, after];
  }
  return undefined;
}

/** 전이 표로 정한 기본 해석과 건너뜀·반복 대안 */
function transitionInterpretations(
  localMs: number,
  zone: TimeZoneTable,
): [TimeInterpretation, ...AlternativeInterpretation[]] {
  const segments = segmentsOf(zone);
  const matches = matchingSegments(localMs, segments).map((segment) => interpret(localMs, segment));
  const [first, second] = matches.sort(
    (a, b) => a.instant.epochMilliseconds - b.instant.epochMilliseconds,
  );
  if (first !== undefined) {
    return second === undefined ? [first] : [first, { ...second, reason: 'repeated' }];
  }
  const around = skippedAround(localMs, segments);
  if (around === undefined) throw new Error('시간대 표에서 현지 시각을 찾지 못했습니다');
  const [before, after] = around;
  return [interpret(localMs, before), { ...interpret(localMs, after), reason: 'skipped' }];
}

/** 날짜 비교용 정수 (YYYYMMDD) */
function dateKey(date: CalendarDate): number {
  return date.year * DATE_KEY_YEAR + date.month * DATE_KEY_MONTH + date.day;
}

/** 출처끼리 다른 기간이면 서머타임 여부를 뒤집은 대안 */
function uncertainAlternative(
  local: LocalDateTime,
  localMs: number,
  primary: TimeInterpretation,
): AlternativeInterpretation | undefined {
  const key = dateKey(local);
  const window = UNCERTAIN_DST_WINDOWS.find(
    (entry) => dateKey(entry.from) <= key && key <= dateKey(entry.to),
  );
  if (window === undefined) return undefined;
  const offset = {
    offsetSeconds: primary.offsetSeconds + window.shiftSeconds,
    isDst: !primary.isDst,
    dstSeconds: primary.isDst ? 0 : KOREA_DST_SECONDS,
  };
  return { ...interpret(localMs, offset), reason: 'uncertain-dst' };
}

/** 입력 시각·날짜 확인 (없는 시각·날짜면 오류) */
function localInputProblem(local: LocalDateTime): EngineError | undefined {
  if (!Number.isInteger(local.year)) throw new RangeError('연도는 정수여야 합니다');
  const hourOk = Number.isInteger(local.hour) && local.hour >= 0 && local.hour < HOURS_PER_DAY;
  const minuteOk =
    Number.isInteger(local.minute) && local.minute >= 0 && local.minute < MINUTES_PER_HOUR;
  if (!hourOk || !minuteOk)
    return { code: 'NONEXISTENT_TIME', reason: 'clock-out-of-range', local };
  const problem = gregorianDateProblem(local);
  if (problem === undefined) return undefined;
  const { year, month, day } = local;
  return { code: 'INVALID_DATE', reason: problem, input: { calendar: 'solar', year, month, day } };
}

/**
 * 출생지 현지 시계 시각 → UTC 순간 (D4·D7, zone 생략: 국내).
 * 건너뛴 시각은 전이 전 오프셋(아직 시계를 바꾸지 않음)을, 두 번 있는 시각은 앞의 순간을 기본으로 하고
 * 나머지를 대안으로 돌려준다. 국내 표에서 출처끼리 서머타임 시행 여부가 다른 기간이면 뒤집은 해석도 대안으로 붙인다.
 */
export function resolveLocalTime(
  local: LocalDateTime,
  zone: TimeZoneTable = KOREA_TIME_ZONE,
): EngineResult<LocalTimeResolution> {
  const error = localInputProblem(local);
  if (error !== undefined) return { ok: false, error };
  const localMs = epochDayOf(local) * DAY_MS + local.hour * HOUR_MS + local.minute * MINUTE_MS;
  const [primary, ...alternatives] = transitionInterpretations(localMs, zone);
  const uncertain =
    zone === KOREA_TIME_ZONE ? uncertainAlternative(local, localMs, primary) : undefined;
  const sources = uncertain === undefined ? zone.sources : [...zone.sources, UNCERTAIN_SOURCE];
  return {
    ok: true,
    value: {
      ...primary,
      alternatives: uncertain === undefined ? alternatives : [...alternatives, uncertain],
      sources,
    },
  };
}
