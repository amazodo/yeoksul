import type { JasiRule, TrueSolarTimeMode } from '@yeoksul/knowledge';

/** 계산 옵션에서 학파 프로파일 설정을 덮어쓸 수 있는 항목 */
export const OVERRIDABLE_SETTINGS = ['jasiRule', 'trueSolarTime'] as const;

export type OverridableSetting = (typeof OVERRIDABLE_SETTINGS)[number];

/**
 * 사주 계산 옵션. 지정하지 않은 값은 학파 프로파일(기본 `default`)의 설정을 따른다.
 * 전문가 모드에서 설정을 바꾸면 여기에 담겨 엔진으로 들어온다 (PRD 6.1).
 */
export interface CalculationOptions {
  /** 학파 프로파일 ID (생략하면 DEFAULT_SCHOOL_PROFILE_ID) */
  readonly profileId?: string;
  /** 자시 규칙: 정자시 / 야자시·조자시 구분 (FR-CAL-04) */
  readonly jasiRule?: JasiRule;
  /** 진태양시: 경도 보정 / 미적용 (FR-CAL-03) */
  readonly trueSolarTime?: TrueSolarTimeMode;
}

/**
 * 실제 계산에 쓴 옵션 (프로파일 설정 + 덮어쓴 값).
 * 결과에 함께 돌려줘 화면이 적용 중인 프로파일과 '기본 설정과 다름'을 표시할 수 있게 한다 (PRD 6.1·6.2).
 */
export interface ResolvedCalculationOptions {
  readonly profileId: string;
  readonly jasiRule: JasiRule;
  readonly trueSolarTime: TrueSolarTimeMode;
  /** 프로파일 설정과 다르게 덮어쓴 항목 */
  readonly overridden: readonly OverridableSetting[];
}
