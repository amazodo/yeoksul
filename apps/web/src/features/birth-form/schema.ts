import {
  BIRTH_REGIONS,
  CALENDAR_KINDS,
  DAY_PERIODS,
  SEXES,
  birthPlaceOf,
  findPlaceByCode,
  supportedSolarDate,
  type BirthDateInput,
  type BirthInput,
  type BirthPlace,
  type BirthTimeInput,
  type EngineError,
} from '@yeoksul/engine';
import { z } from 'zod';

import { birthDateErrorMessage } from './date-messages';
import type { BirthFormValues } from './form-values';
import { overseasIssues, overseasPlaceOf } from './overseas-place';

// 전체 CSP는 eval을 막는다 (T8.6). zod가 eval 가능 여부를 new Function으로 시험하다 위반 보고를 남기지 않게 한다
z.config({ jitless: true });

/** 연도: 네 자리 숫자 */
const YEAR_PATTERN = /^\d{4}$/;
/** 월·일·시·분: 한두 자리 숫자 */
const SHORT_NUMBER_PATTERN = /^\d{1,2}$/;
const MONTHS_PER_YEAR = 12;
const MAX_DAY_OF_MONTH = 31;
const MAX_HOUR = 23;
const MAX_MINUTE = 59;

/** 검증 메시지 (FR-IN-06: 무엇이 왜 잘못되었고 어떻게 고치는지) */
export const BIRTH_FORM_MESSAGES = {
  yearRequired: '태어난 해를 입력하세요.',
  yearInvalid: '연도는 네 자리 숫자로 입력하세요. (예: 1990)',
  monthRequired: '태어난 달을 입력하세요.',
  monthInvalid: '월은 1~12 사이 숫자로 입력하세요.',
  dayRequired: '태어난 날을 입력하세요.',
  dayInvalid: '일은 1~31 사이 숫자로 입력하세요.',
  hourRequired: "태어난 시를 입력하세요. 모르면 '모름'을 고르세요.",
  hourInvalid: '시는 0~23 사이 숫자로 입력하세요. (오후 3시 → 15)',
  minuteInvalid: '분은 0~59 사이 숫자로 입력하세요.',
  sexRequired: '성별을 고르세요. 대운 방향을 정하는 데 씁니다.',
  placeRequired: '출생지를 목록에서 고르세요. 시·도만 골라도 됩니다.',
} as const;

/** 폼 칸 하나의 오류 */
interface FieldIssue {
  readonly path: keyof BirthFormValues;
  readonly message: string;
}

/** 숫자 칸 하나의 규칙 */
interface NumberRule {
  readonly path: keyof BirthFormValues;
  readonly pattern: RegExp;
  readonly min: number;
  readonly max: number;
  /** 비어 있을 때의 메시지. 없으면 빈칸을 0으로 본다 */
  readonly required?: string;
  readonly invalid: string;
}

/** 숫자 칸 읽기: 값 또는 오류 */
type NumberRead = { readonly value: number } | { readonly issue: FieldIssue };

/** 숫자 칸을 규칙대로 읽는다 */
function readNumber(text: string, rule: NumberRule): NumberRead {
  const trimmed = text.trim();
  if (trimmed === '') {
    return rule.required === undefined
      ? { value: 0 }
      : { issue: { path: rule.path, message: rule.required } };
  }
  const value = Number(trimmed);
  const valid = rule.pattern.test(trimmed) && value >= rule.min && value <= rule.max;
  return valid ? { value } : { issue: { path: rule.path, message: rule.invalid } };
}

const M = BIRTH_FORM_MESSAGES;
const DATE_RULES = {
  year: {
    path: 'year',
    pattern: YEAR_PATTERN,
    min: 0,
    max: Number.MAX_SAFE_INTEGER,
    required: M.yearRequired,
    invalid: M.yearInvalid,
  },
  month: {
    path: 'month',
    pattern: SHORT_NUMBER_PATTERN,
    min: 1,
    max: MONTHS_PER_YEAR,
    required: M.monthRequired,
    invalid: M.monthInvalid,
  },
  day: {
    path: 'day',
    pattern: SHORT_NUMBER_PATTERN,
    min: 1,
    max: MAX_DAY_OF_MONTH,
    required: M.dayRequired,
    invalid: M.dayInvalid,
  },
} as const satisfies Record<string, NumberRule>;
const TIME_RULES = {
  hour: {
    path: 'hour',
    pattern: SHORT_NUMBER_PATTERN,
    min: 0,
    max: MAX_HOUR,
    required: M.hourRequired,
    invalid: M.hourInvalid,
  },
  minute: {
    path: 'minute',
    pattern: SHORT_NUMBER_PATTERN,
    min: 0,
    max: MAX_MINUTE,
    invalid: M.minuteInvalid,
  },
} as const satisfies Record<string, NumberRule>;

/** 엔진의 날짜 오류를 어느 칸에 붙일지 */
function dateIssuePath(error: EngineError): keyof BirthFormValues {
  if (error.code !== 'INVALID_DATE') return 'year';
  if (error.reason === 'leap-month-not-found') return 'isLeapMonth';
  return error.reason === 'month-out-of-range' ? 'month' : 'day';
}

/** 읽은 값들에서 오류만 모은다 */
function issuesOf(reads: readonly NumberRead[]): FieldIssue[] {
  return reads.flatMap((read) => ('issue' in read ? [read.issue] : []));
}

