/**
 * 계산 옵션 풀기 (PRD 6.1·6.2, T1.10): 학파 프로파일의 설정에 사용자가 덮어쓴 값을 얹는다.
 */
import { DEFAULT_SCHOOL_PROFILE_ID, getSchoolProfile } from '@yeoksul/knowledge';

import {
  OVERRIDABLE_SETTINGS,
  type CalculationOptions,
  type OverridableSetting,
  type ResolvedCalculationOptions,
} from '../types/options';

/**
 * 프로파일 설정 + 덮어쓴 값. 프로파일 값과 같은 값을 넘기면 덮어쓴 것으로 치지 않는다.
 * 없는 프로파일 ID는 프로그래밍 오류라 예외를 던진다 (화면은 목록에서만 고른다).
 */
export function resolveCalculationOptions(
  options: CalculationOptions = {},
): ResolvedCalculationOptions {
  const profileId = options.profileId ?? DEFAULT_SCHOOL_PROFILE_ID;
  const { settings } = getSchoolProfile(profileId);
  const jasiRule = options.jasiRule ?? settings.jasiRule;
  const trueSolarTime = options.trueSolarTime ?? settings.trueSolarTime;
  const resolved = { jasiRule, trueSolarTime };
  const overridden: OverridableSetting[] = OVERRIDABLE_SETTINGS.filter(
    (setting) => resolved[setting] !== settings[setting],
  );
  return { profileId, jasiRule, trueSolarTime, overridden };
}
