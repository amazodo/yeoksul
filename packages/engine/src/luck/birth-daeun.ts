/**
 * 출생 입력의 대운 (T4.5): 시각을 알면 그 순간, 모르면 그날 0~24시 범위로 센다.
 * 대운수나 대운 간지가 갈리면 모두 낸다 (Q5 ④). 절입 경계 판정 폭 안의 출생과
 * 서머타임 전환으로 시각이 둘로 읽히는 경우도 원국의 경계 처리(FR-CAL-11·12)처럼 함께 낸다.
 */
import { jeolOnOrBefore, nextJeolAfter, type SolarTermMoment } from '../calendar/solar-terms';
import { solarTermMarginMinutes } from '../pillars/boundaries';
import { supportedSolarDate } from '../saju/calculate';
import { hourRangeOf, middleHourOf } from '../time/day-period';
import { birthTimeZoneOf, resolveLocalTime, utcOffsetAt } from '../time/timezone';
import type { CalendarDate, UtcInstant } from '../types/calendar';
import type { EngineResult } from '../types/errors';
import type { BirthInput, BirthTimeInput, Sex } from '../types/input';
import type { TimeZoneTable } from '../types/time-zone';
import { daeunAt, type Daeun, type DaeunOptions } from './daeun';

/** 대운을 센 기준: 출생 순간, 또는 시각을 몰라 그날 하루 */
export type DaeunBasis = 'birth-time' | 'day-range';

/** 출생 입력의 대운 */
export interface DaeunCalculation {
  /** 시각을 알면 출생 순간, 모르면 그날 정오(때를 알면 그 가운데, 원국과 같은 기준)의 대운 */
  readonly primary: Daeun;
  /** 순역·월주·대운수가 대표와 다른 가능한 대운 (없으면 빈 배열) */
  readonly alternatives: readonly Daeun[];
  readonly basis: DaeunBasis;
  /** 시각을 '대략'(±10분)으로 입력: 교운 날짜에 ±1일을 붙인다 (Q5 ④) */
  readonly approximate: boolean;
}

const MINUTE_MS = 60_000;
/** 시각 모름: 마지막 시의 마지막 분 */
const LAST_MINUTE = 59;
/** 마지막 분(23:59)의 끝까지 (59.999초) */
const LAST_MINUTE_REST_MS = 59_999;

/** 대운을 셀 출생 정보: 성별과 출생지 시간대 */
interface DaeunSubject {
  readonly sex: Sex;
  readonly zone: TimeZoneTable;
}

/** 그 순간의 표준시·서머타임 오프셋으로 대운을 센다 */
function daeunOfInstant(instant: UtcInstant, subject: DaeunSubject, options: DaeunOptions): Daeun {
  return daeunAt(instant, subject.sex, utcOffsetAt(instant, subject.zone).offsetSeconds, options);
}

/** 순역·월주·대운수가 같으면 같은 대운으로 본다 */
function sameDaeun(left: Daeun, right: Daeun): boolean {
  return (
    left.start.direction === right.start.direction &&
    left.monthPillar.index === right.monthPillar.index &&
    left.start.startAge === right.start.startAge
  );
}

/** 대표와도, 서로도 다른 대운만 남긴다 */
function distinctFrom(primary: Daeun, others: readonly Daeun[]): Daeun[] {
  return others.reduce<Daeun[]>((kept, daeun) => {
    const seen = [primary, ...kept].some((item) => sameDaeun(item, daeun));
    return seen ? kept : [...kept, daeun];
  }, []);
}

/** 절입의 이쪽·저쪽 순간: 절입 바로 앞(1ms 전)과 절입 순간 */
function sidesOf(jeol: SolarTermMoment): UtcInstant[] {
  const at = jeol.instant.epochMilliseconds;
  return [{ epochMilliseconds: at - 1 }, jeol.instant];
}

