import { FIVE_ELEMENTS, getSchoolProfile, type FiveElement } from '@yeoksul/knowledge';
import { describe, expect, it } from 'vitest';

import { elementDistribution } from '../chart/element-distribution';
import { profileJudgmentOf } from '../chart/profile-comparison';
import type { BranchRelation, PunishmentDirection, StemRelation } from '../ganji/relations';
import { ganjiAt, ganjiIndex, SEXAGENARY_CYCLE_LENGTH, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { compareGunghap, type GunghapPerson, type GunghapSide } from './compare';
import { HAND_CHARTS, HAND_GRADES, HAND_PAIRS, type HandChartId } from './gunghap-pairs.fixture';

const ELEMENT_LABELS: Record<FiveElement, string> = {
  wood: '木',
  fire: '火',
  earth: '土',
  metal: '金',
  water: '水',
};

const RELATION_LABELS: Record<BranchRelation['kind'] | StemRelation['kind'], string> = {
  combination: '합',
  'six-combination': '육합',
  'half-combination': '반합',
  clash: '충',
  punishment: '형',
  destruction: '파',
  harm: '해',
  wonjin: '원진',
};

const MIRRORED_DIRECTION: Record<PunishmentDirection, PunishmentDirection> = {
  'a-to-b': 'b-to-a',
  'b-to-a': 'a-to-b',
  mutual: 'mutual',
  self: 'self',
};

/** '甲子' 같은 두 글자 → 간지 */
function ganji(text: string): Ganji {
  const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** '연 월 일 시' → 기본 유파로 판단한 사람. 셋만 적으면 시각 모름 */
function person(text: string): GunghapPerson {
  const [year = '', month = '', day = '', hour] = text.split(' ');
  return judged({
    year: ganji(year),
    month: ganji(month),
    day: ganji(day),
    hour: hour === undefined ? null : ganji(hour),
  });
}

/** 네 기둥 → 기본 유파의 억부 판단을 붙인 사람 */
function judged(pillars: FourPillars): GunghapPerson {
  return { pillars, eokbu: profileJudgmentOf(pillars, getSchoolProfile()).yongsin.eokbu };
}

/** 같은 글자와 관계를 '같음 형'처럼 적는다 */
function relationText(
  same: boolean,
  relations: readonly { kind: BranchRelation['kind'] | StemRelation['kind'] }[],
) {
  return [...(same ? ['같음'] : []), ...relations.map(({ kind }) => RELATION_LABELS[kind])].join(
    ' ',
  );
}

/** 채워 주는 오행을 '土 金'처럼 적는다 */
function filledText(side: GunghapSide): string {
  return side.filledElements.map(({ element }) => ELEMENT_LABELS[element]).join(' ');
}

/** 필요한 기운을 '木 supports'처럼 적는다 */
function gradeText({ neededElement }: GunghapSide): string {
  if (neededElement === null) return '보류';
  if (neededElement.abundant.length === 0) return '없음';
  return neededElement.abundant
    .map(({ element, grade }) => `${ELEMENT_LABELS[element]} ${grade}`)
    .join(' ');
}

/** 번호로 정한 사주 (서로 다른 간지가 고루 나오게 곱하는 수를 달리한다) */
function chartAt(index: number): GunghapPerson {
  const at = (step: number, offset: number) =>
    ganjiAt((index * step + offset) % SEXAGENARY_CYCLE_LENGTH);
  return judged({ year: at(7, 3), month: at(11, 14), day: at(1, 0), hour: at(13, 25) });
}

describe('손으로 센 짝', () => {
  const people = Object.fromEntries(
    Object.entries(HAND_CHARTS).map(([id, { pillars }]) => [id, person(pillars)]),
  ) as Record<HandChartId, GunghapPerson>;

  it.each(Object.entries(HAND_CHARTS))('%s의 오행 글자 수가 같다', (id, { counts }) => {
    const { pillars } = people[id as HandChartId];
    const surfaces = new Map(
      elementDistribution(pillars).map((item) => [item.element, item.surface]),
    );
    expect(FIVE_ELEMENTS.map((element) => surfaces.get(element)).join(' ')).toBe(counts);
  });

  it.each(HAND_PAIRS)('%s와 %s', (first, second, stems, branches, forFirst, forSecond) => {
    const result = compareGunghap(people[first], people[second]);
    const { dayStems, dayBranches } = result;
    const allBranches = [...dayBranches.relations, ...dayBranches.nameOnly];
    expect(relationText(dayStems.same, dayStems.relations)).toBe(stems);
    expect(relationText(dayBranches.same, allBranches)).toBe(branches);
    expect([filledText(result.forFirst), filledText(result.forSecond)]).toEqual([
      forFirst,
      forSecond,
    ]);
  });

  it('필요한 기운 등급이 같다', () => {
    const grades = HAND_PAIRS.map(([first, second]) => {
      const { forFirst, forSecond } = compareGunghap(people[first], people[second]);
      return [gradeText(forFirst), gradeText(forSecond)];
    });
    expect(grades).toEqual(HAND_GRADES);
  });
});

describe('두 사람을 바꿔 넣기', () => {
  const people = Array.from({ length: SEXAGENARY_CYCLE_LENGTH }, (_, index) => chartAt(index));

  /** 형의 방향만 뒤집는다 */
  const mirrored = (relation: BranchRelation): BranchRelation =>
    relation.kind === 'punishment'
      ? { ...relation, direction: MIRRORED_DIRECTION[relation.direction] }
      : relation;

  it('일주 60×60 모두 합·충·형이 같고 받는 것만 서로 바뀐다', () => {
    for (const a of people) {
      for (const b of people) {
        const [forward, backward] = [compareGunghap(a, b), compareGunghap(b, a)];
        expect(backward).toEqual({
          dayStems: forward.dayStems,
          dayBranches: {
            ...forward.dayBranches,
            relations: forward.dayBranches.relations.map(mirrored),
          },
          forFirst: forward.forSecond,
          forSecond: forward.forFirst,
        });
      }
    }
  });
});

describe('풀이하는 관계와 이름만 보이는 관계', () => {
  it('파·해·원진은 nameOnly로 나눈다', () => {
    // 日支 巳와 申은 육합이면서 형·파
    const { dayBranches } = compareGunghap(person('甲子 丙寅 己巳'), person('甲子 丙寅 壬申'));
    expect(dayBranches.relations.map(({ kind }) => kind)).toEqual([
      'six-combination',
      'punishment',
    ]);
    expect(dayBranches.nameOnly.map(({ kind }) => kind)).toEqual(['destruction']);
  });
});

describe('오행 보완', () => {
  it('지장간에만 있는 오행은 hiddenInMine으로 알린다', () => {
    // 甲子 丙寅 甲子 甲子: 土는 寅 지장간(戊)에 있고 金은 어디에도 없다
    const { forFirst } = compareGunghap(
      person('甲子 丙寅 甲子 甲子'),
      person('庚申 戊寅 己卯 丁卯'),
    );
    expect(forFirst.filledElements).toEqual([
      { element: 'earth', count: 2, hiddenInMine: true, grade: null },
      { element: 'metal', count: 2, hiddenInMine: false, grade: null },
    ]);
  });

  it('시각을 모르는 사람은 hourKnown이 false다', () => {
    const { forFirst, forSecond } = compareGunghap(
      person('庚寅 壬午 丙寅'),
      person('己未 丁卯 戊戌 丙辰'),
    );
    expect([forFirst.hourKnown, forSecond.hourKnown]).toEqual([false, true]);
  });
});
