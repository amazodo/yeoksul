/**
 * 기문둔갑의 판 (T19.1, FR-QM-02): 국과 시에서 땅 판, 하늘 판, 문, 별, 신을 여덟 쪽에 편다.
 * 별과 문은 여덟 쪽을 고리로 삼아 함께 돌고(轉盤), 가운데는 곤(남서)에 붙인다. 『遁甲演義』 卷一·卷二의 예제로 확인했다.
 */
import type {
  HouseDirection,
  QimenDoorRow,
  QimenHourRow,
  QimenPairRow,
  QimenPurposeRow,
  QimenSpiritRow,
  QimenStarRow,
  QimenTermRow,
  QimenWonderRow,
  Stem,
} from '@yeoksul/knowledge';

import { xunOf, type Ganji } from '../ganji';
import { itemAt, positiveModulo } from '../util/math';
import type { QimenBureau } from './bureau';

/** 방향 고르기의 표 */
export interface QimenTables {
  readonly terms: readonly QimenTermRow[];
  readonly doors: readonly QimenDoorRow[];
  readonly stars: readonly QimenStarRow[];
  readonly spirits: readonly QimenSpiritRow[];
  readonly wonders: readonly QimenWonderRow[];
  readonly pairs: readonly QimenPairRow[];
  readonly hours: readonly QimenHourRow[];
  readonly purposes: readonly QimenPurposeRow[];
}

/** 여덟 쪽의 고리: 북쪽부터 시계 방향. 낙서의 수와 방향의 짝이다 */
const RING: readonly { readonly palace: number; readonly direction: HouseDirection }[] = [
  { palace: 1, direction: 'north' },
  { palace: 8, direction: 'northeast' },
  { palace: 3, direction: 'east' },
  { palace: 4, direction: 'southeast' },
  { palace: 9, direction: 'south' },
  { palace: 2, direction: 'southwest' },
  { palace: 7, direction: 'west' },
  { palace: 6, direction: 'northwest' },
];
/** 땅 판에 놓는 차례: 여섯 의와 세 기 */
const GROUND_STEMS: readonly Stem[] = ['戊', '己', '庚', '辛', '壬', '癸', '丁', '丙', '乙'];
const PALACE_COUNT = 9;
/** 가운데 자리와 가운데가 붙는 자리 */
const CENTER_PALACE = 5;
const CENTER_HOST = 2;
/** 순 하나는 간지 열 개 */
const XUN_LENGTH = 10;

/** 한쪽의 자리 */
export interface QimenPalace {
  readonly direction: HouseDirection;
  readonly palace: number;
  readonly door: QimenDoorRow;
  /** 별. 天芮가 온 자리에는 天禽이 함께 있다 */
  readonly stars: readonly QimenStarRow[];
  readonly spirit: QimenSpiritRow;
  /** 하늘 판의 천간. 가운데에서 붙은 천간이 있으면 둘이다 */
  readonly sky: readonly Stem[];
  readonly ground: readonly Stem[];
}

/** 시 하나의 판 */
export interface QimenPlate {
  /** 북쪽부터 시계 방향 */
  readonly palaces: readonly QimenPalace[];
  /** 별과 문이 본디 자리에서 돈 칸 수 (0이면 제자리, 4면 맞은편) */
  readonly starTurn: number;
  readonly doorTurn: number;
}

/** 1~9 안에서 돌린다 */
function wrapPalace(value: number): number {
  return positiveModulo(value - 1, PALACE_COUNT) + 1;
}

/** 고리의 몇째 칸인지. 가운데는 붙은 자리로 본다 */
function ringIndexOf(palace: number): number {
  const seat = palace === CENTER_PALACE ? CENTER_HOST : palace;
  return RING.findIndex((item) => item.palace === seat);
}

/** 땅 판에서 천간이 놓인 자리 */
function groundPalaceOf(stem: Stem, { forward, number }: QimenBureau): number {
  const steps = GROUND_STEMS.indexOf(stem);
  return wrapPalace(number + (forward ? steps : -steps));
}

/** 고리의 칸에 놓인 땅 판의 천간. 곤에는 가운데의 천간이 함께 있다 */
function groundStemsAt(index: number, bureau: QimenBureau): readonly Stem[] {
  const { palace } = itemAt(RING, positiveModulo(index, RING.length));
  const seats = palace === CENTER_HOST ? [palace, CENTER_PALACE] : [palace];
  return seats.map((seat) =>
    itemAt(
      GROUND_STEMS.filter((stem) => groundPalaceOf(stem, bureau) === seat),
      0,
    ),
  );
}

/** 고리의 칸이 본디 자리인 문과 별 */
function homeAt<T extends { readonly palace: number }>(rows: readonly T[], index: number): T[] {
  const { palace } = itemAt(RING, positiveModulo(index, RING.length));
  const seats = palace === CENTER_HOST ? [palace, CENTER_PALACE] : [palace];
  return rows.filter((row) => seats.includes(row.palace));
}

/** 별·문·신이 돈 칸 수 */
function turnsOf(
  bureau: QimenBureau,
  hour: Ganji,
): Pick<QimenPlate, 'starTurn' | 'doorTurn'> & { readonly lead: number } {
  const { head } = xunOf(hour);
  const headPalace = groundPalaceOf(itemAt(GROUND_STEMS, head.index / XUN_LENGTH), bureau);
  const home = ringIndexOf(headPalace);
  // 甲은 순의 머리 자리에 숨어 있다
  const lead = hour.stem === '甲' ? home : ringIndexOf(groundPalaceOf(hour.stem, bureau));
  const steps = hour.index - head.index;
  const doorSeat = wrapPalace(headPalace + (bureau.forward ? steps : -steps));
  return {
    lead,
    starTurn: positiveModulo(lead - home, RING.length),
    doorTurn: positiveModulo(ringIndexOf(doorSeat) - home, RING.length),
  };
}

/** 국과 시의 판 */
export function qimenPlateOf(bureau: QimenBureau, hour: Ganji, tables: QimenTables): QimenPlate {
  const { lead, starTurn, doorTurn } = turnsOf(bureau, hour);
  const palaces = RING.map(({ palace, direction }, index) => {
    const fromLead = bureau.forward ? index - lead : lead - index;
    return {
      direction,
      palace,
      door: itemAt(homeAt(tables.doors, index - doorTurn), 0),
      stars: homeAt(tables.stars, index - starTurn),
      spirit: itemAt(tables.spirits, positiveModulo(fromLead, RING.length)),
      sky: groundStemsAt(index - starTurn, bureau),
      ground: groundStemsAt(index, bureau),
    };
  });
  return { palaces, starTurn, doorTurn };
}
