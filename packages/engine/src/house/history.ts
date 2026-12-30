/**
 * 집의 내력으로 본 풀이 (T15.4, FR-HS-10): 이사 온 쪽으로 정한 양·음의 집, 지은 때와 앉은 방향의 별.
 * 문장과 점수는 표에서 온다.
 */
import type {
  HouseDirection,
  HouseItem,
  HouseKindRow,
  HouseSideRow,
  HouseStarShapeRow,
} from '@yeoksul/knowledge';

import type { HouseAnswersInput, HouseFinding, HousePlace } from './assess';
import { directionRowOf, type HouseTables } from './directions';
import {
  directionOfStar,
  flyingChartOf,
  houseSpanOf,
  starShapeOf,
  starTimeOf,
  type FlyingChart,
} from './flying';

/** 지은 때와 앉은 방향 */
export interface HouseBuilding {
  /** 집 앞이 보는 각도 (정북 0도, 시계 방향) */
  readonly degree: number;
  /** 지은 때의 운과 그 운이 시작한 해 */
  readonly period: number;
  readonly periodStart: number;
  /** 지금의 운과 올해 */
  readonly nowPeriod: number;
  readonly thisYear: number;
}

/** 방향의 풀이는 공간의 점보다 두 배로 센다 */
const HISTORY_WEIGHT = 2;
/** 안내만 하는 풀이의 점수. 무게가 0이라 종합에 들지 않는다 */
const NOTICE_SCORE = 60;
/** 집 둘레의 모습이 집의 모양과 맞거나 어긋날 때 더하고 빼는 점수 */
const LAND_STEP = 8;

/** 이 풀이에서 보는 방 */
const ROOMS: readonly (readonly [HousePlace, string])[] = [
  ['door', '현관'],
  ['bedroom', '안방'],
  ['kitchen', '부엌'],
];

/** 이사 온 쪽으로 정한 집 */
export function houseKindOf(from: HouseDirection, tables: HouseTables): HouseKindRow {
  const row = tables.kinds.find((item) => item.from.includes(from));
  if (row === undefined) throw new Error(`집의 음양 표에 없습니다: ${from}`);
  return row;
}

/** 그 집에서 한 쪽의 쓰임 */
export function houseSideOf(
  kind: HouseKindRow['id'],
  direction: HouseDirection,
  tables: HouseTables,
): HouseSideRow {
  const row = tables.sides.find((item) => item[kind] === direction);
  if (row === undefined) throw new Error(`여덟 쪽의 쓰임 표에 없습니다: ${kind} ${direction}`);
  return row;
}

/** 이름 여럿에 '이/가'를 붙인다. 방 이름은 모두 받침이 있다 */
function roomsSubject(names: readonly string[]): string {
  return `${names.join('·')}이`;
}

/** 집의 음양 풀이. 안내만 하므로 종합 점수에 들지 않는다 */
function kindFindingOf({ title, text, strong }: HouseKindRow): HouseFinding {
  return {
    id: 'moved-kind',
    area: 'moved',
    title,
    text: `${text} ${strong}가 힘이 모이는 쪽이에요. 이쪽 방을 넓게 쓰고 자주 머물수록 집이 살아나고, 맞은편은 낮고 깨끗하게만 두면 충분해요.`,
    tip: null,
    score: NOTICE_SCORE,
    weight: 0,
  };
}

/** 한 쪽의 쓰임과 거기에 있는 방들 */
function sideFindingOf(side: HouseSideRow, rooms: readonly string[]): HouseFinding {
  const { id, title, text, tip = null, score } = side;
  return {
    id: `moved-${id}`,
    area: 'moved',
    title: `${roomsSubject(rooms)} ${title}에 있어요`,
    text,
    tip,
    score,
    weight: HISTORY_WEIGHT,
  };
}

/** 이사 온 쪽으로 본 풀이: 집의 음양과 방마다의 쓰임. 같은 쪽에 있는 방은 묶는다 */
export function movedFindingsOf(input: HouseAnswersInput, tables: HouseTables): HouseFinding[] {
  if (input.from === null) return [];
  const kind = houseKindOf(input.from, tables);
  const rooms = ROOMS.flatMap(([place, name]) => {
    const direction = input.places[place];
    return direction === undefined ? [] : [{ name, side: houseSideOf(kind.id, direction, tables) }];
  });
  const sides = [...new Set(rooms.map((room) => room.side))];
  return [
    kindFindingOf(kind),
    ...sides.map((side) => {
      const names = rooms.filter((room) => room.side === side).map((room) => room.name);
      return sideFindingOf(side, names);
    }),
  ];
}

