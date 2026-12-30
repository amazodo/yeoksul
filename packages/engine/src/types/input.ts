import type { DayPeriod } from '../time/day-period';
import type { CalendarDate, ClockTime, LunarDate } from './calendar';
import type { TimeZoneTable } from './time-zone';

/** 달력 종류: 양력 / 음력 (FR-IN-01) */
export const CALENDAR_KINDS = ['solar', 'lunar'] as const;

/** 성별: 대운의 순행·역행을 정하는 데 쓴다 (FR-IN-03) */
export const SEXES = ['male', 'female'] as const;

/** 출생지 지역: 국내 시·군·구(FR-IN-04) 또는 해외 나라 → 시간대(FR-IN-05, T6.4) */
export const BIRTH_REGIONS = ['KR', 'overseas'] as const;

export type CalendarKind = (typeof CALENDAR_KINDS)[number];
export type Sex = (typeof SEXES)[number];
export type BirthRegion = (typeof BIRTH_REGIONS)[number];

/** 생년월일 입력: 양력 날짜, 또는 윤달 여부를 포함한 음력 날짜 (FR-IN-01) */
export type BirthDateInput =
  ({ readonly calendar: 'solar' } & CalendarDate) | ({ readonly calendar: 'lunar' } & LunarDate);

/**
 * 출생 시각 입력: 현지 시계의 시·분, 또는 '모름' (FR-IN-02, FR-CAL-12).
 * approximate: 시각이 대략(±10분)이면 true — 경계 판정 폭을 10분으로 넓힌다 (T2.5)
 * period: 시각은 모르지만 새벽·아침처럼 때는 알 때 (FR-IN-09, T18.9)
 */
export type BirthTimeInput =
  | ({ readonly known: true; readonly approximate?: boolean } & ClockTime)
  | { readonly known: false; readonly period?: DayPeriod };

/** 국내 출생지: 표준시·서머타임은 Asia/Seoul 표 (FR-IN-04) */
export interface DomesticBirthPlace {
  readonly region: 'KR';
  /** 표시 이름 (예: 서울특별시 종로구) */
  readonly name: string;
  /** 동경(도, 소수). 지방평균태양시 = UTC + 경도 × 4분 (D9) */
  readonly longitude: number;
  /**
   * 시·도나 시까지만 골랐을 때, 경도(그 지역의 가운데)에서 동서 끝까지의 거리(도, T18.10).
   * 그만큼 시진·자시 경계 판정 폭을 넓힌다. 시·군·구를 골랐으면 없다
   */
  readonly longitudeReach?: number;
}

/** 해외 출생지: 고른 시간대의 전이 표(또는 직접 정한 표준시)와 경도 (FR-IN-05, T6.4) */
export interface OverseasBirthPlace {
  readonly region: 'overseas';
  /** 표시 이름 (예: 미국 · New York) */
  readonly name: string;
  /** ISO 3166 나라 코드 */
  readonly country: string;
  /** 고른 IANA 시간대 (표준시를 직접 정해도 남는다, 예: America/New_York) */
  readonly zoneId: string;
  /** 경도(도, 동경 +, 서경 −). 기본은 시간대 대표 도시 */
  readonly longitude: number;
  readonly timeZone: TimeZoneTable;
}

/** 출생지: 표준시·서머타임 판단 지역과 진태양시 보정에 쓸 경도 */
export type BirthPlace = DomesticBirthPlace | OverseasBirthPlace;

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