/** 생년월일 확인: 칸별 형식 → 엔진으로 존재하는 날짜·지원 범위 (FR-IN-01·06) */
function dateIssues(values: BirthFormValues): FieldIssue[] {
  const year = readNumber(values.year, DATE_RULES.year);
  const month = readNumber(values.month, DATE_RULES.month);
  const day = readNumber(values.day, DATE_RULES.day);
  if (!('value' in year) || !('value' in month) || !('value' in day)) {
    return issuesOf([year, month, day]);
  }
  const date = birthDateOf(values, year.value, month.value, day.value);
  const solar = supportedSolarDate(date);
  if (solar.ok) return [];
  return [{ path: dateIssuePath(solar.error), message: birthDateErrorMessage(solar.error) }];
}

/** 출생 시각 확인 ('모름'이면 보지 않는다, FR-IN-02) */
function timeIssues(values: BirthFormValues): FieldIssue[] {
  if (values.timeUnknown) return [];
  return issuesOf([
    readNumber(values.hour, TIME_RULES.hour),
    readNumber(values.minute, TIME_RULES.minute),
  ]);
}

/** 출생지 확인: 국내는 목록에서 고른 시·도나 시·군·구, 해외는 나라·시간대·경도 (FR-IN-04·05) */
function placeIssues(values: BirthFormValues): FieldIssue[] {
  if (values.placeRegion === 'overseas') return overseasIssues(values);
  if (findPlaceByCode(values.placeCode) !== undefined) return [];
  return [{ path: 'placeCode', message: M.placeRequired }];
}

/** 성별·출생지 확인 (FR-IN-03·04·05) */
function choiceIssues(values: BirthFormValues): FieldIssue[] {
  const sex: FieldIssue[] = values.sex === '' ? [{ path: 'sex', message: M.sexRequired }] : [];
  return [...sex, ...placeIssues(values)];
}

/** 폼 값 전체의 오류 (칸 순서대로) */
export function birthFormIssues(values: BirthFormValues): FieldIssue[] {
  return [...dateIssues(values), ...timeIssues(values), ...choiceIssues(values)];
}

/** 확인된 숫자로 생년월일 입력을 만든다 */
function birthDateOf(
  values: BirthFormValues,
  year: number,
  month: number,
  day: number,
): BirthDateInput {
  return values.calendar === 'lunar'
    ? { calendar: 'lunar', year, month, day, isLeapMonth: values.isLeapMonth }
    : { calendar: 'solar', year, month, day };
}

/** 검증을 통과한 폼 값 → 사주 계산 입력과 출생지 코드 */
export interface BirthFormResult {
  readonly input: BirthInput;
  readonly placeCode: string;
}

/** 검증을 통과한 출생지 칸 → 출생지와 국내 행정구역코드 (해외는 빈 문자열) */
function placeOf(values: BirthFormValues): { place: BirthPlace; placeCode: string } {
  if (values.placeRegion === 'overseas') return { place: overseasPlaceOf(values), placeCode: '' };
  const entry = findPlaceByCode(values.placeCode);
  if (entry === undefined) throw new Error('검증하지 않은 폼 값입니다');
  return { place: birthPlaceOf(entry), placeCode: entry.code };
}

/** '모름'의 시각 입력. 새벽·아침 같은 때를 골랐으면 붙인다 (FR-IN-09) */
function unknownTimeOf({ timePeriod }: BirthFormValues): BirthTimeInput {
  return timePeriod === '' ? { known: false } : { known: false, period: timePeriod };
}

/** 검증을 통과한 폼 값을 사주 계산 입력으로 바꾼다 */
export function birthFormResultOf(values: BirthFormValues): BirthFormResult {
  const { place, placeCode } = placeOf(values);
  if (values.sex === '') throw new Error('검증하지 않은 폼 값입니다');
  const number = (text: string): number => Number(text.trim() === '' ? '0' : text.trim());
  const date = birthDateOf(values, number(values.year), number(values.month), number(values.day));
  // '모름'이면 '대략'은 무시한다. 대략일 때만 approximate를 붙인다 (T2.5)
  const approximate = values.timeApproximate ? ({ approximate: true } as const) : {};
  const time = values.timeUnknown
    ? unknownTimeOf(values)
    : ({
        known: true,
        hour: number(values.hour),
        minute: number(values.minute),
        ...approximate,
      } as const);
  return { input: { date, time, sex: values.sex, place }, placeCode };
}

/** 입력 폼 스키마: 칸 모양만 보고, 규칙은 한 번에 모아 알린다 (빈칸과 없는 날짜를 함께 보여 주려고) */
export const birthFormSchema = z
  .object({
    calendar: z.enum(CALENDAR_KINDS),
    isLeapMonth: z.boolean(),
    year: z.string(),
    month: z.string(),
    day: z.string(),
    timeUnknown: z.boolean(),
    timePeriod: z.union([z.enum(DAY_PERIODS), z.literal('')]),
    timeApproximate: z.boolean(),
    hour: z.string(),
    minute: z.string(),
    sex: z.union([z.enum(SEXES), z.literal('')]),
    placeRegion: z.enum(BIRTH_REGIONS),
    placeCode: z.string(),
    country: z.string(),
    zoneId: z.string(),
    longitude: z.string(),
    longitudeSide: z.enum(['E', 'W']),
    offsetOverride: z.string(),
  })
  .superRefine((values, context) => {
    for (const issue of birthFormIssues(values)) {
      context.addIssue({ code: 'custom', path: [issue.path], message: issue.message });
    }
  })
  .transform(birthFormResultOf);
