/**
 * 다른 프로그램(iztro)이 세운 명반 120개와 견준다 (T14.5, data/reference/ziwei-charts).
 * 다른 곳은 까닭을 아는 것뿐이어야 한다.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { BRANCHES } from '@yeoksul/knowledge';
import { getZiweiRows } from '@yeoksul/knowledge/ziwei';
import { describe, expect, it } from 'vitest';

import { solarToLunar } from '../calendar/lunar';
import { yearPillarOf } from '../pillars/four-pillars';
import type { Sex } from '../types/input';
import { itemAt } from '../util/math';
import { ziweiChartOf, type ZiweiChart, type ZiweiTables } from './chart';
import { ziweiDecades } from './limits';

const CHARTS_CSV = join(import.meta.dirname, '../../../../data/reference/ziwei-charts/charts.csv');
const TABLES: ZiweiTables = {
  palaces: getZiweiRows('ziwei-palaces'),
  stars: getZiweiRows('ziwei-stars'),
  yearStems: getZiweiRows('ziwei-year-stems'),
  yearBranches: getZiweiRows('ziwei-year-branches'),
  nayin: getZiweiRows('nayin'),
};
/** 윤달을 앞뒤로 나누는 날 (iztro는 15일까지를 그달, 16일부터를 다음 달로 센다) */
const LEAP_SPLIT_DAY = 15;

/** 별 다음의 칸: 사화, 성별, 대한, 밝기 */
const FIRST_LATE_CELL = 7;
const LIGHTS = getZiweiRows('ziwei-lights');

/** 자료의 한 줄 */
interface ChartRow {
  readonly id: string;
  readonly solar: { readonly year: number; readonly month: number; readonly day: number };
  readonly hour: number;
  readonly lunar: string;
  readonly life: string;
  readonly body: string;
  readonly stars: string;
  readonly transforms: string;
  readonly sex: Sex;
  readonly decades: string;
  readonly lights: string;
}

/** 자료를 읽는다 */
function readRows(): ChartRow[] {
  const [, ...lines] = readFileSync(CHARTS_CSV, 'utf8').trim().split('\n');
  return lines.map((line) => {
    const cells = line.trim().split(',');
    const [id = '', birth = '', lunar = '', life = '', body = '', , stars = ''] = cells;
    const [transforms = '', sex = '', decades = '', lights = ''] = cells.slice(FIRST_LATE_CELL);
    const [date = '', time = ''] = birth.split('T');
    const [year = 0, month = 0, day = 0] = date.split('-').map(Number);
    return {
      ...{ id, lunar, life, body, stars, transforms, decades, lights },
      solar: { year, month, day },
      hour: Number(time.split(':')[0]),
      sex: sex === 'male' ? 'male' : 'female',
    };
  });
}

/** 우리 엔진의 명반. 음력 자료 밖의 해는 null */
function chartOf({ solar, hour }: ChartRow): ZiweiChart | null {
  const lunar = solarToLunar(solar);
  if (!lunar.ok) return null;
  const { stem, branch } = yearPillarOf(lunar.value.year);
  const hourBranch = itemAt(BRANCHES, Math.floor((hour + 1) / 2) % BRANCHES.length);
  return ziweiChartOf(
    { yearStem: stem, yearBranch: branch, hourBranch, lunar: lunar.value },
    TABLES,
  );
}

