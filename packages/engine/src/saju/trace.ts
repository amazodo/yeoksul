/**
 * 계산 과정 기록 (FR-CAL-13, T1.10): PRD 4.2 보정 순서대로 단계별 시각·오프셋·근거를 남긴다.
 * detail은 문장이 아니라 'key=value'를 빈칸으로 이은 값이다. 화면(전문가 모드)이 문구로 바꾼다.
 * 시각을 모르면 그날 정오를 기준으로 기록한다 (T1.9).
 */
import { SOLAR_TERM_SOURCE_IDS } from '../calendar/solar-terms';
import { formatGanji } from '../ganji/sexagenary';
import { JASI_RULE_SOURCE_IDS } from '../pillars/boundaries';
import type { PillarComputation } from '../pillars/four-pillars';
import type { LocalTimeResolution } from '../time/timezone';
import type { CalendarDate, LocalDateTime } from '../types/calendar';
import type { BirthInput, BirthTimeInput } from '../types/input';
import type { ResolvedCalculationOptions } from '../types/options';
import type { TraceStep } from '../types/result';

const SECONDS_PER_MINUTE = 60;
const MINUTE_MS = 60_000;
const PAD_TWO = 2;
const PAD_FOUR = 4;

/** 진태양시 보정의 근거 자료 ID (FR-CAL-03) */
const TRUE_SOLAR_TIME_SOURCE_IDS = ['CM-P01', 'CM-P02', 'CM-P03'] as const;

/** 음력 변환의 근거 자료 ID (KASI 음양력, T1.5) */
const LUNAR_SOURCE_IDS = ['DV-D01'] as const;

/** trace를 만드는 데 필요한 계산 중간값 */
export interface TraceContext {
  readonly input: BirthInput;
  readonly options: ResolvedCalculationOptions;
  readonly solarDate: CalendarDate;
  /** 계산에 쓴 현지 시계 시각 (시각 모름이면 정오) */
  readonly local: LocalDateTime;
  readonly resolution: LocalTimeResolution;
  readonly computation: PillarComputation;
  readonly hourKnown: boolean;
}

/** 0을 채운 정수 */
function pad(value: number, length: number = PAD_TWO): string {
  return String(value).padStart(length, '0');
}

/** YYYY-MM-DD */
function isoDate(date: CalendarDate): string {
  return `${pad(date.year, PAD_FOUR)}-${pad(date.month)}-${pad(date.day)}`;
}

/** 초 단위 오프셋 → '+09:00' 또는 '+08:27:52' */
function formatOffset(offsetSeconds: number): string {
  const sign = offsetSeconds < 0 ? '-' : '+';
  const total = Math.abs(offsetSeconds);
  const hours = Math.floor(total / SECONDS_PER_MINUTE / SECONDS_PER_MINUTE);
  const minutes = Math.floor(total / SECONDS_PER_MINUTE) % SECONDS_PER_MINUTE;
  const seconds = total % SECONDS_PER_MINUTE;
  const base = `${sign}${pad(hours)}:${pad(minutes)}`;
  return seconds === 0 ? base : `${base}:${pad(seconds)}`;
}

/** 현지 시각을 분만큼 옮긴다 */
function shiftLocal(local: LocalDateTime, minutes: number): LocalDateTime {
  const date = new Date(
    Date.UTC(local.year, local.month - 1, local.day, local.hour, local.minute) +
      minutes * MINUTE_MS,
  );
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    hour: date.getUTCHours(),
    minute: date.getUTCMinutes(),
  };
}

/** 입력한 시각: '14:30', 모르면 'unknown', 때만 알면 'unknown(dawn)' */
function timeText(time: BirthTimeInput): string {
  if (time.known) return `${pad(time.hour)}:${pad(time.minute)}`;
  return time.period === undefined ? 'unknown' : `unknown(${time.period})`;
}

