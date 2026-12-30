/**
 * 시와 방향의 이름. 날 고르기(T13.6)와 방향 고르기(T19.1)가 함께 쓴다.
 */
import { BRANCHES, type Branch, type HouseDirection } from '@yeoksul/knowledge';

import { spokenClock } from '@/features/saju/time-format';

const HOURS_PER_BRANCH = 2;
const HOURS_PER_DAY = 24;
const NOON_HOUR = 12;
/** 子시는 밤 11시 30분에 든다. 서울의 해는 표준시보다 30분쯤 늦다 */
const FIRST_HOUR = 23;
const LATE_MINUTES = 30;

/** 여덟 방향의 이름 */
export const DIRECTION_NAMES: Readonly<Record<HouseDirection, string>> = {
  north: '북쪽',
  northeast: '북동쪽',
  east: '동쪽',
  southeast: '남동쪽',
  south: '남쪽',
  southwest: '남서쪽',
  west: '서쪽',
  northwest: '북서쪽',
};
/** 시가 시작되는 시계의 시 */
function startHourOf(branch: Branch): number {
  return (FIRST_HOUR + BRANCHES.indexOf(branch) * HOURS_PER_BRANCH) % HOURS_PER_DAY;
}

/** 시가 시작되는 시각: '오전 9시 30분' */
export function hourStartLabel(branch: Branch): string {
  return spokenClock({ hour: startHourOf(branch), minute: LATE_MINUTES });
}

/** 시의 시계 시각: '오전 9시 30분~11시 30분', '오전 11시 30분~오후 1시 30분' */
export function hourRangeLabel(branch: Branch): string {
  const start = startHourOf(branch);
  const end = (start + HOURS_PER_BRANCH) % HOURS_PER_DAY;
  const [from, to] = [start, end].map((hour) => spokenClock({ hour, minute: LATE_MINUTES }));
  const sameHalf = start < NOON_HOUR === end < NOON_HOUR && start < end;
  return `${from ?? ''}~${sameHalf ? (to ?? '').replace(/^오[전후] /u, '') : (to ?? '')}`;
}
