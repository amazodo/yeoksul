import type { ResolvedCalculationOptions } from '@yeoksul/engine';
import { DEFAULT_SCHOOL_PROFILE_ID, getSchoolProfile } from '@yeoksul/knowledge';

import { JASI_RULE_LABELS, TRUE_SOLAR_TIME_LABELS } from './labels';

/** 결과 화면 머리에 보일 적용 설정 (PRD 6.1·6.2, T2.6) */
export interface AppliedSettings {
  /** 적용 중인 학파 프로파일 이름 */
  readonly profileTitle: string;
  /** 자시·진태양시 한 줄 (예: '자시 정자시 · 진태양시 경도 보정') */
  readonly timeRules: string;
  /** 기본 프로파일이 아니거나 자시·진태양시를 덮어썼으면 true */
  readonly differsFromDefault: boolean;
}

/** 계산에 쓴 옵션을 화면 표시용으로 바꾼다 */
export function appliedSettings(options: ResolvedCalculationOptions): AppliedSettings {
  return {
    profileTitle: getSchoolProfile(options.profileId).title,
    timeRules: `자시 ${JASI_RULE_LABELS[options.jasiRule]} · 진태양시 ${TRUE_SOLAR_TIME_LABELS[options.trueSolarTime]}`,
    differsFromDefault:
      options.profileId !== DEFAULT_SCHOOL_PROFILE_ID || options.overridden.length > 0,
  };
}
