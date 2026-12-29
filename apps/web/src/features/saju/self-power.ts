/** 내 힘 (T18.5): 한눈에 보기의 '나는'과 적성·직업의 일하는 방식이 함께 쓴다 */
import type { SelfPower } from '@yeoksul/knowledge';

import type { LuckContext } from './luck-view';

/** 강약 셋. 한 기운이 크게 모였거나 용신을 하나로 정하기 어려우면 special */
export function powerOf({ eokbu, facts }: LuckContext): SelfPower {
  const plain = eokbu.status === 'decided' && !('special' in eokbu);
  return plain ? facts['chart.dayMaster.strength'] : 'special';
}
