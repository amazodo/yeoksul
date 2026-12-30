/**
 * 집의 종합 풀이 (T15.5, FR-HS-06~09): 방향과 공간마다의 답을 풀이로 바꾸고, 함께 셈해 점수를 낸다.
 * 풀이의 문장은 표와 카드에서 온다. 점수는 이 서비스가 정한 기준이다.
 */
import {
  HOUSE_DIRECTIONS,
  type HouseArea,
  type HouseDirection,
  type HouseDirectionRow,
  type HouseItem,
  type HouseStarRow,
  type RuleCard,
} from '@yeoksul/knowledge';

import { fortuneScoreOf, type FortuneScore } from '../fortune';
import type { Sex } from '../types/input';
import { birthGuaOf, directionRowOf, houseStarOf, oppositeDirection } from './directions';
import type { HouseTables } from './directions';
import { movedFindingsOf, starFindingsOf, type HouseBuilding } from './history';
import { readHouseItem } from './reading';

/** 방향을 묻는 자리: 거실의 큰 창, 현관, 안방, 부엌, 머리 두는 쪽 */
export const HOUSE_PLACES = ['window', 'door', 'bedroom', 'kitchen', 'head'] as const;
export type HousePlace = (typeof HOUSE_PLACES)[number];

/** 집을 두고 답한 것 */
export interface HouseAnswersInput {
  readonly places: Readonly<Partial<Record<HousePlace, HouseDirection>>>;
  readonly items: readonly HouseItem[];
  /** 함께 볼 사람. 해는 입춘에 바뀌는 해 */
  readonly person: { readonly year: number; readonly sex: Sex } | null;
  /** 전에 살던 집이 있는 쪽 (T15.4) */
  readonly from: HouseDirection | null;
  /** 지은 때와 앉은 방향 (T15.4) */
  readonly building: HouseBuilding | null;
}

/** 풀이 하나 */
export interface HouseFinding {
  readonly id: string;
  readonly area: 'direction' | 'moved' | 'stars' | 'person' | HouseArea;
  readonly title: string;
  readonly text: string;
  readonly tip: string | null;
  readonly score: number;
  /** 종합 점수에서의 무게 */
  readonly weight: number;
}

/** 풀이에 쓰는 표와 카드 */
export interface HouseSources {
  readonly tables: HouseTables;
  readonly cards: readonly RuleCard[];
}

/** 공간마다의 점의 점수 */
export const HOUSE_ITEM_SCORES = { good: 85, care: 38 } as const;
/** 문·안방·부엌이 한 무리일 때와 섞일 때의 점수 */
export const HOUSE_GROUP_SCORES = { same: 88, mixed: 50 } as const;
/** 이 점수부터 좋은 점, 그 아래는 손볼 점 */
export const HOUSE_GOOD_FLOOR = 70;
export const HOUSE_CARE_CEILING = 50;
/** 종합 점수를 내는 데 필요한 풀이의 수 */
export const HOUSE_MIN_FINDINGS = 3;
/** 방향의 풀이는 공간의 점보다 두 배로 센다 */
const DIRECTION_WEIGHT = 2;

/** 무리의 이름 */
const GROUP_NAMES: Readonly<Record<HouseDirectionRow['group'], string>> = {
  east: '동사택',
  west: '서사택',
};

/** 방향 풀이의 공통 모양 */
function directionFinding(
  id: string,
  parts: Pick<HouseFinding, 'title' | 'text' | 'score'> & { readonly tip?: string | undefined },
  area: 'direction' | 'person' = 'direction',
): HouseFinding {
  const { title, text, score, tip } = parts;
  return { id, area, title, text, score, tip: tip ?? null, weight: DIRECTION_WEIGHT };
}

/** 거실 창이 보는 쪽의 풀이 */
function facingFindingsOf({ places }: HouseAnswersInput, tables: HouseTables): HouseFinding[] {
  if (places.window === undefined) return [];
  const row = directionRowOf(places.window, tables);
  return [
    directionFinding('facing', {
      title: row.facingTitle,
      text: row.facing,
      tip: row.facingTip,
      score: row.facingScore,
    }),
  ];
}

/** 현관과 방의 짝 풀이 */
function pairFindingsOf({ places }: HouseAnswersInput, tables: HouseTables): HouseFinding[] {
  const { door, bedroom, kitchen } = places;
  if (door === undefined) return [];
  const titleOf = (room: string, star: HouseStarRow) => `현관과 ${room}: ${star.meaning}`;
  const findings: HouseFinding[] = [];
  if (bedroom !== undefined) {
    const star = houseStarOf(door, bedroom, tables);
    const { bedroom: text, bedroomTip: tip, score } = star;
    findings.push(
      directionFinding('door-bedroom', { title: titleOf('안방', star), text, tip, score }),
    );
  }
  if (kitchen !== undefined) {
    const star = houseStarOf(door, kitchen, tables);
    const { kitchen: text, kitchenTip: tip, score } = star;
    findings.push(
      directionFinding('door-kitchen', { title: titleOf('부엌', star), text, tip, score }),
    );
  }
  return findings;
}