/** '1944-L04-08' 꼴의 음력 날짜 */
function lunarLabel({ birth: { lunar } }: ZiweiChart): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${String(lunar.year)}-${lunar.isLeapMonth ? 'L' : ''}${pad(lunar.month)}-${pad(lunar.day)}`;
}

/** 명반을 자료와 같은 글로 옮긴 것 */
function labelsOf({ palaces }: ZiweiChart) {
  const placed = palaces.flatMap(({ branch, stars }) =>
    stars.map(({ star, transform }) => ({ id: star.id, branch, transform })),
  );
  return {
    life: palaces[0]?.branch,
    body: palaces.find((item) => item.isBody)?.branch,
    stars: new Map(placed.map(({ id, branch }) => [id as string, branch as string])),
    transforms: placed
      .filter(({ transform }) => transform !== null)
      .map(({ id, transform }) => `${String(transform)}:${id}`)
      .sort()
      .join(' '),
  };
}

/** 다른 까닭의 갈래 */
function differenceOf(row: ChartRow, chart: ZiweiChart): string {
  if (lunarLabel(chart) !== row.lunar) return '음력 날짜가 다름';
  const ours = labelsOf(chart);
  const theirs = row.stars.split(' ').map((pair) => pair.split(':'));
  const moved = theirs.filter(([id = '', branch]) => ours.stars.get(id) !== branch);
  const { isLeapMonth, day } = chart.birth.lunar;
  if (isLeapMonth && day <= LEAP_SPLIT_DAY && ours.life !== row.life && ours.body !== row.body) {
    return '윤달 앞 보름: 명궁의 달';
  }
  const onlyHelpers = moved.length > 0 && moved.every(([id]) => id === 'jwabo' || id === 'ubil');
  if (isLeapMonth && day > LEAP_SPLIT_DAY && onlyHelpers) return '윤달 뒤 보름: 좌보와 우필의 달';
  if (moved.length > 0 || ours.life !== row.life || ours.body !== row.body) return '모름';
  const isSame = ours.transforms === row.transforms.split(' ').sort().join(' ');
  if (isSame) return '같음';
  return chart.birth.yearStem === '壬' ? '임년의 화과' : '모름';
}

describe('다른 프로그램의 명반과 견주기', () => {
  it('까닭을 아는 것 말고는 별 스물여덟과 네 변화, 명궁과 신궁이 모두 같다', () => {
    const counts: Record<string, number> = {};
    for (const row of readRows()) {
      const chart = chartOf(row);
      const kind = chart === null ? '음력 자료 밖의 해' : differenceOf(row, chart);
      counts[kind] = (counts[kind] ?? 0) + 1;
    }
    // 음력 날짜가 다른 셋은 한국과 중국의 음력이 다른 날이다: 1914년 6월의 초하루, 2012년과 2017년의 윤달
    expect(counts).toEqual({
      같음: 62,
      '윤달 앞 보름: 명궁의 달': 13,
      '윤달 뒤 보름: 좌보와 우필의 달': 7,
      '음력 날짜가 다름': 3,
      '임년의 화과': 3,
      '음력 자료 밖의 해': 32,
    });
  });

  it('대한이 시작하는 나이가 명궁이 같은 명반에서 모두 같다 (T14.6)', () => {
    let compared = 0;
    for (const row of readRows()) {
      const chart = chartOf(row);
      if (chart === null || chart.palaces[0]?.branch !== row.life) continue;
      const decades = ziweiDecades({ chart, sex: row.sex, tables: TABLES, lights: LIGHTS });
      const ages = BRANCHES.map(
        (branch) => decades.find(({ place }) => place.branch === branch)?.fromAge,
      );
      expect(ages.join(' '), row.id).toBe(row.decades);
      compared += 1;
    }
    expect(compared).toBeGreaterThan(70);
  });

  it('큰 별 열넷의 밝기가 자료와 모두 같고, 열두 자리의 값이 거의 다 견주어진다 (T14.6)', () => {
    const seen = new Set<string>();
    for (const row of readRows()) {
      const places = new Map(
        row.stars.split(' ').map((pair) => pair.split(':') as [string, string]),
      );
      for (const pair of row.lights.split(' ')) {
        const [star = '', light = ''] = pair.split(':');
        const branch = places.get(star) ?? '';
        const grades = LIGHTS.find(({ id }) => id === star)?.grades ?? '';
        expect(grades[BRANCHES.findIndex((item) => item === branch)], `${star} ${branch}`).toBe(
          light,
        );
        seen.add(`${star} ${branch}`);
      }
    }
    expect(seen.size).toBeGreaterThan(160);
  });
});
