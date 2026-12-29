/**
 * 두 사람 사이를 부르는 한 줄을 고르는 값 (T18.7). 궁합 카드와 같은 사실(gunghapFacts)을 묶기만 한다.
 * - bond: 일간과 일지가 만나는 모습. 합과 충·형이 함께면 spark, 같은 글자는 자형이어도 alike다
 * - give: 필요한 기운을 누가 받는지. 채움·북돋움·같은 방향과, 없고 필요한 오행을 가진 것을 함께 본다
 */
import type { GunghapBond, GunghapFacts, GunghapGive } from '@yeoksul/knowledge';

import type { GunghapDirection } from './bundles';
import type { GunghapComparison } from './compare';
import { FIT_NEEDED_VALUES, gunghapFacts } from './facts';

/** 한 줄을 고르는 값 */
export interface GunghapLineKey {
  readonly bond: GunghapBond;
  readonly give: GunghapGive;
}

/** 일간과 일지가 만나는 모습 */
function bondOf(facts: GunghapFacts): GunghapBond {
  const same = facts['pair.dayBranch.same'];
  const pulls =
    facts['pair.dayStem.combination'] ||
    facts['pair.dayBranch.sixCombination'] ||
    facts['pair.dayBranch.halfCombination'];
  const clashes =
    facts['pair.dayStem.clash'] ||
    facts['pair.dayBranch.clash'] ||
    (facts['pair.dayBranch.punishment'] && !same);
  if (pulls) return clashes ? 'spark' : 'pull';
  if (clashes) return 'clash';
  return same || facts['pair.dayStem.same'] ? 'alike' : 'calm';
}

/** 그 방향으로 힘을 받는지 */
function receives(facts: GunghapFacts, direction: GunghapDirection): boolean {
  return (
    FIT_NEEDED_VALUES.includes(facts[`pair.needed.${direction}`]) ||
    facts[`pair.filled.${direction}`] === 'needed'
  );
}

/** 필요한 기운을 누가 받는지 */
function giveOf(facts: GunghapFacts): GunghapGive {
  const [mine, partner] = [receives(facts, 'mine'), receives(facts, 'partner')];
  if (mine && partner) return 'mutual';
  if (mine) return 'mine';
  return partner ? 'partner' : 'none';
}

/** 비교 결과 → 한 줄을 고르는 값. 첫째 사람이 '나'다 */
export function gunghapLineKeyOf(comparison: GunghapComparison): GunghapLineKey {
  const facts = gunghapFacts(comparison);
  return { bond: bondOf(facts), give: giveOf(facts) };
}
