import {
  BRANCHES,
  getTableRows,
  STEMS,
  type Branch,
  type BranchDestructionsVariant,
  type FiveElement,
  type Stem,
} from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { itemAt, positiveModulo } from '../util/math';
import {
  branchRelationsOf,
  completeBranchGroupsIn,
  halfCombinationOf,
  stemRelationsOf,
  type BranchRelation,
  type StemRelation,
} from './relations';
import { twelveStageOf } from './twelve-stages';

type StemKind = StemRelation['kind'];
type BranchKind = BranchRelation['kind'];

/** 천간 a와 kind 관계인 천간들 */
function stemPartners(a: Stem, kind: StemKind): Stem[] {
  return STEMS.filter((b) => stemRelationsOf(a, b).some((relation) => relation.kind === kind));
}

/** 지지 a와 kind 관계인 지지들 */
function branchPartners(
  a: Branch,
  kind: BranchKind,
  variant: BranchDestructionsVariant = 'modern-common',
): Branch[] {
  return BRANCHES.filter((b) =>
    branchRelationsOf(a, b, variant).some((relation) => relation.kind === kind),
  );
}

/** 짝이 하나뿐인 관계의 상대 지지 */
function onlyPartner(a: Branch, kind: BranchKind): Branch {
  const partners = branchPartners(a, kind);
  expect(partners).toHaveLength(1);
  return itemAt(partners, 0);
}

/** 한자 문자열을 글자 배열로 (간지 한자는 모두 BMP 한 글자) */
function charsOf(text: string): string[] {
  return Array.from(text);
}

/** 순서 없는 쌍 목록을 비교용 정렬 문자열로 */
function pairSet(pairs: readonly string[]): string[] {
  return pairs.map((pair) => charsOf(pair).sort().join('')).sort();
}

/** 관계 표 전체에서 kind 관계인 쌍을 모은다 (순서 없음) */
function collectBranchPairs(kind: BranchKind, variant?: BranchDestructionsVariant): string[] {
  const pairs = BRANCHES.flatMap((a, index) =>
    BRANCHES.slice(index + 1)
      .filter((b) => branchRelationsOf(a, b, variant).some((relation) => relation.kind === kind))
      .map((b) => `${a}${b}`),
  );
  return pairSet(pairs);
}

/** 형 관계를 방향 있는 'from→to' 목록으로 모은다 */
function collectPunishments(): string[] {
  const edges = BRANCHES.flatMap((a) =>
    BRANCHES.filter((b) =>
      branchRelationsOf(a, b).some(
        (relation) => relation.kind === 'punishment' && relation.direction !== 'b-to-a',
      ),
    ).map((b) => `${a}→${b}`),
  );
  return edges.sort();
}

const branchYinYang = new Map(
  getTableRows('earthly-branches').map((row) => [row.branch, row.yinYang]),
);

/** 한자 오행 → 기호 어휘 */
const ELEMENT_BY_HANJA: Readonly<Record<string, FiveElement>> = {
  木: 'wood',
  火: 'fire',
  土: 'earth',
  金: 'metal',
  水: 'water',
};

/** 'AB土' 같은 '쌍 + 오행' 표기를 [쌍, 오행]으로 */
function parsePairElement(text: string): [string, FiveElement | undefined] {
  return [text.slice(0, 2), ELEMENT_BY_HANJA[text.slice(2)]];
}

describe('독립 대조표 — lunar-javascript v1.7.9 (DV-D15)', () => {
  // LunarUtil의 0부터 세는 배열 (0 = 甲 / 子), '' = 상대 없음
  const HE_GAN_5 = ['己', '庚', '辛', '壬', '癸', '甲', '乙', '丙', '丁', '戊'];
  const CHONG_GAN_4 = ['庚', '辛', '壬', '癸', '', '', '甲', '乙', '丙', '丁'];
  const HE_ZHI_6 = ['丑', '子', '亥', '戌', '酉', '申', '未', '午', '巳', '辰', '卯', '寅'];
  const CHONG = ['午', '未', '申', '酉', '戌', '亥', '子', '丑', '寅', '卯', '辰', '巳'];

  it('천간합(HE_GAN_5)·천간충(CHONG_GAN_4)의 상대가 10천간 모두 같다', () => {
    STEMS.forEach((stem, index) => {
      expect(stemPartners(stem, 'combination')).toEqual([HE_GAN_5[index]]);
      const clash = CHONG_GAN_4[index];
      expect(stemPartners(stem, 'clash')).toEqual(clash === '' ? [] : [clash]);
    });
  });

  it('육합(HE_ZHI_6)·충(CHONG)의 상대가 12지지 모두 같다', () => {
    BRANCHES.forEach((branch, index) => {
      expect(branchPartners(branch, 'six-combination')).toEqual([HE_ZHI_6[index]]);
      expect(branchPartners(branch, 'clash')).toEqual([CHONG[index]]);
    });
  });
});

