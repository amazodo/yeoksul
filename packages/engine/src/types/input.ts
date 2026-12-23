import type { CalendarDate, ClockTime, LunarDate } from './calendar';

/** 달력 종류: 양력 / 음력 (FR-IN-01) */
export const CALENDAR_KINDS = ['solar', 'lunar'] as const;

/** 성별: 대운의 순행·역행을 정하는 데 쓴다 (FR-IN-03) */
export const SEXES = ['male', 'female'] as const;

/** 출생지 지역. v1은 국내만 지원한다 (FR-IN-04). 해외(FR-IN-05)는 이후에 넓힌다 */
export const BIRTH_REGIONS = ['KR'] as const;

export type CalendarKind = (typeof CALENDAR_KINDS)[number];
export type Sex = (typeof SEXES)[number];
export type BirthRegion = (typeof BIRTH_REGIONS)[number];

/** 생년월일 입력: 양력 날짜, 또는 윤달 여부를 포함한 음력 날짜 (FR-IN-01) */
export type BirthDateInput =
  ({ readonly calendar: 'solar' } & CalendarDate) | ({ readonly calendar: 'lunar' } & LunarDate);

/**
 * 출생 시각 입력: 현지 시계의 시·분, 또는 '모름' (FR-IN-02, FR-CAL-12).
 * approximate: 시각이 대략(±10분)이면 true — 경계 판정 폭을 10분으로 넓힌다 (T2.5)
 */
export type BirthTimeInput =
  | ({ readonly known: true; readonly approximate?: boolean } & ClockTime)
  | { readonly known: false };

/** 출생지: 표준시·서머타임 판단 지역과 진태양시 보정에 쓸 경도 (FR-IN-04) */
export interface BirthPlace {
  readonly region: BirthRegion;
  /** 표시 이름 (예: 서울특별시 종로구) */
  readonly name: string;
  /** 동경(도, 소수). 지방평균태양시 = UTC + 경도 × 4분 (D9) */
  readonly longitude: number;
}

/**
 * 사주 계산 입력. 생년월일·시각은 출생지의 **현지 시계** 기준이다.
 * 개인정보이므로 브라우저 밖으로 보내지 않는다 (NFR-PRIV-01·02).
 */
export interface BirthInput {
  readonly date: BirthDateInput;
  readonly time: BirthTimeInput;
  readonly sex: Sex;
  readonly place: BirthPlace;
}
