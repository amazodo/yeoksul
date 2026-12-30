/**
 * 방향 하나의 풀이 (T19.1, FR-QM-03): 점수를 셈한 까닭을 좋은 점과 살필 점으로 나눠 쉬운 말로 적는다.
 */
import {
  FORTUNE_GRADE_FLOORS,
  type FortuneGrade,
  type FortuneScore,
  type QimenHourReading,
  type QimenReading,
} from '@yeoksul/engine';
import { HOUSE_DIRECTIONS, type HouseDirection } from '@yeoksul/knowledge';

import { DIRECTION_NAMES } from '@/features/fortune/hour-and-way';

/** 좋은 문이 자리에 눌렸을 때의 말 */
const PRESSED_TEXT = '좋은 힘이 반쯤만 나오는 자리라 바라는 것을 조금 낮춰 잡으세요.';
/** 고리에서 맞은편까지의 칸 수. 맞은편으로 돌아가라고는 하지 않는다 */
const OPPOSITE_STEPS = 4;

/** 가장 좋은 쪽을 말하는 제목 */
const BEST_HEADLINES: Readonly<Record<FortuneGrade, string>> = {
  great: '으로 나서 보세요',
  good: '으로 나서 보세요',
  even: '이 그나마 나아요',
  bad: '이 그나마 나아요',
  terrible: '이 그나마 나아요',
};
/** 가려는 쪽을 말하는 제목 */
const TARGET_HEADLINES: Readonly<Record<FortuneGrade, string>> = {
  great: '이 아주 좋아요',
  good: '이 잘 맞아요',
  even: '은 무난해요',
  bad: '은 힘이 덜 실리는 때예요',
  terrible: '은 힘이 덜 실리는 때예요',
};

/** 방향 하나의 풀이 */
export interface WayReading {
  readonly direction: HouseDirection;
  readonly name: string;
  /** 문의 쉬운 이름: '열린 문' */
  readonly door: string;
  readonly result: FortuneScore;
  readonly lead: string;
  readonly goods: readonly string[];
  readonly cares: readonly string[];
}

/** 권할 만한 점수인지 */
export function isGoodWay({ score }: Pick<FortuneScore, 'score'>): boolean {
  return score >= FORTUNE_GRADE_FLOORS.good;
}

/** 참인 것만 남긴다 */
function textsOf(lines: readonly (string | false | undefined)[]): string[] {
  return lines.filter((line): line is string => typeof line === 'string');
}

/** 방향 하나의 풀이. 겹친 모양이 나쁘면 세 기의 좋은 말은 하지 않는다 */
export function wayReadingOf(reading: QimenReading, hour: QimenHourReading): WayReading {
  const { place, matched, pressed, wonders, pair, score, grade } = reading;
  const { door, spirit } = place;
  const isPairGood = pair !== null && pair.score > 0;
  const isPairBad = pair !== null && pair.score < 0;
  return {
    direction: place.direction,
    name: DIRECTION_NAMES[place.direction],
    door: door.plain,
    result: { score, grade },
    lead: matched ? hour.purpose.text : door.text,
    goods: textsOf([
      isPairGood && pair.text,
      !isPairBad && wonders[0]?.text,
      spirit.score > 0 && spirit.text,
    ]),
    cares: textsOf([
      pressed && door.good && PRESSED_TEXT,
      isPairBad && pair.text,
      spirit.score < 0 && spirit.text,
    ]),
  };
}

/** 나머지 쪽의 짧은 풀이. 좋은 쪽만 좋은 점을 말하고, 아닌 쪽은 살필 점만 말한다 */
export function waySummaryOf({ lead, goods, cares, result }: WayReading): string {
  const [good] = isGoodWay(result) ? goods : [];
  const [care] = cares;
  return textsOf([lead, good, care]).join(' ');
}

/** 큰 제목 */
export function wayHeadlineOf({ name, result }: WayReading, isTarget: boolean): string {
  return isTarget
    ? `가려는 ${name}${TARGET_HEADLINES[result.grade]}`
    : `${name}${BEST_HEADLINES[result.grade]}`;
}

/** 두 방향이 고리에서 떨어진 칸 수 */
function stepsBetween(from: HouseDirection, to: HouseDirection): number {
  const gap = Math.abs(HOUSE_DIRECTIONS.indexOf(from) - HOUSE_DIRECTIONS.indexOf(to));
  return Math.min(gap, HOUSE_DIRECTIONS.length - gap);
}

/** 가려는 쪽이 아쉬울 때: 가장 가까운 좋은 쪽으로 먼저 나섰다가 가는 길 */
export function detourOf(target: WayReading, ways: readonly WayReading[]): string | null {
  const near = ways
    .filter(({ result }) => isGoodWay(result))
    .map((way) => ({ way, steps: stepsBetween(way.direction, target.direction) }))
    .filter(({ steps }) => steps < OPPOSITE_STEPS)
    .sort((a, b) => a.steps - b.steps)[0];
  if (near === undefined) return null;
  return `문을 나서면 ${near.way.name}으로 먼저 조금 걸은 다음 ${target.name}으로 가세요. 첫걸음을 좋은 쪽으로 떼는 방법이에요.`;
}
