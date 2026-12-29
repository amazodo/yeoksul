import { DAY_PERIODS, type TraceStep, type TraceStepKind } from '@yeoksul/engine';
import type { JasiRule, TrueSolarTimeMode } from '@yeoksul/knowledge';

import { DAY_PERIOD_LABELS } from '@/features/birth-form/day-periods';

import { JASI_RULE_LABELS, TRUE_SOLAR_TIME_LABELS, solarTermLabel } from './labels';
import {
  formatClock,
  formatDuration,
  formatLocal,
  formatSignedMinutes,
  localClockOf,
} from './time-format';

/** 계산 과정 한 줄 (전문가 모드, FR-CAL-13) */
export interface TraceRow {
  readonly step: TraceStepKind;
  readonly title: string;
  readonly value: string;
  readonly sources: readonly string[];
}

/** 단계 이름 (PRD 4.2 보정 순서) */
const TRACE_TITLES: Readonly<Record<TraceStepKind, string>> = {
  input: '입력',
  'lunar-to-solar': '음력 → 양력',
  'standard-time': '당시 표준시',
  'daylight-saving': '서머타임',
  utc: '세계시(UTC)',
  'true-solar-time': '진태양시',
  'solar-term': '적용 절기',
  jasi: '자시 규칙',
  pillars: '4주',
};

/** 다른 해석이 있는 이유 */
const ALTERNATIVE_LABELS: Readonly<Record<string, string>> = {
  repeated: '두 번 있는 시각',
  skipped: '시계가 건너뛴 시각',
  'uncertain-dst': '서머타임 자료가 엇갈리는 때',
};

const LONGITUDE_DIGITS = 2;
const ISO_DATE_LENGTH = 10;

/** 'key=value key=value' → 값 찾기 */
function detailOf(step: TraceStep): (key: string) => string {
  const entries = (step.detail ?? '').split(' ').map((pair) => pair.split('='));
  const map = new Map(entries.map(([key = '', value = '']) => [key, value]));
  return (key) => map.get(key) ?? '';
}

/** '1990-05-15' → '1990년 5월 15일' (윤달이면 '윤6월') */
function koreanDate(iso: string, leap = false): string {
  const [year = '', month = '', day = ''] = iso.split('-');
  return `${year}년 ${leap ? '윤' : ''}${String(Number(month))}월 ${String(Number(day))}일`;
}

/** 경도 '동경 126.98°' · '서경 74.01°' */
function longitudeLabel(value: string): string {
  const degrees = Number(value);
  const side = degrees < 0 ? '서경' : '동경';
  return `${side} ${Math.abs(degrees).toFixed(LONGITUDE_DIGITS)}°`;
}

/** 입력한 시각: '14:30', '시각 모름', 때만 알면 '새벽(시각 모름)' (T18.9) */
function timeValue(time: string, approximate: string): string {
  if (!time.startsWith('unknown')) return `${time}${approximate}`;
  const period = DAY_PERIODS.find((item) => time === `unknown(${item})`);
  return period === undefined ? '시각 모름' : `${DAY_PERIOD_LABELS[period]}(시각 모름)`;
}

/** 입력 단계 */
function inputValue(get: (key: string) => string): string {
  const calendar = get('calendar') === 'lunar' ? '음력' : '양력';
  const date = koreanDate(get('date'), get('leap') === 'true');
  const approximate = get('approximate') === 'true' ? ' (대략 ±10분)' : '';
  return `${calendar} ${date} ${timeValue(get('time'), approximate)} · ${longitudeLabel(get('longitude'))}`;
}

/** 당시 표준시 단계 */
function standardTimeValue(step: TraceStep, get: (key: string) => string): string {
  const reasons = get('alternatives')
    .split(',')
    .flatMap((reason) => {
      const label = ALTERNATIVE_LABELS[reason];
      return label === undefined ? [] : [label];
    });
  const note = reasons.length === 0 ? '' : ` · ${reasons.join(', ')}`;
  // 해외 출생이면 시간대 이름 (T6.4)
  const zone = get('zone') === '' ? '' : ` (${get('zone')})`;
  return `UTC${get('offset')}${zone}${note}`;
}

/** 서머타임 단계 */
function daylightSavingValue(step: TraceStep, get: (key: string) => string): string {
  if (get('dst') !== 'true' || step.local === undefined) return '적용 없음';
  return `적용 — ${formatDuration(step.offsetMinutes ?? 0)} 빼서 ${formatClock(step.local)}`;
}

/** UTC 단계 '1990-05-15 05:30 UTC' */
function utcValue(step: TraceStep): string {
  if (step.instant === undefined) return '';
  const date = new Date(step.instant.epochMilliseconds);
  const clock = formatClock({ hour: date.getUTCHours(), minute: date.getUTCMinutes() });
  return `${date.toISOString().slice(0, ISO_DATE_LENGTH)} ${clock} UTC`;
}

/** 진태양시 단계 */
function trueSolarTimeValue(step: TraceStep, get: (key: string) => string): string {
  const mode = get('mode') as TrueSolarTimeMode;
  if (mode === 'off' || step.local === undefined) return TRUE_SOLAR_TIME_LABELS.off;
  const correction = formatSignedMinutes(step.offsetMinutes ?? 0);
  return `${formatClock(step.local)} (${longitudeLabel(get('longitude'))}, ${correction})`;
}

/** 적용 절기 단계 */
function solarTermValue(step: TraceStep, get: (key: string) => string): string {
  const when = step.instant === undefined ? '' : ` ${formatLocal(localClockOf(step.instant))}`;
  const source = get('source') === 'kasi' ? '한국천문연구원 자료' : '천문 계산값';
  return `${solarTermLabel(get('term'))} 절입${when} · ${source} · 사주 연도 ${get('saju-year')}`;
}

/** 자시 규칙 단계 */
function jasiValue(get: (key: string) => string): string {
  const rule = JASI_RULE_LABELS[get('rule') as JasiRule];
  const late = get('late') === 'true' ? ' · 23시대 출생이라 일주는 그날' : '';
  return `${rule} · 일진 날짜 ${koreanDate(get('day'))}${late}`;
}

/** 4주 단계 */
function pillarsValue(get: (key: string) => string): string {
  const hour = get('hour') === 'unknown' ? '모름' : get('hour');
  return `연 ${get('year')} · 월 ${get('month')} · 일 ${get('day')} · 시 ${hour}`;
}

/** 단계 값 문장 */
function stepValue(step: TraceStep): string {
  const get = detailOf(step);
  switch (step.step) {
    case 'input':
      return inputValue(get);
    case 'lunar-to-solar':
      return `양력 ${koreanDate(get('date'))}`;
    case 'standard-time':
      return standardTimeValue(step, get);
    case 'daylight-saving':
      return daylightSavingValue(step, get);
    case 'utc':
      return utcValue(step);
    case 'true-solar-time':
      return trueSolarTimeValue(step, get);
    case 'solar-term':
      return solarTermValue(step, get);
    case 'jasi':
      return jasiValue(get);
    case 'pillars':
      return pillarsValue(get);
  }
}

/** 계산 과정 → 화면 줄 (FR-CAL-13) */
export function traceRows(trace: readonly TraceStep[]): TraceRow[] {
  return trace.map((step) => ({
    step: step.step,
    title: TRACE_TITLES[step.step],
    value: stepValue(step),
    sources: step.sources,
  }));
}
