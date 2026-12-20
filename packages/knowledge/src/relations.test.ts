import { describe, expect, it } from 'vitest';

import { KNOWLEDGE } from './generated/knowledge';
import {
  BRANCH_DESTRUCTIONS_VARIANTS,
  BRANCHES,
  CARDINAL_DIRECTIONS,
  PUNISHMENT_GROUPS,
  STEMS,
  type YinYang,
} from './schema/constants';
import { getTableRows } from './tables';

/** 순서 없는 쌍의 비교 키 */
function pairKey(pair: readonly [string, string]): string {
  return [...pair].sort().join('');
}

/** 쌍 목록에서 각 글자가 나온 횟수 */
function countMembers(pairs: readonly (readonly [string, string])[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const member of pairs.flat()) {
    counts.set(member, (counts.get(member) ?? 0) + 1);
  }
  return counts;
}

/** 모든 글자가 정확히 한 번씩 짝지어졌는지 */
function expectPerfectMatching(
  pairs: readonly (readonly [string, string])[],
  members: readonly string[],
): void {
  const counts = countMembers(pairs);
  expect([...counts.keys()].sort()).toEqual([...members].sort());
  expect([...counts.values()].every((count) => count === 1)).toBe(true);
}

const stemYinYang = new Map<string, YinYang>(
  getTableRows('heavenly-stems').map((row) => [row.stem, row.yinYang]),
);
const branchYinYang = new Map<string, YinYang>(
  getTableRows('earthly-branches').map((row) => [row.branch, row.yinYang]),
);

/** 쌍을 이루는 두 글자의 음양이 같은지 */
function isSamePolarity(pair: readonly [string, string], table: Map<string, YinYang>): boolean {
  return table.get(pair[0]) === table.get(pair[1]);
}

type Pairs = readonly (readonly [string, string])[];

const stemCombinationPairs = getTableRows('stem-combinations').map((row) => row.pair);
const stemClashPairs = getTableRows('stem-clashes').map((row) => row.pair);
const sixCombinationPairs = getTableRows('branch-six-combinations').map((row) => row.pair);
const branchClashPairs = getTableRows('branch-clashes').map((row) => row.pair);
const harmPairs = getTableRows('branch-harms').map((row) => row.pair);
const wonjinPairs = getTableRows('branch-wonjin').map((row) => row.pair);
const modernDestructionPairs = getTableRows('branch-destructions', 'modern-common').map(
  (row) => row.pair,
);

const PAIR_TABLES: [string, Pairs][] = [
  ['stem-combinations', stemCombinationPairs],
  ['stem-clashes', stemClashPairs],
  ['branch-six-combinations', sixCombinationPairs],
  ['branch-clashes', branchClashPairs],
  ['branch-harms', harmPairs],
  ['branch-wonjin', wonjinPairs],
  ...BRANCH_DESTRUCTIONS_VARIANTS.map((variant): [string, Pairs] => [
    `branch-destructions@${variant}`,
    getTableRows('branch-destructions', variant).map((row) => row.pair),
  ]),
];

