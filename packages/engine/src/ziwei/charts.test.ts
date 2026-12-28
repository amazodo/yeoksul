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
import { itemAt } from '../util/math';
import { ziweiChartOf, type ZiweiChart, type ZiweiTables } from './chart';

const CHARTS_CSV = join(import.meta.dirname, '../../../../data/reference/ziwei-charts/charts.csv');
const TABLES: ZiweiTables = {
  palaces: getZiweiRows('ziwei-palaces'),
  stars: getZiweiRows('ziwei-stars'),
  yearStems: getZiweiRows('ziwei-year-stems'),
  nayin: getZiweiRows('nayin'),
};
/** 윤달을 앞뒤로 나누는 날 (iztro는 15일까지를 그달, 16일부터를 다음 달로 센다) */
const LEAP_SPLIT_DAY = 15;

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
}

/** 자료를 읽는다 */
function readRows(): ChartRow[] {
  const [, ...lines] = readFileSync(CHARTS_CSV, 'utf8').trim().split('\n');
  return lines.map((line) => {
    const [id = '', birth = '', lunar = '', life = '', body = '', , stars = '', transforms = ''] =
      line.trim().split(',');
    const [date = '', time = ''] = birth.split('T');
    const [year = 0, month = 0, day = 0] = date.split('-').map(Number);
    const hour = Number(time.split(':')[0]);
    return { id, solar: { year, month, day }, hour, lunar, life, body, stars, transforms };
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
  it('까닭을 아는 것 말고는 별 스물넷과 네 변화, 명궁과 신궁이 모두 같다', () => {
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
});