/** 지은 때와 앉은 방향의 별. 각도나 때를 모르면 null */
export function houseChartOf(input: HouseAnswersInput, tables: HouseTables): FlyingChart | null {
  if (input.building === null) return null;
  return flyingChartOf(input.building.degree, input.building.period, tables.mountains);
}

/** 앞뒤의 지세를 답한 것에서 읽는다 */
const LAND_ITEMS: Readonly<Record<'front' | 'back', Readonly<Record<'open' | 'high', HouseItem>>>> =
  {
    front: { open: 'front-open', high: 'front-blocked' },
    back: { open: 'back-empty', high: 'back-firm' },
  };

/** 집 둘레가 집의 모양과 맞는 만큼: 맞으면 1, 어긋나면 -1을 더한다 */
function landFitOf(shape: HouseStarShapeRow, items: readonly HouseItem[]): number {
  return (['front', 'back'] as const).reduce((sum, place) => {
    const wanted = shape[place];
    if (wanted === undefined) return sum;
    const other = wanted === 'open' ? 'high' : 'open';
    if (items.includes(LAND_ITEMS[place][wanted])) return sum + 1;
    return items.includes(LAND_ITEMS[place][other]) ? sum - 1 : sum;
  }, 0);
}

/** 집 둘레의 한마디 */
function landTextOf(fit: number): string {
  if (fit > 0) return ' 집 둘레의 모습도 여기에 맞아서 힘이 그대로 살아요.';
  return fit < 0 ? ' 지금 집 둘레의 모습은 여기와 조금 달라서 힘이 덜 실려요.' : '';
}

/** 타고난 기운이 이어지는 때의 한마디 */
function spanTextOf(chart: FlyingChart, { periodStart, thisYear }: HouseBuilding): string {
  const last = periodStart + houseSpanOf(chart) - 1;
  return last >= thisYear
    ? ` 이 집이 타고난 기운은 ${String(last)}년까지 이어지는 것으로 봐요.`
    : ` 이 집이 타고난 기운은 ${String(last)}년에 한 바퀴를 마쳤어요. 크게 고치면 그때부터 새 기운으로 셈해요.`;
}

/** 집의 모양 풀이 */
function shapeFindingOf(
  chart: FlyingChart,
  input: HouseAnswersInput & { readonly building: HouseBuilding },
  tables: HouseTables,
): HouseFinding {
  const shape = starShapeOf(chart, tables.shapes);
  const fit = landFitOf(shape, input.items);
  return {
    id: 'star-shape',
    area: 'stars',
    title: shape.title,
    text: `${shape.text}${landTextOf(fit)}${spanTextOf(chart, input.building)}`,
    tip: shape.use,
    score: shape.score + Math.sign(fit) * LAND_STEP,
    weight: HISTORY_WEIGHT,
  };
}

/** 해 볼 일의 빈칸에 한창인 쪽을 넣는다. 한창인 별이 가운데 들었으면 집 한가운데를 말한다 */
function tipWithSide(
  tip: string | undefined,
  direction: HouseDirection | null,
  tables: HouseTables,
): string | null {
  if (tip === undefined) return null;
  const side = direction === null ? '집 한가운데' : `${directionRowOf(direction, tables).korean}쪽`;
  return tip.replace('{side}', side);
}

/** 지은 때와 앉은 방향으로 본 풀이: 집의 모양, 현관의 재물, 안방의 사람 */
export function starFindingsOf(input: HouseAnswersInput, tables: HouseTables): HouseFinding[] {
  const chart = houseChartOf(input, tables);
  const { building, places } = input;
  if (chart === null || building === null) return [];
  const { nowPeriod } = building;
  const common = { area: 'stars', weight: HISTORY_WEIGHT } as const;
  const findings = [shapeFindingOf(chart, { ...input, building }, tables)];
  if (places.door !== undefined) {
    const row = starTimeOf(chart.money[places.door], nowPeriod, tables.times);
    const tip = tipWithSide(row.doorTip, directionOfStar(nowPeriod, chart.money), tables);
    const { door: title, doorText: text, score } = row;
    findings.push({ ...common, id: 'star-door', title, text, tip, score });
  }
  if (places.bedroom !== undefined) {
    const row = starTimeOf(chart.person[places.bedroom], nowPeriod, tables.times);
    const tip = tipWithSide(row.bedroomTip, directionOfStar(nowPeriod, chart.person), tables);
    const { bedroom: title, bedroomText: text, score } = row;
    findings.push({ ...common, id: 'star-bedroom', title, text, tip, score });
  }
  return findings;
}