/** 판정 폭 안에 절입이 있으면 그 절입의 양쪽 순간 */
function boundarySides(birth: UtcInstant, approximate: boolean): UtcInstant[] {
  const near = (jeol: SolarTermMoment) =>
    Math.abs(jeol.instant.epochMilliseconds - birth.epochMilliseconds) <=
    solarTermMarginMinutes(jeol.source, approximate) * MINUTE_MS;
  return [jeolOnOrBefore(birth), nextJeolAfter(birth)].filter(near).flatMap(sidesOf);
}

/** 시각을 아는 입력 */
type KnownTime = Extract<BirthTimeInput, { readonly known: true }>;
/** 시각을 모르는 입력 */
type UnknownTime = Extract<BirthTimeInput, { readonly known: false }>;

/** 시각을 알 때: 출생 순간, 서머타임으로 달리 읽히는 순간, 절입 경계 건너편 */
function knownTimeDaeun(
  time: KnownTime,
  subject: DaeunSubject,
  date: CalendarDate,
  options: DaeunOptions,
): EngineResult<DaeunCalculation> {
  const { hour, minute, approximate = false } = time;
  const resolution = resolveLocalTime({ ...date, hour, minute }, subject.zone);
  if (!resolution.ok) return resolution;
  const { instant, offsetSeconds, alternatives } = resolution.value;
  const primary = daeunAt(instant, subject.sex, offsetSeconds, options);
  const others = [
    ...alternatives.map((item) => item.instant),
    ...boundarySides(instant, approximate),
  ];
  const daeuns = others.map((item) => daeunOfInstant(item, subject, options));
  return {
    ok: true,
    value: {
      primary,
      alternatives: distinctFrom(primary, daeuns),
      basis: 'birth-time',
      approximate,
    },
  };
}

/** 그날 안에서 대운이 바뀔 수 있는 순간: 하루의 처음·끝과 그 사이 절입의 양쪽 */
function dayRangeInstants(start: UtcInstant, end: UtcInstant): UtcInstant[] {
  const crossings: UtcInstant[] = [];
  for (let jeol = nextJeolAfter(start); jeol.instant.epochMilliseconds <= end.epochMilliseconds;) {
    crossings.push(...sidesOf(jeol));
    jeol = nextJeolAfter(jeol.instant);
  }
  return [start, ...crossings, end];
}

/** 시각을 모를 때: 정오를 대표로, 그날 0시~24시 범위의 다른 대운을 함께 낸다. 때를 알면 그 때만 본다 (T18.9) */
function unknownTimeDaeun(
  { period }: UnknownTime,
  subject: DaeunSubject,
  date: CalendarDate,
  options: DaeunOptions,
): EngineResult<DaeunCalculation> {
  const { zone } = subject;
  const range = hourRangeOf(period);
  const middle = resolveLocalTime({ ...date, hour: middleHourOf(range), minute: 0 }, zone);
  const start = resolveLocalTime({ ...date, hour: range.start, minute: 0 }, zone);
  const last = resolveLocalTime({ ...date, hour: range.end - 1, minute: LAST_MINUTE }, zone);
  if (!middle.ok) return middle;
  if (!start.ok) return start;
  if (!last.ok) return last;
  const end = { epochMilliseconds: last.value.instant.epochMilliseconds + LAST_MINUTE_REST_MS };
  const primary = daeunAt(middle.value.instant, subject.sex, middle.value.offsetSeconds, options);
  const daeuns = dayRangeInstants(start.value.instant, end).map((item) =>
    daeunOfInstant(item, subject, options),
  );
  return {
    ok: true,
    value: {
      primary,
      alternatives: distinctFrom(primary, daeuns),
      basis: 'day-range',
      approximate: false,
    },
  };
}

/** 출생 입력의 대운 (FR-LUCK-01~03). 지원 범위 밖 날짜는 사주 계산과 같은 오류 */
export function calculateDaeun(
  input: BirthInput,
  options: DaeunOptions = {},
): EngineResult<DaeunCalculation> {
  const solar = supportedSolarDate(input.date);
  if (!solar.ok) return solar;
  const subject = { sex: input.sex, zone: birthTimeZoneOf(input.place) };
  return input.time.known
    ? knownTimeDaeun(input.time, subject, solar.value, options)
    : unknownTimeDaeun(input.time, subject, solar.value, options);
}
