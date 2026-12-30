/**
 * 집의 내력 (T15.4, FR-HS-10): 지은 때와 집 앞의 나침반 숫자를 엔진에 넘길 모양으로 바꾸고, 별이 놓인 판을 만든다.
 */
import {
  flyingChartOf,
  housePeriodOf,
  mountainAt,
  periodStartOf,
  starTimeOf,
  type FlyingChart,
  type HouseBuilding,
} from '@yeoksul/engine';
import { HOUSE_DIRECTIONS, type HouseDirection } from '@yeoksul/knowledge';

import { PLATE_ORDER } from './plate-order';
import { HOUSE_TABLES } from './house-tables';
import type { HouseForm } from './house-view';

/** 한 운의 햇수와 고를 수 있는 운의 수 */
const PERIOD_YEARS = 20;
const PERIOD_CHOICES = 5;
/** 여덟 방향 사이의 각도 */
const DIRECTION_DEGREES = 45;
const FULL_CIRCLE = 360;

/** 지은 때의 고를 것 */
export interface BuiltChoice {
  readonly value: number;
  readonly label: string;
}

/** 지은 때: 지금의 운부터 거슬러 다섯 운 */
export function builtChoicesOf(thisYear: number): BuiltChoice[] {
  const start = periodStartOf(thisYear);
  return Array.from({ length: PERIOD_CHOICES }, (_, index) => {
    const value = start - index * PERIOD_YEARS;
    const last = value + PERIOD_YEARS - 1;
    return {
      value,
      label: index === 0 ? `${String(value)}년부터` : `${String(value)}~${String(last)}`,
    };
  });
}

/** 넣은 숫자. 비었거나 0~360이 아니면 null */
export function degreeFrom(text: string): number | null {
  const trimmed = text.trim();
  if (!/^\d{1,3}$/u.test(trimmed)) return null;
  const degree = Number(trimmed);
  return degree <= FULL_CIRCLE ? degree : null;
}

/** 집 앞의 각도. 숫자가 없으면 거실 창이 보는 쪽의 한가운데로 본다 */
function facingDegreeOf({ degree, places }: HouseForm): number | null {
  if (degree.trim() !== '') return degreeFrom(degree);
  if (places.window === undefined) return null;
  return HOUSE_DIRECTIONS.indexOf(places.window) * DIRECTION_DEGREES;
}

/** 지은 때와 앉은 방향. 하나라도 모르면 null */
export function houseBuildingOf(form: HouseForm, thisYear: number | null): HouseBuilding | null {
  const degree = facingDegreeOf(form);
  if (degree === null || form.builtFrom === null || thisYear === null) return null;
  return {
    degree,
    period: housePeriodOf(form.builtFrom),
    periodStart: form.builtFrom,
    nowPeriod: housePeriodOf(thisYear),
    thisYear,
  };
}

/** 방향의 이름 (북 → 북쪽) */
function sideName(direction: HouseDirection): string {
  const row = HOUSE_TABLES.directions.find((item) => item.id === direction);
  return `${row?.korean ?? ''}쪽`;
}

/** 넣은 숫자를 되짚는 말 */
export function facingNoteOf(form: HouseForm): string {
  const { degree, places } = form;
  if (degree.trim() === '') {
    return places.window === undefined
      ? '숫자를 모르면 위에서 거실 창이 보는 쪽만 골라도 돼요.'
      : `거실 창이 ${sideName(places.window)} 한가운데를 본다고 보고 셈해요. 숫자를 넣으면 더 정확해져요.`;
  }
  const value = degreeFrom(degree);
  if (value === null) return '0부터 360 사이의 숫자를 넣어 주세요.';
  const { mountain, isEdge } = mountainAt(value, HOUSE_TABLES.mountains);
  const read = `${String(value)}도는 ${sideName(mountain.direction)}이에요.`;
  return isEdge
    ? `${read} 자리와 자리의 경계에 가까우니, 한 번 더 재서 같은 숫자가 나오는지 봐 주세요.`
    : read;
}

/** 별이 놓인 판의 한 칸 */
export interface StarCell {
  readonly direction: HouseDirection;
  readonly label: string;
  /** 힘 있는 기운만: '재물 한창', '사람 오는 중' */
  readonly powers: readonly { readonly text: string; readonly isNow: boolean }[];
  /** 전문가 모드의 산성과 향성 */
  readonly numbers: string;
}

/** 별이 놓인 판 */
export interface StarPlate {
  readonly cells: readonly (StarCell | null)[];
  /** 전문가 모드에서 가운데에 적는 앉은 자리와 운 */
  readonly center: string;
}

/** 한 칸의 힘 있는 기운 */
function powersOf(chart: FlyingChart, direction: HouseDirection, nowPeriod: number) {
  return (
    [
      ['재물', chart.money[direction]],
      ['사람', chart.person[direction]],
    ] as const
  ).flatMap(([name, star]) => {
    const time = starTimeOf(star, nowPeriod, HOUSE_TABLES.times);
    const isStrong = time.id === 'now' || time.id === 'coming';
    return isStrong ? [{ text: `${name} ${time.korean}`, isNow: time.id === 'now' }] : [];
  });
}

/** 지은 때와 앉은 방향으로 놓은 별의 판. 모르면 null */
export function starPlateOf(form: HouseForm, thisYear: number | null): StarPlate | null {
  const building = houseBuildingOf(form, thisYear);
  if (building === null) return null;
  const chart = flyingChartOf(building.degree, building.period, HOUSE_TABLES.mountains);
  const { period, sitting, facing, person, money } = chart;
  return {
    center: `${String(period)}운 ${sitting.id}坐${facing.id}向`,
    cells: PLATE_ORDER.map((direction) =>
      direction === null
        ? null
        : {
            direction,
            label: sideName(direction),
            powers: powersOf(chart, direction, building.nowPeriod),
            numbers: `${String(person[direction])} · ${String(money[direction])}`,
          },
    ),
  };
}
