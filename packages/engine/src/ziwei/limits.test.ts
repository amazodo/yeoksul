/**
 * 자미두수의 때의 운 (T14.6): 손으로 셈한 대한·소한·유년, 밝기의 셈, 규칙끼리의 대조.
 */
import { BRANCHES, type Branch, type Stem } from '@yeoksul/knowledge';
import { getZiweiRows } from '@yeoksul/knowledge/ziwei';
import { describe, expect, it } from 'vitest';

import type { ZiweiBirth } from './birth';
import { ziweiChartOf, type ZiweiTables } from './chart';
import { ziweiLightOf } from './light';
import { ziweiDecades, ziweiYearOf, type ZiweiLimitInput } from './limits';
import { scoreZiwei } from './score';

const TABLES: ZiweiTables = {
  palaces: getZiweiRows('ziwei-palaces'),
  stars: getZiweiRows('ziwei-stars'),
  yearStems: getZiweiRows('ziwei-year-stems'),
  yearBranches: getZiweiRows('ziwei-year-branches'),
  nayin: getZiweiRows('nayin'),
};
const LIGHTS = getZiweiRows('ziwei-lights');

/** 1984년 甲子 정월 초하루 子시. 명궁 寅, 화육국 */
const BIRTH: ZiweiBirth = {
  yearStem: '甲',
  yearBranch: '子',
  hourBranch: '子',
  lunar: { year: 1984, month: 1, day: 1, isLeapMonth: false },
};
/** 셈할 재료 */
function inputOf(sex: 'male' | 'female', birth: Partial<ZiweiBirth> = {}): ZiweiLimitInput {
  const chart = ziweiChartOf({ ...BIRTH, ...birth }, TABLES);
  return { chart, sex, tables: TABLES, lights: LIGHTS };
}

describe('열 해마다의 운', () => {
  it('화육국은 여섯 살에 명궁에서 시작하고, 甲년의 남자는 나아가고 여자는 물러난다', () => {
    const summaryOf = (sex: 'male' | 'female') =>
      ziweiDecades(inputOf(sex))
        .slice(0, 3)
        .map(({ fromAge, toAge, fromYear, place }) => [fromAge, toAge, fromYear, place.branch]);
    expect(summaryOf('male')).toEqual([
      [6, 15, 1989, '寅'],
      [16, 25, 1999, '卯'],
      [26, 35, 2009, '辰'],
    ]);
    expect(summaryOf('female').map((row) => row[3])).toEqual(['寅', '丑', '子']);
  });

  it('첫 열 해의 점수는 명반의 점수와 같고, 열두 번이 열두 궁을 한 번씩 지난다', () => {
    const input = inputOf('female');
    const decades = ziweiDecades(input);
    expect(decades[0]?.result).toEqual(scoreZiwei(input.chart, LIGHTS).result);
    expect(new Set(decades.map(({ place }) => place.palace.id)).size).toBe(BRANCHES.length);
  });
});

describe('해마다의 운', () => {
  it('2026년 丙午년: 태세는 午궁, 甲子생 남자의 마흔셋 소한은 辰, 여자는 辰', () => {
    // 申子辰생은 한 살이 戌. 마흔셋은 마흔두 칸이라 남자는 戌+42=辰, 여자는 戌-42=辰
    const male = ziweiYearOf(inputOf('male'), 2026);
    expect([male.stem, male.branch, male.age]).toEqual(['丙', '午', 43]);
    expect([male.place.branch, male.minor.branch]).toEqual(['午', '辰']);
    expect(ziweiYearOf(inputOf('female'), 2026).minor.branch).toBe('辰');
    // 마흔넷은 남자 巳, 여자 卯
    expect(ziweiYearOf(inputOf('male'), 2027).minor.branch).toBe('巳');
    expect(ziweiYearOf(inputOf('female'), 2027).minor.branch).toBe('卯');
  });

  it('그해의 네 가지 변화는 그해 천간의 것이고, 별의 자리는 태어난 때와 같다', () => {
    const input = inputOf('male');
    const { palaces } = ziweiYearOf(input, 2026);
    const changed = palaces.flatMap(({ stars }) => stars.filter((item) => item.transform !== null));
    expect(new Map(changed.map(({ star, transform }) => [transform, star.id]))).toEqual(
      new Map([
        ['nok', 'cheondong'],
        ['gwon', 'cheongi'],
        ['gwa', 'munchang'],
        ['gi', 'yeomjeong'],
      ]),
    );
    const placesOf = (items: typeof palaces) =>
      items.map(({ stars }) => stars.map(({ star }) => star.id));
    expect(placesOf(palaces)).toEqual(placesOf(input.chart.palaces));
  });
});

describe('밝기', () => {
  it('해는 낮의 자리에서 밝고 밤의 자리에서 그늘지며, 적지 않은 별은 보통이다', () => {
    const lightOf = (branch: Branch) => ziweiLightOf('taeyang', branch, LIGHTS);
    expect([lightOf('卯'), lightOf('午'), lightOf('申'), lightOf('子')]).toEqual([
      'bright',
      'bright',
      'even',
      'dim',
    ]);
    expect(ziweiLightOf('munchang', '子', LIGHTS)).toBe('even');
  });

  it('명궁의 큰 별이 밝으면 4점을 더하고 그늘지면 4점을 뺀다', () => {
    const points = new Set<string>();
    for (const yearStem of ['甲', '丙'] as readonly Stem[]) {
      for (const hourBranch of BRANCHES) {
        for (let day = 1; day <= 30; day += 1) {
          const lunar = { ...BIRTH.lunar, day };
          const { chart } = inputOf('male', { yearStem, hourBranch, lunar });
          for (const part of scoreZiwei(chart, LIGHTS).parts) {
            if (part.light === null) continue;
            expect(part.palace).toBe('ming');
            points.add(`${part.light} ${String(part.points)}`);
          }
        }
      }
    }
    expect([...points].sort()).toEqual(['bright 4', 'dim -4']);
  });
});
