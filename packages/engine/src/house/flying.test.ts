/**
 * 24방위와 현공비성, 해와 달의 쪽 (T15.4): 논문의 건물 세 채(DV-D100), 9운의 스물네 방위 표(DV-D58),
 * 『宅經』의 음의 집 그림(DV-D63), 날 고르기의 해의 방향(DV-D66)과 맞춰 본다.
 */
import { BRANCHES, HOUSE_DIRECTIONS, type HouseDirection } from '@yeoksul/knowledge';
import { getDaypickRows } from '@yeoksul/knowledge/daypick';
import { getHouseRows, listHouseCards } from '@yeoksul/knowledge/house';
import { describe, expect, it } from 'vitest';

import { houseFindingsOf, houseScoreOf, type HouseAnswersInput } from './assess';
import type { HouseTables } from './directions';
import {
  flyingChartOf,
  housePeriodOf,
  houseSpanOf,
  mountainAt,
  periodStartOf,
  starShapeOf,
  starsFrom,
  starTimeOf,
} from './flying';
import { houseKindOf, houseSideOf } from './history';
import { monthSidesOf, yearSidesOf, yearStarOf } from './seasons';

const TABLES: HouseTables = {
  directions: getHouseRows('house-directions'),
  stars: getHouseRows('house-stars'),
  mountains: getHouseRows('house-mountains'),
  kinds: getHouseRows('house-kinds'),
  sides: getHouseRows('house-sides'),
  times: getHouseRows('house-star-times'),
  shapes: getHouseRows('house-star-shapes'),
  yearStars: getHouseRows('house-year-stars'),
};
const SOURCES = { tables: TABLES, cards: listHouseCards() };
const { mountains, shapes, times } = TABLES;

/** 자리 이름의 가운데 각도 */
const degreeOf = (hanja: string) => mountains.findIndex((row) => row.id === hanja) * 15;
/** 산성과 향성을 여덟 방향(북쪽부터)으로 이어 적는다 */
const pairsOf = (facing: string, period: number) => {
  const { person, money } = flyingChartOf(degreeOf(facing), period, mountains);
  return HOUSE_DIRECTIONS.map((id) => `${String(person[id])}${String(money[id])}`).join(' ');
};

describe('운과 24방위', () => {
  it('운은 스무 해마다 바뀐다', () => {
    const years = [1864, 1943, 1944, 1983, 1984, 2003, 2004, 2023, 2024, 2043, 2044];
    expect(years.map(housePeriodOf)).toEqual([1, 4, 5, 6, 7, 7, 8, 8, 9, 9, 1]);
    expect([2003, 2004, 2026].map(periodStartOf)).toEqual([1984, 2004, 2024]);
  });

  it('각도로 자리를 찾고, 가운데 아홉 도를 벗어나면 경계로 본다', () => {
    const read = (degree: number) => {
      const { mountain, isEdge } = mountainAt(degree, mountains);
      return `${mountain.id}${isEdge ? '경계' : ''}`;
    };
    expect([0, 4, 5, 7, 8, 180, 184.5, 185, 352, 353, 360].map(read)).toEqual([
      '子',
      '子',
      '子경계',
      '子경계',
      '癸경계',
      '午',
      '午',
      '午경계',
      '壬경계',
      '子경계',
      '子',
    ]);
  });
});

