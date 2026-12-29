/** 두 사람 사이를 부르는 한 줄 (T18.7): 아래 풀이와 같은 사실로 고르는지, 스무 가지가 모두 나오는지 */
import { listGunghapCards } from '@yeoksul/knowledge/gunghap';
import { describe, expect, it } from 'vitest';

import { gunghapLineKeyOf } from './line';
import { randomComparisons } from './random-pairs.fixture';
import { readGunghap } from './reading';

const CARDS = listGunghapCards();
const PAIRS = randomComparisons(true).map(({ comparison, swapped }) => ({
  key: gunghapLineKeyOf(comparison),
  swappedKey: gunghapLineKeyOf(swapped),
  ids: readGunghap(CARDS, comparison, 'expert').sections.flatMap(({ points }) =>
    points.flatMap((point) => point.cardIds),
  ),
}));

/** 카드 가운데 이름이 맞는 것이 있는지 */
function has(ids: readonly string[], pattern: RegExp): boolean {
  return ids.some((id) => pattern.test(id));
}

describe('두 사람 사이를 부르는 한 줄', () => {
  it('무작위 쌍에서 스무 가지가 모두 나온다', () => {
    expect(new Set(PAIRS.map(({ key }) => `${key.bond} ${key.give}`)).size).toBe(20);
  });

  it('끌림과 부딪침은 일간·일지 카드와 같다', () => {
    for (const { key, ids } of PAIRS) {
      const pulls = has(
        ids,
        /-(stem-combination|six-combination|half-combination|combination-punishment)$/u,
      );
      const clashes = has(
        ids,
        /-(stem-clash|branch-clash|branch-punishment|combination-punishment)$/u,
      );
      expect(['pull', 'spark'].includes(key.bond), ids.join()).toBe(pulls);
      expect(['clash', 'spark'].includes(key.bond), ids.join()).toBe(clashes);
    }
  });

  it('두 사람을 바꿔도 만나는 모습은 같고, 주고받는 쪽만 뒤바뀐다', () => {
    const turned = { mutual: 'mutual', mine: 'partner', partner: 'mine', none: 'none' } as const;
    for (const { key, swappedKey } of PAIRS) {
      expect(swappedKey).toEqual({ bond: key.bond, give: turned[key.give] });
    }
  });

  it('누가 힘을 받는지는 필요한 기운 카드와 같다', () => {
    const receives = (ids: readonly string[], side: string) =>
      has(ids, new RegExp(`-(fills|supports|assists|filled-needed)-${side}$`, 'u'));
    for (const { key, ids } of PAIRS) {
      expect(['mutual', 'mine'].includes(key.give), ids.join()).toBe(receives(ids, 'mine'));
      expect(['mutual', 'partner'].includes(key.give), ids.join()).toBe(receives(ids, 'partner'));
    }
  });
});
