/**
 * 날 고르기 화면의 재료 (T13.4): 한 달의 날을 갈래로 나누고, 까닭의 이름과 문장을 붙인다.
 * 고른 할 일과 달은 브라우저에서만 쓴다 (FR-DP-06). 표와 카드는 이 화면을 열 때만 받는다.
 */
import {
  pickDaysOfMonth,
  readDayGroup,
  readDayItem,
  readSonless,
  type CalendarDate,
  type DaypickPoint,
  type DaypickTables,
  type InterpretationMode,
  type PickedDay,
} from '@yeoksul/engine';
import {
  DAY_GROUPS,
  DAY_ITEMS,
  getTableRows,
  type DayActivity,
  type DayGroup,
  type DayItem,
} from '@yeoksul/knowledge';
import { getDaypickRows, listDaypickCards } from '@yeoksul/knowledge/daypick';

import { evidenceCardsOf, type EvidenceCard } from '@/features/saju/interpretation-view';
import { webfontText } from '@/lib/hanja-forms';

const CARDS = listDaypickCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));
const TABLES: DaypickTables = {
  officers: getDaypickRows('day-officers'),
  stars: getDaypickRows('day-stars'),
  activities: getDaypickRows('day-activities'),
};

/** 천간과 지지의 한글 이름 */
const KOREAN_NAMES: ReadonlyMap<string, string> = new Map([
  ...getTableRows('heavenly-stems').map((row) => [row.stem, row.korean] as const),
  ...getTableRows('earthly-branches').map((row) => [row.branch, row.korean] as const),
]);

/** 고를 수 있는 할 일 */
export const ACTIVITY_CHOICES = TABLES.activities.map((row) => ({
  value: row.id,
  label: row.korean,
}));

/** 앞으로 볼 수 있는 달의 수 */
export const MAX_MONTHS_AHEAD = 24;

const MONTHS_PER_YEAR = 12;
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const;

/** 화면 머리의 안내 */
export const DAYPICK_CAUTION =
  '옛 달력 책이 할 일마다 좋다고 본 까닭과 꺼린 까닭으로 날을 나눠요. 재미와 참고로 봐 주세요. 함께하는 사람의 일정과 계약 조건이 먼저예요.';
/** 고를 날이 없는 달의 안내 */
export const NO_GOOD_DAY_NOTE =
  '이 달에는 없어요. 아래의 다른 날에서 까닭을 보고 고르거나 다른 달을 보세요.';

/** 연도와 달 */
export type YearMonth = Pick<CalendarDate, 'year' | 'month'>;

/** 오늘이 든 달에서 몇 달 뒤 */
export function monthAfter(today: YearMonth, offset: number): YearMonth {
  const months = today.year * MONTHS_PER_YEAR + today.month - 1 + offset;
  return { year: Math.floor(months / MONTHS_PER_YEAR), month: (months % MONTHS_PER_YEAR) + 1 };
}

/** 그달의 날을 갈래마다. 이번 달은 오늘부터 */
export function daysByGroup(
  activity: DayActivity,
  yearMonth: YearMonth,
  today: CalendarDate,
): Readonly<Record<DayGroup, readonly PickedDay[]>> {
  const isThisMonth = yearMonth.year === today.year && yearMonth.month === today.month;
  const days = pickDaysOfMonth(yearMonth, activity, TABLES).filter(
    ({ date }) => !isThisMonth || date.day >= today.day,
  );
  return Object.fromEntries(
    DAY_GROUPS.map((group) => [group, days.filter((day) => day.group === group)]),
  ) as Record<DayGroup, PickedDay[]>;
}

/** '1월 12일 (월)' */
export function dateLabel({ date, weekday }: PickedDay): string {
  return `${String(date.month)}월 ${String(date.day)}일 (${WEEKDAYS[weekday] ?? ''})`;
}

/** '음력 12월 4일 · 갑자일 · 성일' */
export function calendarLabel({ lunar, ganji, officer }: PickedDay): string {
  const lunarText =
    lunar === null
      ? []
      : [`음력 ${lunar.isLeapMonth ? '윤' : ''}${String(lunar.month)}월 ${String(lunar.day)}일`];
  const names = [ganji.stem, ganji.branch].map((letter) => KOREAN_NAMES.get(letter) ?? letter);
  return [...lunarText, `${names.join('')}일`, `${officer.korean}일`].join(' · ');
}

/** 카드 제목에서 한글 이름만 ('천덕(天德)' → '천덕') */
function koreanName(title: string): string {
  return title.replace(/\(.*\)/u, '');
}

/** 까닭의 이름. 전문가 모드는 한자를 함께 적는다 */
export function itemName(item: DayItem, mode: InterpretationMode): string {
  const { title } = readDayItem(CARDS, item, mode);
  return webfontText(mode === 'expert' ? title : koreanName(title));
}

/** 화면에 낼 글꼴로 바꾼 문장 */
function forScreen(point: DaypickPoint, mode: InterpretationMode): DaypickPoint {
  const title = mode === 'expert' ? point.title : koreanName(point.title);
  return { ...point, title: webfontText(title), text: webfontText(point.text) };
}

/** 갈래의 뜻 */
export function groupPoint(group: DayGroup, mode: InterpretationMode): DaypickPoint {
  return forScreen(readDayGroup(CARDS, group, mode), mode);
}

/** 손 없는 날의 뜻 */
export function sonlessPoint(mode: InterpretationMode): DaypickPoint {
  return forScreen(readSonless(CARDS, mode), mode);
}

/** 그달에 나온 까닭의 뜻풀이 (표의 차례) */
export function wordPoints(days: readonly PickedDay[], mode: InterpretationMode): DaypickPoint[] {
  const used = new Set(days.flatMap(({ good, avoid }) => [...good, ...avoid]));
  return DAY_ITEMS.filter((item) => used.has(item)).map((item) =>
    forScreen(readDayItem(CARDS, item, mode), mode),
  );
}

/** 화면에 쓴 카드의 근거 */
export function daypickEvidenceOf(points: readonly DaypickPoint[]): EvidenceCard[] {
  return evidenceCardsOf(
    points.map((point) => point.cardId),
    CARD_BY_ID,
  );
}
