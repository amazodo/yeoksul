/**
 * 방향 고르기 화면의 재료 (T19.1, FR-QM-01~06): 할 일과 날, 때, 가는 쪽을 받아 여덟 쪽의 판과 하루의 때를 만든다.
 * 고른 것은 이 화면에서만 쓰고 저장하거나 보내지 않는다.
 */
import {
  calendarDateOf,
  qimenHourReading,
  type FortuneGrade,
  type FortuneScore,
  type QimenHourReading,
} from '@yeoksul/engine';
import {
  HOUSE_DIRECTIONS,
  type Branch,
  type HouseDirection,
  type QimenPurpose,
} from '@yeoksul/knowledge';

import { DIRECTION_NAMES, hourRangeLabel, hourStartLabel } from '@/features/fortune/hour-and-way';
import type { ReferenceContent } from '@/features/fortune/reference-view';
import { PLATE_ORDER } from '@/features/house/plate-order';

import { SLOT_BRANCHES, type WaysNow } from './ways-now';
import { detourOf, isGoodWay, wayHeadlineOf, wayReadingOf, type WayReading } from './ways-reading';
import { WAYS_TABLES } from './ways-tables';

/** 가는 쪽: 아직 모르거나 여덟 방향 가운데 하나 */
export type WayTarget = HouseDirection | 'unknown';

/** 고른 것 */
export interface WaysForm {
  readonly purpose: QimenPurpose;
  /** 오늘부터 며칠 뒤인지 */
  readonly offset: number;
  /** 고른 때. 고르지 않았으면 오늘은 지금, 다른 날은 가장 좋은 때 */
  readonly branch: Branch | null;
  readonly target: WayTarget;
}

/** 처음 고른 것 */
export const FIRST_WAYS_FORM: WaysForm = {
  purpose: 'meet',
  offset: 0,
  branch: null,
  target: 'unknown',
};
/** 며칠 뒤까지 보는지 */
export const MAX_DAYS_AHEAD = 30;
/** 화면 맨 위의 말 */
export const WAYS_CAUTION = '할 일을 고르면 지금 있는 곳에서 어느 쪽으로, 언제 나서면 좋은지 봐요.';
/** 가는 쪽 단추 아래의 도움말 */
export const TARGET_HINT =
  '지금 있는 곳에서 가려는 곳을 바라본 쪽이에요. 지도에서 위쪽이 북쪽이에요.';

/** 할 일의 단추 */
export const PURPOSE_CHOICES = WAYS_TABLES.purposes.map(({ id, label }) => ({ value: id, label }));
/** 가는 쪽의 단추 */
export const TARGET_CHOICES: readonly { readonly value: WayTarget; readonly label: string }[] = [
  { value: 'unknown', label: '정하지 않았어요' },
  ...HOUSE_DIRECTIONS.map((value) => ({ value, label: DIRECTION_NAMES[value] })),
];

const DAYS_PER_WEEK = 7;
/** 1970년 1월 1일은 목요일이다 */
const WEEKDAYS = ['목', '금', '토', '일', '월', '화', '수'] as const;
const DAY_NAMES = ['오늘', '내일', '모레'] as const;

/** 때 하나 */
export interface SlotView {
  readonly branch: Branch;
  readonly start: string;
  readonly range: string;
  readonly isNow: boolean;
  /** 이날 가장 좋은 때인지 */
  readonly isBest: boolean;
  /** 그때의 방향: 가는 쪽을 골랐으면 그쪽, 아니면 가장 좋은 쪽 */
  readonly direction: string;
  readonly result: FortuneScore;
}

/** 판의 한 칸 */
export interface WayCell {
  readonly direction: HouseDirection;
  readonly label: string;
  readonly grade: FortuneGrade;
  readonly door: string;
  /** 지금 풀이하는 쪽인지 */
  readonly isMain: boolean;
}

/** 해 볼 일 하나 */
export interface WayTip {
  readonly label: '가는 길' | '해 볼 일';
  readonly text: string;
}

/** 화면의 재료 */
export interface WaysView {
  readonly dayLabel: string;
  /** 오늘·내일·모레. 그 뒤는 null */
  readonly dayName: string | null;
  readonly slots: readonly SlotView[];
  readonly slot: SlotView;
  /** 때 전체에 걸리는 것: 제목과 할 일 */
  readonly hourNotes: readonly { readonly title: string; readonly text: string }[];
  readonly headline: string;
  readonly main: WayReading;
  readonly tips: readonly WayTip[];
  readonly dayBest: string;
  /** 가운데는 null */
  readonly plate: readonly (WayCell | null)[];
  readonly others: readonly WayReading[];
  readonly reference: ReferenceContent;
}

/** '12월 30일 (수)' */
export function dayLabelOf(dayNumber: number): string {
  const { month, day } = calendarDateOf(dayNumber);
  const weekday = WEEKDAYS[dayNumber % DAYS_PER_WEEK] ?? '';
  return `${String(month)}월 ${String(day)}일 (${weekday})`;
}

/** 때 하나의 풀이와 그때 볼 쪽 */
interface SlotReading {
  readonly hour: QimenHourReading;
  readonly ways: readonly WayReading[];
  readonly main: WayReading;
}

