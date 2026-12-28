/**
 * 자미두수에 쓰는 생년월일시 (T14.2, FR-ZW-01~02). 날짜와 시각은 사주 계산과 같은 사주 시계를 쓰고,
 * 해와 달은 음력으로 센다. 원문은 해의 시작을 적지 않아, 음력 설로 나누는 것은 우리가 정한 것이다.
 */
import type { Branch, Stem } from '@yeoksul/knowledge';

import { solarToLunar } from '../calendar/lunar';
import { yearPillarOf } from '../pillars/four-pillars';
import type { LunarDate } from '../types/calendar';
import type { CalculationResult } from '../types/result';

/** 명반을 세우는 생년월일시 */
export interface ZiweiBirth {
  readonly yearStem: Stem;
  readonly yearBranch: Branch;
  readonly lunar: LunarDate;
  readonly hourBranch: Branch;
}

/** 사주 계산 결과에서 자미두수의 생년월일시를 얻는다. 태어난 시각을 모르면 null */
export function ziweiBirthOf(result: CalculationResult): ZiweiBirth | null {
  const { hour } = result.pillars;
  if (hour === null) return null;
  const lunar = solarToLunar(result.dayDate);
  if (!lunar.ok) return null;
  const year = yearPillarOf(lunar.value.year);
  return {
    yearStem: year.stem,
    yearBranch: year.branch,
    lunar: lunar.value,
    hourBranch: hour.branch,
  };
}
