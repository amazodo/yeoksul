import type { BirthInput, CalendarKind, Sex } from '@yeoksul/engine';

/**
 * 입력 폼의 값. 숫자 칸은 입력 중 빈칸·한 자리를 그대로 두려고 문자열로 받고,
 * 검증을 통과하면 사주 계산 입력(BirthInput)으로 바꾼다.
 */
export interface BirthFormValues {
  readonly calendar: CalendarKind;
  readonly isLeapMonth: boolean;
  readonly year: string;
  readonly month: string;
  readonly day: string;
  readonly timeUnknown: boolean;
  /** 시각이 대략(±10분)이면 true: 경계 판정 폭을 10분으로 넓힌다 (T2.5) */
  readonly timeApproximate: boolean;
  readonly hour: string;
  readonly minute: string;
  /** 아직 고르지 않았으면 빈 문자열 */
  readonly sex: Sex | '';
  /** 출생지 행정구역코드. 검색 목록에서 고르기 전에는 빈 문자열 */
  readonly placeCode: string;
}

/** 처음 여는 폼의 값 */
export const EMPTY_BIRTH_FORM_VALUES: BirthFormValues = {
  calendar: 'solar',
  isLeapMonth: false,
  year: '',
  month: '',
  day: '',
  timeUnknown: false,
  timeApproximate: false,
  hour: '',
  minute: '',
  sex: '',
  placeCode: '',
};

/** 분을 두 자리로 보여 줄 때의 자릿수 */
const MINUTE_DIGITS = 2;

/** 이미 입력한 사주 정보를 폼 값으로 되돌린다 (결과 화면에서 '고치기'로 돌아올 때) */
export function formValuesOf(input: BirthInput, placeCode: string): BirthFormValues {
  const { date, time } = input;
  return {
    calendar: date.calendar,
    isLeapMonth: date.calendar === 'lunar' && date.isLeapMonth,
    year: String(date.year),
    month: String(date.month),
    day: String(date.day),
    timeUnknown: !time.known,
    timeApproximate: time.known && time.approximate === true,
    hour: time.known ? String(time.hour) : '',
    minute: time.known ? String(time.minute).padStart(MINUTE_DIGITS, '0') : '',
    sex: input.sex,
    placeCode,
  };
}
