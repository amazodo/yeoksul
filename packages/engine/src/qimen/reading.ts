/**
 * 방향의 풀이 (T19.1, FR-QM-03·04): 할 일에 견줘 여덟 쪽에 점수를 매기고, 한 날의 때를 견준다.
 * 문이 뼈대이고 세 기·신·별·겹친 천간·때가 더하고 뺀다. 점수의 크기는 이 서비스가 정한 기준이다.
 */
import {
  type Branch,
  type FiveElement,
  type QimenHour,
  type QimenHourRow,
  type QimenPairRow,
  type QimenPurpose,
  type QimenPurposeRow,
  type QimenWonderRow,
  STEMS,
} from '@yeoksul/knowledge';

import { fortuneScoreOf, type FortuneScore } from '../fortune';
import { controlledElement, type Ganji } from '../ganji';
import type { CalendarDate } from '../types';
import { itemAt, positiveModulo } from '../util/math';
import { qimenBureauOf, type QimenHourBureau } from './bureau';
import { qimenPlateOf, type QimenPalace, type QimenPlate, type QimenTables } from './plate';

/** 할 일에 맞는 문의 점수. 문이 본디 얼마나 좋은지보다 앞선다 */
const MATCH_SCORE = 84;
/** 좋은 문이지만 할 일의 문이 아닐 때 빼는 점수 */
const OTHER_DOOR_LOSS = 8;
/** 문이 자리를 이겨 힘을 못 쓸 때 (門迫) */
const PRESSED_SCORES = { good: -12, other: -6 } as const;
/** 별과 문 가운데 하나만 제자리이거나 맞은편일 때는 절반만 센다 */
const HALF = 2;
/** 고리에서 맞은편까지의 칸 수 */
const OPPOSITE_TURN = 4;
/** 시의 천간이 날의 천간을 같은 음양으로 이기는 사이 */
const CLASH_STEPS = 6;
/** 시의 천간이 묘에 드는 다섯 시 */
const TOMB_HOURS: readonly string[] = ['戊戌', '壬辰', '丙戌', '癸未', '丁丑'];
/** 자리의 오행 */
const PALACE_ELEMENTS: Readonly<Record<number, FiveElement>> = {
  1: 'water',
  2: 'earth',
  3: 'wood',
  4: 'wood',
  6: 'metal',
  7: 'metal',
  8: 'earth',
  9: 'fire',
};

/** 때 전체에 걸리는 것 하나와 실제로 빼는 점수 */
export interface QimenHourFinding {
  readonly row: QimenHourRow;
  readonly score: number;
}

/** 한쪽의 풀이 */
export interface QimenReading extends FortuneScore {
  readonly place: QimenPalace;
  /** 할 일에 맞는 문이 온 쪽인지 */
  readonly matched: boolean;
  readonly wonders: readonly QimenWonderRow[];
  readonly pair: QimenPairRow | null;
  /** 문이 자리에 눌렸는지 */
  readonly pressed: boolean;
}

/** 시 하나의 풀이. readings는 좋은 차례다 */
export interface QimenHourReading {
  readonly branch: Branch;
  readonly bureau: QimenHourBureau;
  readonly purpose: QimenPurposeRow;
  readonly hours: readonly QimenHourFinding[];
  readonly readings: readonly QimenReading[];
}

/** 때 전체에 걸리는 것 */
export function qimenHoursOf(
  day: Ganji,
  hour: Ganji,
  { starTurn, doorTurn }: Pick<QimenPlate, 'starTurn' | 'doorTurn'>,
  rows: readonly QimenHourRow[],
): readonly QimenHourFinding[] {
  const turned = (turn: number): number =>
    [starTurn, doorTurn].filter((item) => item === turn).length / HALF;
  const steps = positiveModulo(STEMS.indexOf(hour.stem) - STEMS.indexOf(day.stem), STEMS.length);
  const shares: Readonly<Record<QimenHour, number>> = {
    still: turned(0),
    turned: turned(OPPOSITE_TURN),
    clash: steps === CLASH_STEPS ? 1 : 0,
    tomb: TOMB_HOURS.includes(`${hour.stem}${hour.branch}`) ? 1 : 0,
  };
  return rows
    .filter(({ id }) => shares[id] > 0)
    .map((row) => ({ row, score: row.score * shares[row.id] }));
}

/** 하늘 판에 온 세 기. 힘을 못 쓰는 자리의 것은 뺀다 */
function wondersAt(place: QimenPalace, rows: readonly QimenWonderRow[]): readonly QimenWonderRow[] {
  return rows.filter(
    ({ stem, tombs }) => place.sky.includes(stem) && !tombs.includes(place.palace),
  );
}

/** 겹친 천간의 모양. 여럿이면 가장 센 것 하나 */
function pairAt(place: QimenPalace, rows: readonly QimenPairRow[]): QimenPairRow | null {
  const held = rows.filter(
    ({ sky, ground }) =>
      place.sky.includes(sky) && place.ground.some((stem) => ground.includes(stem)),
  );
  return [...held].sort((a, b) => Math.abs(b.score) - Math.abs(a.score))[0] ?? null;
}

/** 문의 점수 */
function doorScoreOf({ door }: QimenPalace, matched: boolean, pressed: boolean): number {
  const base = matched ? MATCH_SCORE : door.good ? door.score - OTHER_DOOR_LOSS : door.score;
  if (!pressed) return base;
  return base + (door.good ? PRESSED_SCORES.good : PRESSED_SCORES.other);
}

/** 별의 점수. 둘이 함께 온 자리는 가운데를 센다 */
function starScoreOf({ stars }: QimenPalace): number {
  return stars.reduce((sum, { score }) => sum + score, 0) / stars.length;
}

/** 한쪽의 풀이 */
function readingOf(
  place: QimenPalace,
  purpose: QimenPurposeRow,
  hourScore: number,
  tables: QimenTables,
): QimenReading {
  const matched = place.door.id === purpose.door;
  const pressed = controlledElement(place.door.element) === PALACE_ELEMENTS[place.palace];
  const wonders = wondersAt(place, tables.wonders);
  const pair = pairAt(place, tables.pairs);
  const value =
    doorScoreOf(place, matched, pressed) +
    starScoreOf(place) +
    place.spirit.score +
    (wonders[0]?.score ?? 0) +
    (pair?.score ?? 0) +
    hourScore;
  return { place, matched, pressed, wonders, pair, ...fortuneScoreOf(value) };
}

/** 어느 날 어느 시의 풀이 */
export function qimenHourReading(
  date: CalendarDate,
  branch: Branch,
  purposeId: QimenPurpose,
  tables: QimenTables,
): QimenHourReading {
  const bureau = qimenBureauOf(date, branch, tables.terms);
  const plate = qimenPlateOf(bureau, bureau.hour, tables);
  const hours = qimenHoursOf(bureau.day, bureau.hour, plate, tables.hours);
  const purpose = itemAt(
    tables.purposes.filter(({ id }) => id === purposeId),
    0,
  );
  const hourScore = hours.reduce((sum, { score }) => sum + score, 0);
  const readings = plate.palaces
    .map((place) => readingOf(place, purpose, hourScore, tables))
    .sort((a, b) => b.score - a.score);
  return { branch, bureau, purpose, hours, readings };
}
