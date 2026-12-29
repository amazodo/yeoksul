/**
 * 오늘의 운과 이번 달의 운 (T17.2, FR-LUCK-05·07): 엔진이 본 사실(momentLuckOf)에 지식 표의 말을 붙인다.
 * 고른 해의 운도 같은 방법으로 읽는다 (T17.5, topic-base.ts).
 * 오늘은 한국 날짜의 일진, 이번 달은 절기로 나눈 월운이다. 계산은 이 기기에서만 하고 AI에 보내지 않는다.
 */
import {
  calendarDateOf,
  dayPillarOf,
  momentLuckOf,
  wolunAt,
  type CalendarDate,
  type Ganji,
  type MomentLuck,
  type UtcInstant,
} from '@yeoksul/engine';
import type { LuckArea, LuckSpan, TableRowTypes } from '@yeoksul/knowledge';
import { getLuckRows } from '@yeoksul/knowledge/luck';

import { koreaDayNumberOf } from '../daypick/use-korea-today';

import { ganjiKorean } from './labels';
import type { LuckContext } from './luck-view';

/** 만나는 자리를 몇 곳까지 적을지: 하루는 가장 가까운 한 곳, 한 달과 한 해는 두 곳 */
const MEETING_LIMITS: Readonly<Record<LuckSpan, number>> = { day: 1, month: 2, year: 2 };

/** 요일 (1970-01-01은 목요일) */
const WEEKDAYS = ['목', '금', '토', '일', '월', '화', '수'] as const;

const AREA_LABELS: Readonly<Record<LuckArea, string>> = {
  work: '일',
  money: '돈',
  people: '사람',
};

/** 적성·직업을 나눠 본 자리 (T18.6): 맞는 일, 지치는 일, 옮길 때, 옮기기 전 */
export type CareerArea = 'fit' | 'tiring' | 'when' | 'before';

/** 나눠 본 한 줄: 한 달이나 한 해의 일·돈·사람, 적성·직업의 네 자리 */
export interface MomentArea {
  readonly area: LuckArea | CareerArea;
  readonly label: string;
  readonly text: string;
}

/** 운 하나의 말: 한마디, 문단, 일·돈·사람, 해 볼 일 */
export interface LuckTexts {
  readonly headline: string;
  readonly paragraphs: readonly string[];
  /** 하루에는 없다 */
  readonly areas: readonly MomentArea[];
  readonly tip: string;
}

/** 오늘 또는 이번 달의 풀이 */
export interface MomentReading extends LuckTexts {
  readonly span: Exclude<LuckSpan, 'year'>;
  readonly title: string;
  /** '12월 29일 화요일' 또는 '12월 7일부터 1월 4일까지' */
  readonly period: string;
  readonly ganji: Ganji;
  /** '경진일', '경자월' */
  readonly ganjiName: string;
}

/** 표에서 맞는 행 하나 (표가 빠짐없는지는 luck.test.ts가 본다) */
function rowOf<T>(rows: readonly T[], matches: (row: T) => boolean): T {
  const row = rows.find(matches);
  if (row === undefined) throw new Error('운 표에 맞는 행이 없습니다');
  return row;
}

/** 'N월 N일' */
export function dateLabel({ month, day }: CalendarDate): string {
  return `${String(month)}월 ${String(day)}일`;
}

/** 느낌의 말: 앞과 뒤가 갈리면 갈리는 말을 쓴다 */
function toneTextOf(luck: MomentLuck, span: LuckSpan, even: string): string {
  if (luck.split === null) return even;
  return rowOf(getLuckRows('luck-splits'), (row) => row.split === luck.split && row.span === span)
    .text;
}

/** 내 힘이 놓이는 자리와 원국의 자리와 만나는 모습 */
function placeTexts(luck: MomentLuck, span: LuckSpan): string[] {
  const stage = rowOf(
    getLuckRows('luck-stages'),
    (row) => row.stage === luck.stage && row.spans.includes(span),
  ).text;
  const meetings = luck.meetings
    .slice(0, MEETING_LIMITS[span])
    .map(
      ({ meeting, place }) =>
        rowOf(
          getLuckRows('luck-meetings'),
          (row) => row.meeting === meeting && row.place === place && row.spans.includes(span),
        ).text,
    );
  return [stage, ...meetings];
}

/** 한 달이나 한 해의 일·돈·사람 (하루의 말은 표에 없다) */
function areasOf(luck: MomentLuck, span: LuckSpan): MomentArea[] {
  return getLuckRows('luck-areas')
    .filter((row) => row.group === luck.group && row.spans.includes(span))
    .map(({ area, text }) => ({ area, label: AREA_LABELS[area], text }));
}

/** 해 볼 일: 하루는 그날의 십신과 느낌에서, 한 달과 한 해는 느낌의 말에 붙은 것 (T18.9) */
function tipOf(luck: MomentLuck, tone: TableRowTypes['luck-tones']): string {
  if (tone.tip !== undefined) return tone.tip;
  return rowOf(
    getLuckRows('luck-day-tips'),
    (row) => row.god === luck.god && row.tone === luck.tone,
  ).text;
}

/** 간지 하나의 풀이 */
export function luckTextsOf(context: LuckContext, ganji: Ganji, span: LuckSpan): LuckTexts {
  const luck = momentLuckOf(context, ganji);
  const god = rowOf(getLuckRows('luck-gods'), (row) => row.god === luck.god && row.span === span);
  const tone = rowOf(
    getLuckRows('luck-tones'),
    (row) => row.group === luck.group && row.tone === luck.tone && row.span === span,
  );
  return {
    headline: god.headline,
    paragraphs: [
      `${god.text} ${toneTextOf(luck, span, tone.text)}`,
      placeTexts(luck, span).join(' '),
    ],
    areas: areasOf(luck, span),
    tip: tipOf(luck, tone),
  };
}

/** 오늘의 운: 한국 날짜의 일진 */
export function todayReadingOf(context: LuckContext, now: UtcInstant): MomentReading {
  const dayNumber = koreaDayNumberOf(now.epochMilliseconds);
  const date = calendarDateOf(dayNumber);
  const ganji = dayPillarOf(date);
  const weekday = WEEKDAYS[dayNumber % WEEKDAYS.length] ?? '';
  return {
    ...luckTextsOf(context, ganji, 'day'),
    span: 'day',
    ganji,
    title: '오늘의 운',
    period: `${dateLabel(date)} ${weekday}요일`,
    ganjiName: `${ganjiKorean(ganji)}일`,
  };
}

/** 이번 달의 운: 절기로 나눈 월운. 끝나는 날은 다음 절기가 드는 순간 바로 앞의 날 */
export function monthReadingOf(context: LuckContext, now: UtcInstant): MomentReading {
  const wolun = wolunAt(now);
  const [first, last] = [
    wolun.start.instant.epochMilliseconds,
    wolun.end.instant.epochMilliseconds - 1,
  ].map((instant) => dateLabel(calendarDateOf(koreaDayNumberOf(instant))));
  return {
    ...luckTextsOf(context, wolun.ganji, 'month'),
    span: 'month',
    ganji: wolun.ganji,
    title: '이번 달의 운',
    period: `${first ?? ''}부터 ${last ?? ''}까지`,
    ganjiName: `${ganjiKorean(wolun.ganji)}월`,
  };
}

/** 오늘과 이번 달의 풀이 */
export function momentReadingsOf(context: LuckContext, now: UtcInstant): readonly MomentReading[] {
  return [todayReadingOf(context, now), monthReadingOf(context, now)];
}
