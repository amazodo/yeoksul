import type { Branch, MonthHalf } from '@yeoksul/knowledge';

import type { DayPeriod } from '../time/day-period';
import type { CalendarDate, LocalDateTime, UtcInstant } from './calendar';
import type { EngineError } from './errors';
import type { BirthInput } from './input';
import type { CalculationOptions, ResolvedCalculationOptions } from './options';
import type { FourPillars, PillarPosition } from './pillars';

/**
 * 경계 종류 (FR-CAL-11, NFR-ACC-06)
 * solar-term: 절입 시각 (연주·월주) / hour-branch: 시진 경계 (시주) /
 * jasi: 자시의 일진 변경 (일주·시주) / jasi-rule: 23시대 출생이라 자시 규칙(정자시·야자시)에 따라 일주가 다름 /
 * standard-time: 표준시 변경 / daylight-saving: 서머타임 시작·끝 (출처마다 날짜가 다른 구간 포함)
 */
export const BOUNDARY_KINDS = [
  'solar-term',
  'hour-branch',
  'jasi',
  'jasi-rule',
  'standard-time',
  'daylight-saving',
] as const;

/**
 * 계산 과정 단계 (FR-CAL-13, PRD 4.2 보정 순서)
 * input: 입력 시각 / lunar-to-solar: 음력 → 양력 / standard-time: 당시 표준시 /
 * daylight-saving: 서머타임 해제 / utc: UTC 순간 / true-solar-time: 지방평균태양시 /
 * solar-term: 적용 절기와 절입 시각 / jasi: 자시 규칙 / pillars: 4주 결정
 */
export const TRACE_STEPS = [
  'input',
  'lunar-to-solar',
  'standard-time',
  'daylight-saving',
  'utc',
  'true-solar-time',
  'solar-term',
  'jasi',
  'pillars',
] as const;

export type BoundaryKind = (typeof BOUNDARY_KINDS)[number];
export type TraceStepKind = (typeof TRACE_STEPS)[number];

/** 경계 근처 출생 안내 한 건. 화면 문구는 웹이 만들고, 엔진은 값만 돌려준다 */
export interface BoundaryNotice {
  readonly kind: BoundaryKind;
  /**
   * 경계 순간. 시각 해석이 둘인 경우(standard-time·daylight-saving)는 다른 해석의 출생 순간,
   * jasi-rule은 사주 시계 23:00의 순간이다.
   */
  readonly at: UtcInstant;
  /** 출생 순간 − 경계 순간 (분). 음수면 경계보다 앞. 시각 모름이면 그날 정오(때를 알면 그 가운데)를 출생 순간으로 본다 */
  readonly minutesFromBoundary: number;
  /** 경계를 넘으면 바뀌는 기둥 */
  readonly affects: readonly PillarPosition[];
  /** 근거 자료 ID (절입 시각 테이블, 서머타임 출처 등) */
  readonly sources: readonly string[];
}

/** 경계 너머에서 나오는 다른 사주 후보 (FR-CAL-11) */
export interface PillarCandidate {
  readonly pillars: FourPillars;
  /** 이 후보를 만든 경계 */
  readonly boundary: BoundaryKind;
}

/** 계산 과정의 한 단계 (전문가 모드의 단계별 표시, FR-CAL-13) */
export interface TraceStep {
  readonly step: TraceStepKind;
  /** 이 단계 결과의 현지 시계 시각 (진태양시 단계는 지방평균태양시) */
  readonly local?: LocalDateTime;
  /** 이 단계 결과의 UTC 순간 */
  readonly instant?: UtcInstant;
  /** 이 단계에서 적용한 오프셋·보정량 (분) */
  readonly offsetMinutes?: number;
  /** 단계에 붙는 값 (예: 절기 이름) — 문장이 아니라 값 */
  readonly detail?: string;
  /** 근거 자료 ID */
  readonly sources: readonly string[];
}

/** 그달 안에서의 출생 시점: 사령(경과 일수)과 조후 보름 나누기에 쓴다 (T3.8·T3.9) */
export interface MonthTiming {
  /** 월 절입 후 경과 일수 */
  readonly elapsedDaysInMonth: number;
  /** 그달 중기 앞/뒤 */
  readonly half: MonthHalf;
}

/** 사주 계산 결과 */
export interface CalculationResult {
  readonly pillars: FourPillars;
  /** 일주의 날짜 (양력). 밤 11시대 출생이면 자시 규칙에 따라 태어난 날의 다음 날일 수 있다 (T14.2) */
  readonly dayDate: CalendarDate;
  /** 출생 시각을 알면 true. 모르면 시주는 null (FR-CAL-12) */
  readonly hourKnown: boolean;
  /** 출생 시각을 대략(±10분)으로 입력했으면 true. 경계 판정 폭을 10분으로 넓혔다 (T2.5) */
  readonly timeApproximate: boolean;
  /**
   * 출생지를 시·도나 시로 넓게 골랐을 때, 그 안 어디냐에 따라 사주 시계가 달라지는 폭(분, 한쪽).
   * 경계 판정 폭을 그만큼 넓혔다. 시·군·구를 골랐거나 진태양시를 쓰지 않으면 0 (T18.10)
   */
  readonly placeReachMinutes: number;
  /** 시각을 모르고 때(새벽 등)만 알면 그 때. 시각을 알거나 때도 모르면 null (T18.9) */
  readonly timePeriod: DayPeriod | null;
  /** 때를 알 때 될 수 있는 시지 (시간 순서). 시각을 알거나 때도 모르면 빈 배열 (T18.9) */
  readonly possibleHours: readonly Branch[];
  /** 경계 근처 출생 안내 (없으면 빈 배열) */
  readonly boundaries: readonly BoundaryNotice[];
  /** 경계 너머의 다른 사주 후보 (없으면 빈 배열) */
  readonly candidates: readonly PillarCandidate[];
  readonly trace: readonly TraceStep[];
  readonly options: ResolvedCalculationOptions;
  /** 출생 순간(시각 모름이면 그날 정오, 때를 알면 그 가운데)의 그달 안 시점 */
  readonly monthTiming: MonthTiming;
}

/** 계산 결과, 또는 입력 때문에 계산할 수 없을 때의 오류 */
export type CalculationOutcome =
  | { readonly ok: true; readonly result: CalculationResult }
  | { readonly ok: false; readonly error: EngineError };

/**
 * 사주 계산 함수의 모양 (T1.10 `calculateSaju`).
 * 같은 입력과 옵션이면 항상 같은 결과를 돌려준다 (NFR-ACC-05). 현재 시각·브라우저 시간대에 의존하지 않는다.
 */
export type CalculateSaju = (input: BirthInput, options?: CalculationOptions) => CalculationOutcome;