/** 그날 남은 때마다의 풀이. 오늘은 지난 때를 빼고 센다 */
function slotReadingsOf(form: WaysForm, now: WaysNow): readonly SlotReading[] {
  const date = calendarDateOf(now.dayNumber + form.offset);
  const first = form.offset === 0 ? SLOT_BRANCHES.indexOf(now.branch) : 0;
  return SLOT_BRANCHES.slice(first).flatMap((branch) => {
    const hour = qimenHourReading(date, branch, form.purpose, WAYS_TABLES);
    const ways = hour.readings.map((reading) => wayReadingOf(reading, hour));
    const main = ways.find(({ direction }) => direction === form.target) ?? ways[0];
    return main === undefined ? [] : [{ hour, ways, main }];
  });
}

/** 가장 높은 점수의 때. 같으면 이른 때 */
function bestSlotOf(slots: readonly SlotReading[]): SlotReading | undefined {
  return [...slots].sort((a, b) => b.main.result.score - a.main.result.score)[0];
}

/** 때 하나의 칸 */
function slotViewOf(slot: SlotReading, best: SlotReading, isNow: boolean): SlotView {
  const { branch } = slot.hour;
  return {
    branch,
    start: hourStartLabel(branch),
    range: hourRangeLabel(branch),
    isNow,
    isBest: slot === best && isGoodWay(best.main.result),
    direction: slot.main.name,
    result: slot.main.result,
  };
}

/** 이날 가장 좋은 때를 한 줄로 */
function dayBestOf(form: WaysForm, slot: SlotReading, best: SlotReading): string {
  const day = form.offset === 0 ? '오늘 남은 때 가운데' : '이날은';
  if (!isGoodWay(best.main.result)) {
    return `${day} 어느 때나 비슷해요. 모두가 편한 때로 나서세요.`;
  }
  if (slot === best) return `${day} 지금 고른 때가 가장 좋아요.`;
  const range = hourRangeLabel(best.hour.branch);
  return form.target === 'unknown'
    ? `${day} ${range}에 ${best.main.name}으로 나서는 것이 가장 좋아요.`
    : `${day} ${best.main.name}으로 가기에는 ${range}이 가장 좋아요.`;
}

/** 해 볼 일. 가려는 쪽이 아쉬우면 돌아가는 길을 먼저 말한다 */
function tipsOf({ hour, ways, main }: SlotReading): readonly WayTip[] {
  const detour = isGoodWay(main.result) ? null : detourOf(main, ways);
  const tip: WayTip = { label: '해 볼 일', text: hour.purpose.tip };
  return detour === null ? [tip] : [{ label: '가는 길', text: detour }, tip];
}

/** 방위판의 아홉 칸 */
function plateOf({ ways, main }: SlotReading): readonly (WayCell | null)[] {
  return PLATE_ORDER.map((direction) => {
    const way = ways.find((item) => item.direction === direction);
    if (way === undefined) return null;
    return {
      direction: way.direction,
      label: way.name,
      grade: way.result.grade,
      door: way.door,
      isMain: way === main,
    };
  });
}

/** 참고: 판의 이름과 셈법 */
function referenceOf({ hour }: SlotReading): ReferenceContent {
  const { bureau } = hour;
  const name = `${bureau.term.korean} ${bureau.forward ? '양둔' : '음둔'} ${String(bureau.number)}국`;
  return {
    basis:
      '점수는 이 서비스가 정한 기준이다. 할 일의 문을 84점으로 두고 세 기, 신, 별, 겹친 천간, 때를 더하고 뺀다.',
    parts: hour.hours.map(({ row, score }) => `${row.korean} ${String(score)}점`),
    notes: [{ title: '판의 이름', text: `기문둔갑의 ${name}이다. 원은 일진의 부두로 정했다.` }],
    cards: [],
  };
}

/** 고른 것에 맞는 화면의 재료. 고른 때가 지났으면 처음 때로 본다 */
export function waysViewOf(form: WaysForm, now: WaysNow): WaysView {
  const slots = slotReadingsOf(form, now);
  const best = bestSlotOf(slots);
  const fallback = form.offset === 0 ? slots[0] : best;
  const slot = slots.find(({ hour }) => hour.branch === form.branch) ?? fallback;
  if (best === undefined || slot === undefined) throw new Error('고를 수 있는 때가 없습니다');
  const isNow = ({ hour }: SlotReading): boolean =>
    form.offset === 0 && now.isAwake && hour.branch === now.branch;
  return {
    dayLabel: dayLabelOf(now.dayNumber + form.offset),
    dayName: DAY_NAMES[form.offset] ?? null,
    slots: slots.map((item) => slotViewOf(item, best, isNow(item))),
    slot: slotViewOf(slot, best, isNow(slot)),
    hourNotes: slot.hour.hours.map(({ row }) => ({ title: row.title, text: row.text })),
    headline: wayHeadlineOf(slot.main, form.target !== 'unknown'),
    main: slot.main,
    tips: tipsOf(slot),
    dayBest: dayBestOf(form, slot, best),
    plate: plateOf(slot),
    others: slot.ways.filter((way) => way !== slot.main),
    reference: referenceOf(slot),
  };
}