describe('독립 대조표 — 중국어 위키백과 「天干」·「地支」 組合 절 (CM-D10·CM-D09)', () => {
  it('天干化合: 甲己土 乙庚金 丙辛水 丁壬木 戊癸火 / 天干相沖: 甲庚 乙辛 丙壬 丁癸', () => {
    for (const [pair, element] of ['甲己土', '乙庚金', '丙辛水', '丁壬木', '戊癸火'].map(
      parsePairElement,
    )) {
      const [a, b] = charsOf(pair) as [Stem, Stem];
      expect(stemRelationsOf(a, b)).toContainEqual({ kind: 'combination', element });
    }
    const clashes = STEMS.flatMap((a) => stemPartners(a, 'clash').map((b) => `${a}${b}`));
    expect(pairSet(clashes)).toEqual(
      pairSet(['甲庚', '乙辛', '丙壬', '丁癸', '庚甲', '辛乙', '壬丙', '癸丁']),
    );
  });

  it('地支六合: 子丑土 寅亥木 卯戌火 辰酉金 巳申水 午未土', () => {
    const expected = ['子丑土', '寅亥木', '卯戌火', '辰酉金', '巳申水', '午未土'];
    for (const [pair, element] of expected.map(parsePairElement)) {
      const [a, b] = charsOf(pair) as [Branch, Branch];
      expect(branchRelationsOf(a, b)).toContainEqual({ kind: 'six-combination', element });
    }
    expect(collectBranchPairs('six-combination')).toEqual(
      pairSet(expected.map((text) => text.slice(0, 2))),
    );
  });

  it('地支三合 4국·地支三會 4국', () => {
    expect(completeBranchGroupsIn([...BRANCHES])).toEqual([
      { kind: 'three-combination', branches: ['亥', '卯', '未'], element: 'wood' },
      { kind: 'three-combination', branches: ['寅', '午', '戌'], element: 'fire' },
      { kind: 'three-combination', branches: ['巳', '酉', '丑'], element: 'metal' },
      { kind: 'three-combination', branches: ['申', '子', '辰'], element: 'water' },
      { kind: 'directional-combination', branches: ['寅', '卯', '辰'], element: 'wood' },
      { kind: 'directional-combination', branches: ['巳', '午', '未'], element: 'fire' },
      { kind: 'directional-combination', branches: ['申', '酉', '戌'], element: 'metal' },
      { kind: 'directional-combination', branches: ['亥', '子', '丑'], element: 'water' },
    ]);
  });

  it('地支相沖·相害·相破 각 6쌍', () => {
    expect(collectBranchPairs('clash')).toEqual(
      pairSet(['子午', '丑未', '寅申', '卯酉', '辰戌', '巳亥']),
    );
    expect(collectBranchPairs('harm')).toEqual(
      pairSet(['子未', '丑午', '寅巳', '卯辰', '申亥', '酉戌']),
    );
    expect(collectBranchPairs('destruction')).toEqual(
      pairSet(['子酉', '午卯', '巳申', '寅亥', '辰丑', '戌未']),
    );
  });

  it('地支相刑: 寅刑巳 巳刑申 申刑寅 / 未刑丑 丑刑戌 戌刑未 / 子刑卯 卯刑子 / 辰午酉亥 自刑', () => {
    const expected = ['寅→巳', '巳→申', '申→寅', '未→丑', '丑→戌', '戌→未', '子→卯', '卯→子'];
    const self = ['辰→辰', '午→午', '酉→酉', '亥→亥'];
    expect(collectPunishments()).toEqual([...expected, ...self].sort());
  });
});

