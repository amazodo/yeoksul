/**
 * 날 고르기 화면의 재료 (T13.4, T13.5에서 다시 씀): 한 달의 날마다 점수와 풀이를 붙이고 좋은 날을 앞에 꼽는다.
 * 본문에는 풀이만 내고 까닭의 이름과 셈법은 참고로 모은다. 고른 것은 브라우저에서만 쓴다 (FR-DP-06).
 */
import {
  DAY_SCORES,
  explainDay,
  FORTUNE_GRADE_FLOORS,
  FORTUNE_GRADES,
  goodPointsOf,
  pickDaysOfMonth,
  readDayItem,
  readDayNote,
  scoreDay,
  type CalendarDate,
  type DayScorePart,
  type FortuneGrade,
  type FortuneScore,
  type PickedDay,
  type InterpretationMode,
} from '@yeoksul/engine';
import {
  DAY_ITEMS,
  DAY_NOTES,
  getTableRows,
  type DayActivity,
  type DayItem,
  type DayNote,
  type HouseDirection,
} from '@yeoksul/knowledge';
import { listDaypickCards } from '@yeoksul/knowledge/daypick';

import {
  referenceCardsOf,
  type ReferenceContent,
  type ReferenceNote,
} from '@/features/fortune/reference-view';

import { dayPlanOf, wayAdviceOf, type DayPlan, type WayAdvice } from './day-plan';
import { DAYPICK_TABLES as TABLES } from './daypick-tables';

const CARDS = listDaypickCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

/** 천간과 지지의 한글 이름 */
const KOREAN_NAMES: ReadonlyMap<string, string> = new Map([
  ...getTableRows('heavenly-stems').map((row) => [row.stem, row.korean] as const),
  ...getTableRows('earthly-branches').map((row) => [row.branch, row.korean] as const),
]);

/** 지지마다의 띠 동물 */
const ANIMAL_NAMES: ReadonlyMap<string, string> = new Map(
  getTableRows('earthly-branches').map((row) => [row.branch, row.animal] as const),
);

/** 고를 수 있는 할 일 */
export const ACTIVITY_CHOICES = TABLES.activities.map((row) => ({
  value: row.id,
  label: row.korean,
}));

/** 앞으로 볼 수 있는 달의 수 */
export const MAX_MONTHS_AHEAD = 24;

const MONTHS_PER_YEAR = 12;
/** 요일의 이름 (일요일부터) */
export const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const;

/** 화면 머리의 안내 */
export const DAYPICK_CAUTION =
  '할 일을 고르면 이달에서 어울리는 날을 골라 까닭과 함께 풀어 드려요. 재미와 참고로 봐 주세요. 함께하는 사람의 일정이 먼저예요.';
/** 권할 날이 없는 달의 안내 */
export const NO_GOOD_DAY_NOTE =
  '남은 날 가운데 꼭 집어 권할 날이 없어요. 아래의 보통 날에서 고르거나 다음 달을 보세요.';
/** 출산에만 붙이는 안내 */
export const BIRTH_NOTE =
  '출산 날짜와 시각은 아기와 산모의 건강을 보고 담당 의사와 정하세요. 의사가 괜찮다고 한 날이 여럿일 때 참고만 하세요. 여기에 없는 날에 태어난다고 나쁜 것은 아니에요.';

/** 연도와 달 */
export type YearMonth = Pick<CalendarDate, 'year' | 'month'>;

/** 오늘이 든 달에서 몇 달 뒤 */
export function monthAfter(today: YearMonth, offset: number): YearMonth {
  const months = today.year * MONTHS_PER_YEAR + today.month - 1 + offset;
  return { year: Math.floor(months / MONTHS_PER_YEAR), month: (months % MONTHS_PER_YEAR) + 1 };
}

/** 화면에 내는 하루 */
export interface DayView {
  readonly day: PickedDay;
  readonly result: FortuneScore;
  readonly headline: string;
  readonly text: string;
  readonly extras: readonly DayScorePart[];
  /** 시각과 방향 (T13.6) */
  readonly plan: DayPlan;
}

