/**
 * 배우자 별 (T8.4, RV-030·044·045): 관계 풀이에서 남명은 재성, 여명은 관성을 배우자 별로 읽는다.
 * 『滴天髓阐微』 「夫妻」은 재성으로 배우자를 보고(以财为妻), 「女命章」은 관성이 明順하면 좋게 보되
 * 관성이 너무 왕하거나 약하면 다른 글자로 배우자를 본다. 그래서 여명은 관성이 明順일 때만 읽는다 (자문 전).
 * 원국에 별이 보이지 않으면 '없다'로 읽지 않고 별을 읽지 않는다. 옛 규칙은 이성 배우자를 전제로 한다.
 */
import type { SpouseStarKind, TenGod, TenGodGroup } from '@yeoksul/knowledge';

import { tenGodGroupOf } from '../ganji/ten-gods';
import type { Sex } from '../types/input';
import type { ChartAnalysis } from './analyze';

/**
 * 여명 관성이 지나치지 않다고 보는 최대 글자 수 (일간을 뺀 천간과 지지 정기 7글자 가운데, 자문 전).
 * 넘으면 「女命章」의 '官星太旺'으로 보고 배우자 별을 읽지 않는다
 */
export const SPOUSE_OFFICER_MAX_COUNT = 3;

/** 성별마다 배우자 별로 읽는 십신 묶음 */
const SPOUSE_STAR_GROUPS: Readonly<Record<Sex, Exclude<SpouseStarKind, 'none'>>> = {
  male: 'jaeseong',
  female: 'gwanseong',
};

/** 십신이 이 묶음인지 */
function inGroup(tenGod: TenGod | null, group: TenGodGroup): boolean {
  return tenGod !== null && tenGodGroupOf(tenGod) === group;
}

/** 일간을 뺀 천간과 지지 정기 가운데 이 묶음 글자 수 */
function visibleCount(analysis: ChartAnalysis, group: TenGodGroup): number {
  return analysis.pillars
    .flatMap((pillar) => [pillar.stemTenGod, pillar.branchTenGod])
    .filter((tenGod) => inGroup(tenGod, group)).length;
}

/** 여명 관성이 明順인지: 천간에 투출하고 지장간에 뿌리가 있으며 지나치지 않다 (「女命章」 局中官星明顺) */
function officerClear(analysis: ChartAnalysis): boolean {
  const revealed = analysis.pillars.some((pillar) => inGroup(pillar.stemTenGod, 'gwanseong'));
  const rooted = analysis.pillars.some((pillar) =>
    pillar.hiddenStems.some((hidden) => inGroup(hidden.tenGod, 'gwanseong')),
  );
  return revealed && rooted && visibleCount(analysis, 'gwanseong') <= SPOUSE_OFFICER_MAX_COUNT;
}

/** 관계 풀이에서 읽을 배우자 별. 성별을 쓰지 않으면(null) none */
export function spouseStarOf(analysis: ChartAnalysis, sex: Sex | null): SpouseStarKind {
  if (sex === null) return 'none';
  const kind = SPOUSE_STAR_GROUPS[sex];
  if (kind === 'gwanseong') return officerClear(analysis) ? kind : 'none';
  return visibleCount(analysis, kind) > 0 ? kind : 'none';
}