describe('고전 원문·논문 대조', () => {
  it('『삼명통회』 卷三 破煞: 卯午·丑辰·子酉·未戌만 파이다 (DV-D29, 대안 변형)', () => {
    expect(collectBranchPairs('destruction', 'sammyeong-tonghoe')).toEqual(
      pairSet(['卯午', '丑辰', '子酉', '未戌']),
    );
  });

  it('『오행대의』 「論害」: 戌與酉 亥與申 子與未 丑與午 寅與巳 卯與辰 (CM-D06)', () => {
    expect(collectBranchPairs('harm')).toEqual(
      pairSet(['戌酉', '亥申', '子未', '丑午', '寅巳', '卯辰']),
    );
  });

  it('김만태(2013) 표4: 子~亥의 원진은 未午酉申亥戌丑子卯寅巳辰 (SJ-P38 p.146)', () => {
    const expected = charsOf('未午酉申亥戌丑子卯寅巳辰');
    BRANCHES.forEach((branch, index) => {
      expect(onlyPartner(branch, 'wonjin')).toBe(expected[index]);
    });
  });

  it('천간충은 甲庚·乙辛·丙壬·丁癸뿐, 丙庚·丁辛·戊甲·己乙·壬戊·癸己는 충이 아니다 (SJ-P38 p.137~138)', () => {
    for (const pair of ['丙庚', '丁辛', '戊甲', '己乙', '壬戊', '癸己']) {
      const [a, b] = charsOf(pair) as [Stem, Stem];
      expect(stemRelationsOf(a, b)).toEqual([]);
    }
    expect(stemPartners('戊', 'clash')).toEqual([]);
    expect(stemPartners('己', 'clash')).toEqual([]);
  });
});

describe('원문에서 나온 도출 규칙', () => {
  it('충: 순서상 일곱 번째 지지와 충한다 ("地支取七位爲衝", SJ-P38 p.140)', () => {
    const SEVENTH_OFFSET = 6;
    BRANCHES.forEach((branch, index) => {
      const seventh = itemAt(BRANCHES, positiveModulo(index + SEVENTH_OFFSET, BRANCHES.length));
      expect(onlyPartner(branch, 'clash')).toBe(seventh);
    });
  });

  it('해: 육합하는 상대가 충하는 지지와 해가 된다 ("六害生於六合", CM-D06 「論害」)', () => {
    for (const branch of BRANCHES) {
      const combined = onlyPartner(branch, 'six-combination');
      expect(onlyPartner(branch, 'harm')).toBe(onlyPartner(combined, 'clash'));
    }
  });

  it('원진: 양지는 충한 뒤 순행, 음지는 역행해 바로 만나는 지지 (SJ-P38 p.145~146)', () => {
    for (const branch of BRANCHES) {
      const clashIndex = BRANCHES.indexOf(onlyPartner(branch, 'clash'));
      const step = branchYinYang.get(branch) === 'yang' ? 1 : -1;
      const next = itemAt(BRANCHES, positiveModulo(clashIndex + step, BRANCHES.length));
      expect(onlyPartner(branch, 'wonjin')).toBe(next);
    }
  });

  it('형: 수국+목방, 화국+화방, 금국+금방, 목국+수방에서 같은 자리끼리 형한다 (CM-D06 「論刑」)', () => {
    // "木落歸本 … 刑在北方", "水流向末 … 刑在東方", "金剛火強 各還其鄉"
    const directionOfLocal: Readonly<Record<FiveElement, FiveElement>> = {
      water: 'wood',
      fire: 'fire',
      metal: 'metal',
      wood: 'water',
      earth: 'earth',
    };
    const directional = getTableRows('branch-directional-combinations');
    const edges = getTableRows('branch-three-combinations').flatMap((local) => {
      const square = directional.find((row) => row.element === directionOfLocal[local.element]);
      return local.branches.map((from, at) => `${from}→${square?.branches[at] ?? '?'}`);
    });
    expect(collectPunishments()).toEqual(edges.sort());
  });

  it('삼합의 생·왕·묘는 그 오행 양간의 12운성 장생·제왕·묘와 같다 (T0.7 교차 확인)', () => {
    const stems = getTableRows('heavenly-stems');
    for (const row of getTableRows('branch-three-combinations')) {
      const yangStem = stems.find(
        (stem) => stem.element === row.element && stem.yinYang === 'yang',
      );
      expect(yangStem).toBeDefined();
      const stages = row.branches.map((branch) => twelveStageOf(yangStem?.stem ?? '甲', branch).id);
      expect(stages).toEqual(['jangsaeng', 'jewang', 'myo']);
    }
  });
});