/** 등급 하나의 날들 */
export interface DayGradeGroup {
  readonly grade: FortuneGrade;
  readonly days: readonly DayView[];
}

/** 한 달의 화면 */
export interface MonthView {
  /** 권하는 날. 점수가 높은 차례 */
  readonly picks: readonly DayView[];
  /** 나머지 날. 날짜의 차례 */
  readonly others: readonly DayGradeGroup[];
  /** 이사 가는 쪽의 풀이. 이사에만 있다 (T13.6) */
  readonly ways: readonly WayAdvice[];
}

/** 앞에 꼽는 날의 수 */
const PICK_COUNT = 3;
/** 출산은 낮은 등급의 날을 싣지 않는다. 이미 정해진 날에 나쁜 이름을 붙이지 않으려는 것이다 */
const BIRTH_GRADES: readonly FortuneGrade[] = ['great', 'good', 'even'];

/** 그달의 모든 날. 이번 달은 오늘부터 */
function dayViewsOf(
  activity: DayActivity,
  month: YearMonth,
  today: CalendarDate,
  target: HouseDirection | null,
): DayView[] {
  const isThisMonth = month.year === today.year && month.month === today.month;
  return pickDaysOfMonth(month, activity, TABLES, target)
    .filter(({ date }) => !isThisMonth || date.day >= today.day)
    .map((day) => {
      const { result, extras } = scoreDay(day, activity, TABLES);
      const plan = dayPlanOf(day, activity, target);
      return { day, result, extras, plan, ...explainDay(day, activity, result.score, TABLES) };
    })
    .filter(({ result }) => activity !== 'birth' || BIRTH_GRADES.includes(result.grade));
}

/** 한 달의 권하는 날과 나머지 날 */
export function monthViewOf(
  activity: DayActivity,
  month: YearMonth,
  today: CalendarDate,
  way: HouseDirection | null = null,
): MonthView {
  const target = activity === 'moving' ? way : null;
  const days = dayViewsOf(activity, month, today, target);
  const picks = days
    .filter(({ result }) => result.score >= FORTUNE_GRADE_FLOORS.good)
    .sort((a, b) => b.result.score - a.result.score)
    .slice(0, PICK_COUNT);
  const rest = days.filter((view) => !picks.includes(view));
  const shown = days.map(({ day }) => day);
  return {
    picks,
    ways: activity === 'moving' ? wayAdviceOf(shown, target) : [],
    others: FORTUNE_GRADES.map((grade) => ({
      grade,
      days: rest.filter(({ result }) => result.grade === grade),
    })).filter(({ days: own }) => own.length > 0),
  };
}

/** '1월 12일 (월)' */
export function dateLabel({ date, weekday }: PickedDay): string {
  return `${String(date.month)}월 ${String(date.day)}일 (${WEEKDAYS[weekday] ?? ''})`;
}

/** '음력 12월 4일 · 갑자일 · 성일'. 쉬운 모드는 '음력 12월 4일 · 쥐의 날' */
export function calendarLabel(
  { lunar, ganji, officer }: PickedDay,
  mode: InterpretationMode,
): string {
  const lunarText =
    lunar === null
      ? []
      : [`음력 ${lunar.isLeapMonth ? '윤' : ''}${String(lunar.month)}월 ${String(lunar.day)}일`];
  if (mode === 'easy') {
    return [...lunarText, `${ANIMAL_NAMES.get(ganji.branch) ?? ''}의 날`].join(' · ');
  }
  const names = [ganji.stem, ganji.branch].map((letter) => KOREAN_NAMES.get(letter) ?? letter);
  return [...lunarText, `${names.join('')}일`, `${officer.korean}일`].join(' · ');
}

/** 더하거나 뺀 것의 이름 */
const EXTRA_LABELS: Readonly<Record<DayScorePart, string>> = {
  good: '좋은 까닭',
  rareGood: '좋은 까닭',
  avoid: '꺼리는 까닭',
  bright: '황도',
  dark: '흑도',
  sonless: '손 없는 날',
  virtue: '덕이 덜어 줌',
  clash: '월파',
  guest: '손이 있는 쪽',
  onlyAvoid: '꺼리는 까닭만 겹침',
};
/** 셈하는 법 */
const SCORE_BASIS =
  '옛 책에는 점수가 없어요. 어느 까닭이 있는지는 책을 따랐고, 몇 점씩 셀지는 이 서비스가 정한 기준이에요.';
