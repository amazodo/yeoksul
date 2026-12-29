import type {
  BirthInput,
  BirthPlace,
  BirthRegion,
  CalendarKind,
  DayPeriod,
  Sex,
} from '@yeoksul/engine';

/** 경도 쪽: 동경 / 서경 (해외 출생, T6.4) */
export type LongitudeSide = 'E' | 'W';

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
  /** '모름'일 때 고른 때(새벽·아침 등). 때도 모르면 빈 문자열 (FR-IN-09, T18.9) */
  readonly timePeriod: DayPeriod | '';
  /** 시각이 대략(±10분)이면 true: 경계 판정 폭을 10분으로 넓힌다 (T2.5) */
  readonly timeApproximate: boolean;
  readonly hour: string;
  readonly minute: string;
  /** 아직 고르지 않았으면 빈 문자열 */
  readonly sex: Sex | '';
  /** 출생지 지역: 국내 시·군·구 / 해외 나라 → 시간대 (FR-IN-05, T6.4) */
  readonly placeRegion: BirthRegion;
  /** 국내 출생지 행정구역코드. 검색 목록에서 고르기 전에는 빈 문자열 */
  readonly placeCode: string;
  /** 해외: 나라 코드와 IANA 시간대 이름 (고르기 전에는 빈 문자열) */
  readonly country: string;
  readonly zoneId: string;
  /** 해외: 경도(도, 소수)와 동경·서경. 시간대를 고르면 대표 도시 값이 들어간다 */
  readonly longitude: string;
  readonly longitudeSide: LongitudeSide;
  /** 해외: 직접 정한 당시 표준시(UTC 오프셋, 분). 빈 문자열이면 시간대 기록을 따른다 */
  readonly offsetOverride: string;
}

/** 해외 출생지 칸의 빈 값 */
const EMPTY_OVERSEAS_VALUES = {
  country: '',
  zoneId: '',
  longitude: '',
  longitudeSide: 'E',
  offsetOverride: '',
} as const;

/** 처음 여는 폼의 값 */
export const EMPTY_BIRTH_FORM_VALUES: BirthFormValues = {
  calendar: 'solar',
  isLeapMonth: false,
  year: '',
  month: '',
  day: '',
  timeUnknown: false,
  timePeriod: '',
  timeApproximate: false,
  hour: '',
  minute: '',
  sex: '',
  placeRegion: 'KR',
  placeCode: '',
  ...EMPTY_OVERSEAS_VALUES,
};

/** 분을 두 자리로 보여 줄 때의 자릿수 */
const MINUTE_DIGITS = 2;
const SECONDS_PER_MINUTE = 60;

/** 출생지 칸의 값 */
type PlaceValues = Pick<
  BirthFormValues,
  | 'placeRegion'
  | 'placeCode'
  | 'country'
  | 'zoneId'
  | 'longitude'
  | 'longitudeSide'
  | 'offsetOverride'
>;

/** 출생지를 폼 값으로 되돌린다 (해외는 직접 정한 표준시까지) */
function placeValuesOf(place: BirthPlace, placeCode: string): PlaceValues {
  if (place.region === 'KR') return { placeRegion: 'KR', placeCode, ...EMPTY_OVERSEAS_VALUES };
  const fixed = place.timeZone.id !== place.zoneId;
  return {
    placeRegion: 'overseas',
    placeCode: '',
    country: place.country,
    zoneId: place.zoneId,
    longitude: String(Math.abs(place.longitude)),
    longitudeSide: place.longitude < 0 ? 'W' : 'E',
    offsetOverride: fixed ? String(place.timeZone.initialOffsetSeconds / SECONDS_PER_MINUTE) : '',
  };
}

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
    timePeriod: time.known ? '' : (time.period ?? ''),
    timeApproximate: time.known && time.approximate === true,
    hour: time.known ? String(time.hour) : '',
    minute: time.known ? String(time.minute).padStart(MINUTE_DIGITS, '0') : '',
    sex: input.sex,
    ...placeValuesOf(input.place, placeCode),
  };
}
