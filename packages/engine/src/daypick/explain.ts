/**
 * 하루의 풀이 (T13.5, FR-DP-09): 그날이 그 일에 왜 좋은지, 무엇을 조심할지 말하듯 이어 쓴다.
 * 문장은 day-wishes·day-words·day-gods 표에서 고르고, 여기서는 차례와 잇는 말만 정한다.
 */
import type { DayActivity, DayActivityRow, DayItem, DayWordRow } from '@yeoksul/knowledge';

import { FORTUNE_GRADE_FLOORS } from '../fortune/score';
import { activityRowOf, type DaypickTables, type PickedDay } from './days';
import { guestDirections } from './directions';

/** 하루의 제목과 풀이 */
export interface DayExplanation {
  readonly headline: string;
  readonly text: string;
}

/** 풀어 쓰는 좋은 까닭의 수와 꺼리는 까닭의 수 */
const TOLD_GOOD_COUNT = 2;
const TOLD_AVOID_COUNT = 2;
/** 겹친 수를 부르는 말. 자리가 곧 수다 */
const COUNT_WORDS = ['', '한', '두', '세', '네', '다섯', '여섯'] as const;
const SUNDAY = 0;
const SATURDAY = 6;

/** '세 가지' */
function countText(count: number): string {
  return `${COUNT_WORDS[count] ?? '여러'} 가지`;
}

/** 까닭 하나를 부르는 말 */
function wordOf(item: DayItem, tables: DaypickTables): DayWordRow {
  const row = tables.words.find((word) => word.item === item);
  if (row === undefined) throw new Error(`까닭을 부르는 말이 없습니다: ${item}`);
  return row;
}

/** 좋은 까닭의 말. 많이 겹치면 그것부터 말한다 */
function goodSentences(day: PickedDay, activity: DayActivity, tables: DaypickTables): string[] {
  const { good } = day;
  const texts = good.slice(0, TOLD_GOOD_COUNT).map((item, index) => {
    const wish = tables.wishes.find((row) => row.activity === activity && row.item === item);
    if (wish === undefined) throw new Error(`좋은 까닭의 말이 없습니다: ${activity} ${item}`);
    return index === 0 ? wish.text : `게다가 ${wish.text}`;
  });
  return good.length > TOLD_GOOD_COUNT
    ? [`좋은 까닭이 ${countText(good.length)}나 겹쳤어요.`, ...texts]
    : texts;
}

/**
 * 꺼리는 까닭의 말. 좋은 까닭 뒤에 이어질 때는 '다만'으로 잇는다.
 * 몇 가지라고 세는 것은 다 말하지 못할 때뿐이다 (T18.9)
 */
function avoidSentences({ good, avoid }: PickedDay, tables: DaypickTables): string[] {
  const texts = avoid.slice(0, TOLD_AVOID_COUNT).map((item, index) => {
    const caution = wordOf(item, tables).caution ?? '';
    if (index > 0) return `또 ${caution}`;
    return good.length > 0 ? `다만 ${caution}` : caution;
  });
  return avoid.length > TOLD_AVOID_COUNT
    ? [...texts, `이 밖에도 꺼리는 까닭이 ${countText(avoid.length - TOLD_AVOID_COUNT)} 더 있어요.`]
    : texts;
}

/** 하루의 제목: 점수가 기운 쪽의 첫 까닭. 까닭이 없으면 건제의 이름 뜻 */
function headlineOf(day: PickedDay, score: number, tables: DaypickTables): string {
  const [good] = day.good;
  const [avoid] = day.avoid;
  const leansGood = score >= FORTUNE_GRADE_FLOORS.even;
  const item = (leansGood ? (good ?? avoid) : (avoid ?? good)) ?? day.officer.id;
  return wordOf(item, tables).headline;
}

/** 달력에서 오는 말: 그날의 별, 손 없는 날, 주말 */
function calendarSentences(
  day: PickedDay,
  activity: DayActivityRow,
  tables: DaypickTables,
): (string | undefined)[] {
  const isWeekend = day.weekday === SUNDAY || day.weekday === SATURDAY;
  return [
    day.god.text,
    day.sonless ? activity.sonless : undefined,
    day.guestInWay ? guestDirections(day, tables).row.text : undefined,
    isWeekend ? activity.weekend : undefined,
  ];
}

/** 까닭이 하나도 없는 날의 말 */
function plainSentences({ good, avoid, officer }: PickedDay): string[] {
  if (good.length + avoid.length > 0) return [];
  return ['크게 내세울 것도 꺼릴 것도 없는 무난한 날이에요.', officer.text];
}

/** 맺는 말: 꺼리는 까닭이 있는 날에만 */
function closingSentence(day: PickedDay, score: number, activity: DayActivityRow) {
  if (day.avoid.length === 0) return undefined;
  const isWorthwhile = score >= FORTUNE_GRADE_FLOORS.good;
  return isWorthwhile ? '그래도 좋은 까닭이 더 커서 써 볼 만해요.' : activity.careTip;
}

/** 그날이 그 일에 왜 좋은지, 무엇을 조심할지 */
export function explainDay(
  day: PickedDay,
  activityId: DayActivity,
  score: number,
  tables: DaypickTables,
): DayExplanation {
  const activity = activityRowOf(activityId, tables);
  const caution = avoidSentences(day, tables);
  const calendar = calendarSentences(day, activity, tables);
  const sentences = [
    ...goodSentences(day, activityId, tables),
    ...plainSentences(day),
    ...(day.good.length > 0 ? [...calendar, ...caution] : [...caution, ...calendar]),
    closingSentence(day, score, activity),
  ];
  return {
    headline: headlineOf(day, score, tables),
    text: sentences.filter((sentence) => sentence !== undefined).join(' '),
  };
}