const METHOD_NOTES: readonly ReferenceNote[] = [
  {
    title: '달은 절기로 나눠요',
    text: '양력이나 음력의 달이 아니라 절기로 나누고, 절기가 바뀌는 날은 하루 모두 새 달로 세요. 할 일마다의 목록은 청나라 조정에서 엮은 택일 책 『협기변방서』를 따랐고, 책 안에서 말이 갈리는 네 가지(천원, 천희, 오부, 왕일)는 뺐어요.',
  },
  {
    title: '내 사주와는 견주지 않아요',
    text: '이 책은 태어난 해의 띠 하나로 날을 고르는 규칙은 없다고 해요. 그래서 누가 골라도 같은 날이 나와요.',
  },
  {
    title: '시각과 방향도 함께 봐요',
    text: '시마다의 귀인과 녹, 황도, 날과 부딪치는 때를 같은 책의 60일 표로 셈하고, 몇 점씩 셀지는 이 서비스가 정했어요. 시는 서울의 해에 맞춰 30분 늦춰 적어요. 이사 가는 쪽은 해마다 꺼리는 네 자리와 날마다 옮겨 다니는 손을 봐요.',
  },
];

/** 부호를 붙인 점수 ('+10', '-5') */
function signed(points: number): string {
  return points > 0 ? `+${String(points)}` : String(points);
}

/** 까닭의 이름 ('천덕') */
function itemName(item: DayItem): string {
  return readDayItem(CARDS, item).title.replace(/\(.*\)/u, '');
}

/** 하루를 셈한 내역 ('6일: 천덕합 +10, 황도 +5 → 75점') */
function scoreLineOf({ day, result, extras }: DayView, goodPoints: number): string {
  const reasons = [
    ...day.good.map((item) => `${itemName(item)} ${signed(goodPoints)}`),
    ...day.avoid.map((item) => `${itemName(item)} ${signed(DAY_SCORES.avoid)}`),
    ...extras.map((part) => {
      const label = part === 'bright' || part === 'dark' ? ` ${day.god.korean}` : '';
      return `${EXTRA_LABELS[part]}${label} ${signed(DAY_SCORES[part])}`;
    }),
  ];
  return `${String(day.date.day)}일: ${reasons.join(', ')} → ${String(result.score)}점`;
}

/** 이 일에 붙이는 설명 */
function notesOf(activity: DayActivity, hasSonless: boolean): DayNote[] {
  return DAY_NOTES.filter(
    (note) => (note !== 'birth' || activity === 'birth') && (note !== 'sonless' || hasSonless),
  );
}

/** 맨 아래 참고 칸 */
export function daypickReferenceOf(activity: DayActivity, view: MonthView): ReferenceContent {
  const row = TABLES.activities.find(({ id }) => id === activity);
  if (row === undefined) throw new Error(`할 일 표에 없습니다: ${activity}`);
  const days = [...view.picks, ...view.others.flatMap((group) => group.days)].sort(
    (a, b) => a.day.date.day - b.day.date.day,
  );
  const used = new Set(days.flatMap(({ day }) => [...day.good, ...day.avoid]));
  const points = notesOf(activity, row.sonless !== undefined).map((note) =>
    readDayNote(CARDS, note),
  );
  const items = DAY_ITEMS.filter((item) => used.has(item)).map((item) => readDayItem(CARDS, item));
  return {
    basis: SCORE_BASIS,
    parts: [
      '60점에서 시작해 까닭마다 더하고 빼요.',
      ...days.map((item) => scoreLineOf(item, goodPointsOf(row))),
    ],
    notes: [...METHOD_NOTES, ...points.map(({ title, text }) => ({ title, text }))],
    cards: referenceCardsOf(
      [...points, ...items].map((point) => point.cardId),
      CARD_BY_ID,
    ),
  };
}