describe('현공비성', () => {
  it('논문의 둘째·셋째 건물과 아홉 칸이 모두 같다', () => {
    // 8운 미좌축향: 북 북동 동 남동 남 남서 서 북서
    expect(pairsOf('丑', 8)).toBe('96 28 74 63 17 85 39 41');
    expect(flyingChartOf(degreeOf('丑'), 8, mountains).centers).toEqual({ person: 5, money: 2 });
    // 7운 축좌미향
    expect(pairsOf('未', 7)).toBe('68 41 86 95 59 77 32 23');
    expect(flyingChartOf(degreeOf('未'), 7, mountains).centers).toEqual({ person: 1, money: 4 });
  });

  it('논문의 세 건물과 집의 모양이 같고, 앞의 두 채는 지운도 같다', () => {
    const buildings = (
      [
        ['卯', 7],
        ['丑', 8],
        ['未', 7],
      ] as const
    ).map(([facing, period]) => {
      const chart = flyingChartOf(degreeOf(facing), period, mountains);
      return [starShapeOf(chart, shapes).korean, houseSpanOf(chart)];
    });
    // 셋째 건물의 지운을 논문은 60년으로 적었으나 셈으로는 120년이다
    expect(buildings).toEqual([
      ['왕산왕향', 140],
      ['왕산왕향', 60],
      ['쌍성회향', 120],
    ]);
  });

  it('9운의 스물네 방위가 표와 같다: 앞에 모임(向)과 뒤에 모임(坐)뿐이다', () => {
    // 앉은 자리의 차례 子부터. DV-D58의 9운 표
    const expected: Readonly<Record<string, string>> = {
      front: '壬丑甲巽巳午丁坤申酉辛戌',
      back: '子癸艮寅卯乙辰丙未庚乾亥',
    };
    for (const { id, korean } of mountains) {
      const chart = flyingChartOf(degreeOf(id) + 180, 9, mountains);
      expect(chart.sitting.id).toBe(id);
      const shape = starShapeOf(chart, shapes).id;
      expect(expected[shape], korean).toContain(id);
    }
  });

  it.each([
    [7, '卯酉乙辛辰戌', '甲庚巽乾巳亥'],
    [8, '丑未巽乾巳亥', '艮坤寅申辰戌'],
  ] as const)('%d운에 앞뒤가 바르거나 뒤바뀐 집이 표와 같다', (period, fair, turned) => {
    const found = (shape: string) =>
      mountains
        .filter(({ id }) => {
          const chart = flyingChartOf(degreeOf(id) + 180, period, mountains);
          return starShapeOf(chart, shapes).id === shape;
        })
        .map((row) => row.id)
        .sort();
    expect(found('fair')).toEqual(Array.from(fair).sort());
    expect(found('turned')).toEqual(Array.from(turned).sort());
  });

  it('경계에 걸쳐 앉은 집은 체괘의 별이 가운데 든다', () => {
    // 8운 자좌오향: 산성 4는 巽의 별 6으로, 향성 3은 卯의 별 2로 바뀐다
    const center = flyingChartOf(180, 8, mountains);
    const edge = flyingChartOf(186, 8, mountains);
    expect([center.centers, edge.centers]).toEqual([
      { person: 4, money: 3 },
      { person: 6, money: 2 },
    ]);
    expect(starShapeOf(center, shapes).id).toBe('front');
  });

  it('별이 맞은 때는 지금의 운에서 세고, 아홉 별이 모두 표에 있다', () => {
    const labels = Array.from({ length: 9 }, (_, index) => starTimeOf(index + 1, 9, times).id);
    expect(labels).toEqual([
      'coming',
      'coming',
      'rest',
      'rest',
      'rest',
      'rest',
      'rest',
      'past',
      'now',
    ]);
  });
});

describe('양의 집과 음의 집', () => {
  it('음의 집은 양의 집을 반 바퀴 돌린 것이고, 네 귀퉁이의 문은 제자리에 있다', () => {
    // 『宅經』 卷下 음의 집 그림을 乾부터 읽은 이름
    const yinNames =
      '천문 천복 명당 길창 천창 천부 귀문 옥당 택덕 대덕 금궤 청룡 풍문 주작 대화 사상 벌옥 관옥 인문 천형 택형 형옥 등사 백호';
    const start = mountains.findIndex((row) => row.id === '乾');
    const gates = ['乾', '艮', '巽', '坤'];
    const names = mountains.map((_, index) => {
      const row = mountains[(start + index) % 24];
      const turned = mountains[(start + index + 12) % 24];
      return row !== undefined && gates.includes(row.id) ? row.spirit : turned?.spirit;
    });
    expect(names.join(' ')).toBe(yinNames);
  });

  it('여덟 쪽 어디에서 와도 집이 정해지고, 두 집 모두 여덟 쪽의 쓰임이 하나씩 있다', () => {
    const kinds = HOUSE_DIRECTIONS.map((from) => houseKindOf(from, TABLES).id);
    expect(kinds).toEqual(['yin', 'yin', 'yin', 'yang', 'yang', 'yang', 'yang', 'yin']);
    for (const kind of ['yang', 'yin'] as const) {
      const sides = HOUSE_DIRECTIONS.map((side) => houseSideOf(kind, side, TABLES).id);
      expect(new Set(sides).size).toBe(HOUSE_DIRECTIONS.length);
      const strong = HOUSE_DIRECTIONS.filter((side) => houseSideOf(kind, side, TABLES).score > 70);
      expect(strong.map((side) => houseKindOf(side, TABLES).id)).toEqual(Array(4).fill(kind));
    }
  });
});