describe('쌍 관계 테이블 — 대칭·중복 검사', () => {
  it.each(PAIR_TABLES)('%s: 자기 자신과의 쌍과 중복 쌍이 없다', (_, pairs) => {
    expect(pairs.filter(([first, second]) => first === second)).toEqual([]);
    const keys = pairs.map(pairKey);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('천간합: 10천간이 정확히 한 번씩 짝지어지고, 두 천간의 음양이 다르다', () => {
    expectPerfectMatching(stemCombinationPairs, STEMS);
    expect(stemCombinationPairs.filter((pair) => isSamePolarity(pair, stemYinYang))).toEqual([]);
  });

  it('천간충: 戊己를 뺀 8천간이 한 번씩 짝지어지고, 두 천간의 음양이 같다', () => {
    expectPerfectMatching(
      stemClashPairs,
      STEMS.filter((stem) => stem !== '戊' && stem !== '己'),
    );
    expect(stemClashPairs.every((pair) => isSamePolarity(pair, stemYinYang))).toBe(true);
  });

  it('육합·파(6쌍)는 12지지가 한 번씩 짝지어지고, 두 지지의 음양이 다르다', () => {
    for (const pairs of [sixCombinationPairs, modernDestructionPairs]) {
      expectPerfectMatching(pairs, BRANCHES);
      expect(pairs.filter((pair) => isSamePolarity(pair, branchYinYang))).toEqual([]);
    }
  });

  it('충은 12지지가 한 번씩 짝지어지고, 두 지지의 음양이 같다', () => {
    expectPerfectMatching(branchClashPairs, BRANCHES);
    expect(branchClashPairs.every((pair) => isSamePolarity(pair, branchYinYang))).toBe(true);
  });

  it('해·원진은 12지지가 한 번씩 짝지어진다', () => {
    expectPerfectMatching(harmPairs, BRANCHES);
    expectPerfectMatching(wonjinPairs, BRANCHES);
  });
});

describe('파 변형', () => {
  it('『삼명통회』 4쌍은 6쌍에서 육합이기도 한 寅亥·巳申을 뺀 것이다', () => {
    const modern = modernDestructionPairs.map(pairKey);
    const sammyeong = getTableRows('branch-destructions', 'sammyeong-tonghoe').map((row) =>
      pairKey(row.pair),
    );
    const sixCombinations = new Set(sixCombinationPairs.map(pairKey));
    const removed = modern.filter((key) => !sammyeong.includes(key));

    expect(sammyeong.every((key) => modern.includes(key))).toBe(true);
    expect(removed).toEqual([pairKey(['寅', '亥']), pairKey(['巳', '申'])]);
    expect(removed.every((key) => sixCombinations.has(key))).toBe(true);
  });
});

describe('삼합·방합 테이블', () => {
  it('삼합 4국·방합 4국이 각각 12지지를 겹치지 않게 나눈다', () => {
    for (const id of ['branch-three-combinations', 'branch-directional-combinations'] as const) {
      const members = getTableRows(id).flatMap((row) => row.branches);
      expect([...members].sort()).toEqual([...BRANCHES].sort());
    }
  });

  it('삼합의 왕지(가운데)는 국의 오행과 같은 子午卯酉이다', () => {
    const branchElement = new Map(
      getTableRows('earthly-branches').map((row) => [row.branch, row.element]),
    );
    for (const row of getTableRows('branch-three-combinations')) {
      expect(['子', '午', '卯', '酉']).toContain(row.branches[1]);
      expect(branchElement.get(row.branches[1])).toBe(row.element);
    }
  });

  it('방합은 지지 순서로 이어진 세 지지이고, 방위가 하나씩 겹치지 않는다', () => {
    const rows = getTableRows('branch-directional-combinations');
    for (const row of rows) {
      const indexes = row.branches.map((branch) => BRANCHES.indexOf(branch));
      const steps = indexes
        .slice(1)
        .map((index, at) => (index - (indexes[at] ?? 0) + BRANCHES.length) % BRANCHES.length);
      expect(steps).toEqual([1, 1]);
    }
    expect(rows.map((row) => row.direction).sort()).toEqual([...CARDINAL_DIRECTIONS].sort());
  });
});

describe('형 테이블', () => {
  const rows = getTableRows('branch-punishments');

  it('같은 방향의 형이 두 번 나오지 않고, 자형 묶음만 자기 자신을 형한다', () => {
    const keys = rows.map((row) => `${row.from}${row.to}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const row of rows) {
      expect(row.from === row.to).toBe(row.group === 'jahyeong');
    }
  });

  it('삼형 묶음은 세 지지가 돌아가며 한 번씩 형한다 (寅→巳→申→寅, 丑→戌→未→丑)', () => {
    for (const group of ['insasin', 'chuksulmi'] as const) {
      const groupRows = rows.filter((row) => row.group === group);
      expect(groupRows).toHaveLength(3);
      expect(new Set(groupRows.map((row) => row.from))).toEqual(
        new Set(groupRows.map((row) => row.to)),
      );
    }
  });

  it('子卯는 서로 형하고(상형), 자형은 辰·午·酉·亥이다', () => {
    const mutual = rows.filter((row) => row.group === 'jamyo').map((row) => `${row.from}${row.to}`);
    expect(mutual.sort()).toEqual(['子卯', '卯子'].sort());
    const self = rows.filter((row) => row.group === 'jahyeong').map((row) => row.from);
    expect(self).toEqual(['辰', '午', '酉', '亥']);
  });

  it('모든 묶음이 쓰인다', () => {
    expect([...new Set(rows.map((row) => row.group))]).toEqual([...PUNISHMENT_GROUPS]);
  });
});

describe('관계 용어집', () => {
  it('합·충·형·파·해·원진과 삼합·방합 항목이 용어집에 있다', () => {
    const glossaryIds = new Set(
      KNOWLEDGE.glossaries.flatMap((glossary) => glossary.entries.map((entry) => entry.id)),
    );
    const required = ['cheongan-hap', 'yukhap', 'samhap', 'banghap', 'chung', 'hyeong'];
    const more = ['pa', 'hae', 'wonjin'];
    expect([...required, ...more].filter((id) => !glossaryIds.has(id))).toEqual([]);
  });
});