/** 문·안방·부엌이 한 무리인지 */
function groupFindingsOf({ places }: HouseAnswersInput, tables: HouseTables): HouseFinding[] {
  const { door, bedroom, kitchen } = places;
  if (door === undefined || bedroom === undefined || kitchen === undefined) return [];
  const groups = [door, bedroom, kitchen].map((id) => directionRowOf(id, tables).group);
  const [first = 'east'] = groups;
  const isSame = groups.every((group) => group === first);
  return [
    directionFinding('group', {
      title: isSame ? '세 자리가 한 무리예요' : '세 자리의 무리가 섞여 있어요',
      text: isSame
        ? `문과 안방, 부엌이 모두 ${GROUP_NAMES[first]} 쪽에 모여 있어요. 집에서 가장 중요한 세 자리가 서로 돕는 모양이라, 기운이 집 안에서 끊기지 않고 돌아요.`
        : '문과 안방, 부엌이 두 무리로 나뉘어 있어요. 흔한 배치이고, 서로 다른 기운이 섞여 가끔 엇박자가 나는 집으로 봐요. 어긋난 자리 하나만 챙겨도 한결 매끄러워져요.',
      score: isSame ? HOUSE_GROUP_SCORES.same : HOUSE_GROUP_SCORES.mixed,
    }),
  ];
}

/** 머리 두는 쪽의 풀이. 태어난 해를 알면 나의 괘에서 본 방향을 따른다 */
function headFindingsOf(input: HouseAnswersInput, tables: HouseTables): HouseFinding[] {
  const { head } = input.places;
  if (head === undefined) return [];
  const row = directionRowOf(head, tables);
  const title = `${row.korean}쪽으로 머리를 두고 자요`;
  if (input.person === null) {
    return [directionFinding('head', { title, text: row.head, score: row.headScore })];
  }
  const star = houseStarOf(birthGuaOf(input.person.year, input.person.sex), head, tables);
  const text = `${row.head} 나의 괘로 보면 ${star.person}`;
  return [directionFinding('head', { title, text, score: star.score })];
}

/** 나와 집의 맞음: 집이 등진 쪽의 무리와 나의 무리 */
function personHouseOf(gua: HouseDirectionRow, sitting: HouseDirectionRow): HouseFinding {
  const isSame = gua.group === sitting.group;
  return directionFinding(
    'person-house',
    {
      title: isSame ? '집과 내가 같은 무리예요' : '집과 내가 다른 무리예요',
      text: isSame
        ? `집은 ${GROUP_NAMES[sitting.group]}이고 나도 같은 쪽 사람이에요. 오래 지낼수록 편안하게 몸에 붙는 집으로 봐요.`
        : `집은 ${GROUP_NAMES[sitting.group]}인데 나는 반대쪽 사람이에요. 집이 나쁘다는 말이 아니라 적응하는 데 시간이 걸린다는 뜻이에요. 잠자리와 책상만 내 방향에 맞춰도 많이 편해져요.`,
      score: isSame ? HOUSE_GROUP_SCORES.same : HOUSE_GROUP_SCORES.mixed,
    },
    'person',
  );
}

/** 태어난 해로 본 풀이 (FR-HS-07) */
function personFindingsOf(input: HouseAnswersInput, tables: HouseTables): HouseFinding[] {
  const { person, places } = input;
  if (person === null) return [];
  const guaId = birthGuaOf(person.year, person.sex);
  const findings: HouseFinding[] = [];
  if (places.window !== undefined) {
    const sitting = oppositeDirection(places.window, HOUSE_DIRECTIONS);
    findings.push(personHouseOf(directionRowOf(guaId, tables), directionRowOf(sitting, tables)));
  }
  const rooms = [
    ['door', '현관이'],
    ['bedroom', '안방이'],
  ] as const;
  for (const [place, name] of rooms) {
    const direction = places[place];
    if (direction === undefined) continue;
    const { meaning, person: text, score } = houseStarOf(guaId, direction, tables);
    const title = `${name} 나에게는 ${meaning}의 자리예요`;
    findings.push(directionFinding(`person-${place}`, { title, text, score }, 'person'));
  }
  return findings;
}

/** 공간마다 고른 점의 풀이 */
function itemFindingsOf({ items }: HouseAnswersInput, cards: readonly RuleCard[]): HouseFinding[] {
  return items.map((item) => {
    const { cardId, area, title, text, remedy, isGood } = readHouseItem(cards, item);
    const score = isGood ? HOUSE_ITEM_SCORES.good : HOUSE_ITEM_SCORES.care;
    return { id: cardId, area, title, text, tip: remedy, score, weight: 1 };
  });
}

/** 답한 것의 풀이 모두 (방향, 집의 내력, 사람, 공간 차례) */
export function houseFindingsOf(input: HouseAnswersInput, sources: HouseSources): HouseFinding[] {
  const { tables, cards } = sources;
  return [
    ...facingFindingsOf(input, tables),
    ...pairFindingsOf(input, tables),
    ...groupFindingsOf(input, tables),
    ...headFindingsOf(input, tables),
    ...movedFindingsOf(input, tables),
    ...starFindingsOf(input, tables),
    ...personFindingsOf(input, tables),
    ...itemFindingsOf(input, cards),
  ];
}

/** 종합 점수: 풀이마다의 점수를 무게로 평균한다. 셈에 드는 풀이가 적으면 null */
export function houseScoreOf(findings: readonly HouseFinding[]): FortuneScore | null {
  if (findings.filter((item) => item.weight > 0).length < HOUSE_MIN_FINDINGS) return null;
  const weight = findings.reduce((sum, item) => sum + item.weight, 0);
  const total = findings.reduce((sum, item) => sum + item.score * item.weight, 0);
  return fortuneScoreOf(total / weight);
}