describe('해와 달의 쪽', () => {
  it('해의 가운데 별과 태세·세파·삼살이 자료와 같다', () => {
    expect([1984, 2022, 2023, 2026, 2027, 2031].map(yearStarOf)).toEqual([7, 5, 4, 1, 9, 5]);
    const rows = getDaypickRows('day-directions');
    BRANCHES.forEach((branch, index) => {
      const sides = yearSidesOf({ year: 1984 + index, branch }, TABLES);
      const sideOf = (name: string) =>
        sides.filter((side) => side.guards.includes(name)).map((side) => side.direction);
      for (const [name, id] of [
        ['태세', 'yearSeat'],
        ['세파', 'yearFacing'],
        ['삼살', 'threeSal'],
      ] as const) {
        const source = rows.find((row) => row.id === id)?.years?.[index];
        expect(sideOf(name), `${branch} ${name}`).toEqual(source);
      }
    });
  });

  it('2026년 병오년: 오황은 남쪽, 이흑은 북서쪽', () => {
    const sides = yearSidesOf({ year: 2026, branch: '午' }, TABLES);
    const starOf = (id: HouseDirection) => sides.find((side) => side.direction === id)?.star.korean;
    expect([starOf('south'), starOf('northwest'), starOf('east')]).toEqual([
      '오황',
      '이흑',
      '팔백',
    ]);
  });

  it('달마다 손보기 좋은 쪽이 『宅經』의 차례와 같고, 그대로 두는 쪽과 마주 본다', () => {
    const side = (branch: (typeof BRANCHES)[number]) => monthSidesOf(branch, mountains);
    expect(side('寅')).toEqual({ rising: ['north'], resting: ['south'] });
    expect(side('辰')).toEqual({ rising: ['northeast', 'east'], resting: ['southwest', 'west'] });
    expect(side('子')).toEqual({ rising: ['northwest'], resting: ['southeast'] });
    expect(side('丑')).toEqual({ rising: ['northwest', 'north'], resting: ['southeast', 'south'] });
  });
});

describe('집의 내력 풀이', () => {
  const building = { degree: 180, period: 8, periodStart: 2004, nowPeriod: 9, thisYear: 2026 };
  const input: HouseAnswersInput = {
    places: { door: 'north', bedroom: 'south', kitchen: 'south' },
    items: ['front-open'],
    person: null,
    from: 'southeast',
    building,
  };
  const idsOf = (answers: HouseAnswersInput) =>
    houseFindingsOf(answers, SOURCES).map((finding) => finding.id);

  it('답한 것만 풀이하고, 같은 쪽의 방은 묶는다', () => {
    const none = { ...input, from: null, building: null, places: {}, items: [] };
    expect(idsOf(none)).toEqual([]);
    expect(idsOf({ ...none, from: 'east' })).toEqual(['moved-kind']);
    const moved = houseFindingsOf(input, SOURCES).filter((item) => item.area === 'moved');
    expect(moved.map((item) => item.title)).toEqual([
      '밝은 기운을 안고 들어온 집이에요',
      '현관이 조용히 가라앉히는 자리에 있어요',
      '안방·부엌이 맑고 밝게 여는 자리에 있어요',
    ]);
  });

  it('집 둘레가 모양에 맞으면 점수가 오르고, 안내만 하는 풀이는 종합에 들지 않는다', () => {
    const shapeScore = (items: HouseAnswersInput['items']) =>
      houseFindingsOf({ ...input, items }, SOURCES).find((item) => item.id === 'star-shape')?.score;
    expect([shapeScore([]), shapeScore(['front-open']), shapeScore(['front-blocked'])]).toEqual([
      76, 84, 68,
    ]);
    const notice = houseFindingsOf(input, SOURCES).filter((item) => item.weight === 0);
    expect(notice.map((item) => item.id)).toEqual(['moved-kind']);
    expect(houseScoreOf([...notice, ...notice, ...notice])).toBeNull();
  });

  it('별을 놓는 셈은 여덟 방향에 서로 다른 별 여덟을 둔다', () => {
    for (let center = 1; center <= 9; center += 1) {
      for (const forward of [true, false]) {
        const cells = Object.values(starsFrom(center, forward));
        expect(new Set([...cells, center]).size).toBe(9);
      }
    }
  });

  it('해 볼 일에 빈칸이 남지 않는다', () => {
    for (let degree = 0; degree < 360; degree += 3) {
      for (let period = 1; period <= 9; period += 1) {
        const at = { ...input, building: { ...building, degree, period } };
        for (const { tip } of houseFindingsOf(at, SOURCES)) expect(tip ?? '').not.toContain('{');
      }
    }
  });
});