describe('조회 함수', () => {
  /** a·b를 바꾸었을 때 기대되는 관계 (형의 방향만 뒤집힌다) */
  function swapped(relation: BranchRelation): BranchRelation {
    if (relation.kind !== 'punishment') return relation;
    const flip = {
      'a-to-b': 'b-to-a',
      'b-to-a': 'a-to-b',
      mutual: 'mutual',
      self: 'self',
    } as const;
    return { ...relation, direction: flip[relation.direction] };
  }

  it('대칭: 두 글자의 순서를 바꿔도 관계가 같다 (형은 방향만 뒤집힌다)', () => {
    for (const a of STEMS) {
      for (const b of STEMS) {
        expect(stemRelationsOf(b, a)).toEqual(stemRelationsOf(a, b));
      }
    }
    for (const a of BRANCHES) {
      for (const b of BRANCHES) {
        expect(branchRelationsOf(b, a)).toEqual(branchRelationsOf(a, b).map(swapped));
      }
    }
  });

  it('같은 지지끼리는 辰·午·酉·亥의 자형만 있다', () => {
    const selfRelated = BRANCHES.filter((branch) => branchRelationsOf(branch, branch).length > 0);
    expect(selfRelated).toEqual(['辰', '午', '酉', '亥']);
    expect(branchRelationsOf('午', '午')).toEqual([
      { kind: 'punishment', group: 'jahyeong', direction: 'self' },
    ]);
  });

  it('巳申은 육합(수)·형·파가 겹치고, 『삼명통회』 변형에서는 파가 빠진다', () => {
    const relations: BranchRelation[] = [
      { kind: 'six-combination', element: 'water' },
      { kind: 'punishment', group: 'insasin', direction: 'a-to-b' },
    ];
    expect(branchRelationsOf('巳', '申')).toEqual([...relations, { kind: 'destruction' }]);
    expect(branchRelationsOf('巳', '申', 'sammyeong-tonghoe')).toEqual(relations);
  });

  it('寅巳는 형과 해, 子卯는 서로 형(상형), 子未는 해와 원진이다', () => {
    expect(branchRelationsOf('寅', '巳')).toEqual([
      { kind: 'punishment', group: 'insasin', direction: 'a-to-b' },
      { kind: 'harm' },
    ]);
    expect(branchRelationsOf('子', '卯')).toEqual([
      { kind: 'punishment', group: 'jamyo', direction: 'mutual' },
    ]);
    expect(branchRelationsOf('子', '未')).toEqual([{ kind: 'harm' }, { kind: 'wonjin' }]);
  });

  it('삼합·방합은 세 글자가 모두 있어야 찾는다 (두 글자만 있는 반합은 찾지 않음)', () => {
    expect(completeBranchGroupsIn(['申', '子'])).toEqual([]);
    expect(completeBranchGroupsIn(['寅', '午', '子', '戌'])).toEqual([
      { kind: 'three-combination', branches: ['寅', '午', '戌'], element: 'fire' },
    ]);
    expect(
      completeBranchGroupsIn(['亥', '卯', '未', '寅', '辰']).map((group) => group.kind),
    ).toEqual(['three-combination', 'directional-combination']);
  });
});

describe('반합 (T2.2)', () => {
  it('같은 삼합의 서로 다른 두 지지면 반합이고, 오행은 그 삼합의 오행이다', () => {
    for (const row of getTableRows('branch-three-combinations')) {
      const [birth, cardinal, tomb] = row.branches;
      const half = (hasCardinal: boolean): BranchRelation => ({
        kind: 'half-combination',
        element: row.element,
        hasCardinal,
      });
      expect(halfCombinationOf(birth, cardinal)).toEqual(half(true));
      expect(halfCombinationOf(cardinal, tomb)).toEqual(half(true));
      expect(halfCombinationOf(tomb, birth)).toEqual(half(false));
      expect(branchRelationsOf(birth, cardinal)).toContainEqual(half(true));
    }
  });

  it('다른 삼합의 지지이거나 같은 지지면 반합이 아니다 (4국 × 3쌍 × 양방향 = 24)', () => {
    expect(halfCombinationOf('子', '午')).toBeUndefined();
    expect(halfCombinationOf('午', '午')).toBeUndefined();
    const pairs = BRANCHES.flatMap((a) =>
      BRANCHES.filter((b) => halfCombinationOf(a, b) !== undefined),
    );
    expect(pairs).toHaveLength(24);
  });
});