/** 입력 단계: 달력·날짜·윤달·시각(대략이면 approximate=true, T2.5)·경도 */
function inputStep({ input }: TraceContext): TraceStep {
  const leap = input.date.calendar === 'lunar' ? ` leap=${String(input.date.isLeapMonth)}` : '';
  const time = timeText(input.time);
  const approximate =
    input.time.known && input.time.approximate === true ? ' approximate=true' : '';
  return {
    step: 'input',
    detail: `calendar=${input.date.calendar} date=${isoDate(input.date)}${leap} time=${time}${approximate} longitude=${String(input.place.longitude)}`,
    sources: [],
  };
}

/** 음력 → 양력 단계 (음력 입력일 때만) */
function lunarStep({ input, local, solarDate }: TraceContext): TraceStep[] {
  if (input.date.calendar !== 'lunar') return [];
  return [
    {
      step: 'lunar-to-solar',
      local,
      detail: `date=${isoDate(solarDate)}`,
      sources: LUNAR_SOURCE_IDS,
    },
  ];
}

/** 당시 표준시·서머타임·UTC 단계 */
function timezoneSteps({ input, local, resolution }: TraceContext): TraceStep[] {
  const dstMinutes = resolution.dstSeconds / SECONDS_PER_MINUTE;
  const standardSeconds = resolution.offsetSeconds - resolution.dstSeconds;
  const zone = input.place.region === 'KR' ? '' : ` zone=${input.place.timeZone.id}`;
  const reasons = [...new Set(resolution.alternatives.map((item) => item.reason))];
  const alternatives = reasons.length === 0 ? 'none' : reasons.join(',');
  return [
    {
      step: 'standard-time',
      local,
      offsetMinutes: standardSeconds / SECONDS_PER_MINUTE,
      detail: `offset=${formatOffset(standardSeconds)} alternatives=${alternatives}${zone}`,
      sources: resolution.sources,
    },
    {
      step: 'daylight-saving',
      local: shiftLocal(local, -dstMinutes),
      offsetMinutes: dstMinutes,
      detail: `dst=${String(resolution.isDst)}`,
      sources: resolution.sources,
    },
    {
      step: 'utc',
      instant: resolution.instant,
      offsetMinutes: resolution.offsetSeconds / SECONDS_PER_MINUTE,
      sources: [],
    },
  ];
}

/** 진태양시 단계: 사주 시계와 당시 표준시 대비 보정 */
function trueSolarTimeStep({ input, options, computation }: TraceContext): TraceStep {
  const { clock } = computation;
  const isLongitude = options.trueSolarTime === 'longitude';
  return {
    step: 'true-solar-time',
    local: clock.local,
    offsetMinutes: clock.correctionMilliseconds / MINUTE_MS,
    detail: `mode=${options.trueSolarTime} longitude=${String(input.place.longitude)}`,
    sources: isLongitude ? TRUE_SOLAR_TIME_SOURCE_IDS : [],
  };
}

/** 절기·자시·4주 단계 */
function pillarSteps({ options, computation, hourKnown }: TraceContext): TraceStep[] {
  const { jeol, pillars } = computation;
  const hour = hourKnown ? formatGanji(pillars.hour) : 'unknown';
  return [
    {
      step: 'solar-term',
      instant: jeol.instant,
      detail: `term=${jeol.term.id} year=${String(jeol.year)} source=${jeol.source} saju-year=${String(computation.sajuYear)}`,
      sources: SOLAR_TERM_SOURCE_IDS[jeol.source],
    },
    {
      step: 'jasi',
      local: computation.clock.local,
      detail: `rule=${options.jasiRule} late=${String(computation.isLateJasi)} day=${isoDate(computation.dayDate)}`,
      sources: JASI_RULE_SOURCE_IDS,
    },
    {
      step: 'pillars',
      detail: `year=${formatGanji(pillars.year)} month=${formatGanji(pillars.month)} day=${formatGanji(pillars.day)} hour=${hour}`,
      sources: [],
    },
  ];
}

/** 계산 과정 전체 (PRD 4.2 순서) */
export function buildTrace(context: TraceContext): TraceStep[] {
  return [
    inputStep(context),
    ...lunarStep(context),
    ...timezoneSteps(context),
    trueSolarTimeStep(context),
    ...pillarSteps(context),
  ];
}
