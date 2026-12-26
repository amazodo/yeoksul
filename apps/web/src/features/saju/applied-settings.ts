import type { ResolvedCalculationOptions } from '@yeoksul/engine';
import { DEFAULT_SCHOOL_PROFILE_ID, getSchoolProfile } from '@yeoksul/knowledge';

import { JASI_RULE_LABELS, TRUE_SOLAR_TIME_LABELS } from './labels';

/** 결과 화면 머리에 보일 적용 설정 (PRD 6.1·6.2, T2.6) */
export interface AppliedSettings {
  /** 적용 중인 학파 프로파일 이름 */
  readonly profileTitle: string;
  /** 자시·진태양시 한 줄 (예: '자시 정자시 · 진태양시 경도 보정'). 배우자 별을 껐으면 뒤에 덧붙인다 */
  readonly timeRules: string;
  /** 기본 프로파일이 아니거나 자시·진태양시를 덮어썼거나 배우자 별을 껐으면 true */
  readonly differsFromDefault: boolean;
}

/** 배우자 별을 껐을 때 적용 설정 줄에 덧붙이는 말 (T8.4) */
export const SPOUSE_STAR_OFF_LABEL = '관계 풀이 배우자 별 끔';

/** 계산에 쓴 옵션과 관계 풀이의 배우자 별 켬·끔(T8.4)을 화면 표시용으로 바꾼다 */
export function appliedSettings(
  options: ResolvedCalculationOptions,
  spouseStar = true,
): AppliedSettings {
  const timeRules = `자시 ${JASI_RULE_LABELS[options.jasiRule]} · 진태양시 ${TRUE_SOLAR_TIME_LABELS[options.trueSolarTime]}`;
  return {
    profileTitle: getSchoolProfile(options.profileId).title,
    timeRules: spouseStar ? timeRules : `${timeRules} · ${SPOUSE_STAR_OFF_LABEL}`,
    differsFromDefault:
      options.profileId !== DEFAULT_SCHOOL_PROFILE_ID ||
      options.overridden.length > 0 ||
      !spouseStar,
  };
}
