/**
 * 사주의 한 해와 달력의 한 해가 어긋나는 때 (T18.5). 사주의 한 해는 입춘(2월 초)에 바뀐다.
 * - 12월 1일부터 입춘까지는 다음 해의 운도 함께 보인다
 * - 1월 1일부터 입춘까지는 지금이 든 사주 연도가 달력의 올해가 아니므로 '올해'라고 부르지 않는다
 */
import { calendarDateOf, seunOf, stemAttributes, type UtcInstant } from '@yeoksul/engine';
import type { FiveElement } from '@yeoksul/knowledge';

import { koreaDayNumberOf } from '../daypick/use-korea-today';

import { dateLabel } from './moment-luck';

/** 다음 해의 운을 보이기 시작하는 달 */
const NEXT_YEAR_FIRST_MONTH = 12;

/** 오행을 부르는 우리말 */
const ELEMENT_WORDS: Readonly<Record<FiveElement, string>> = {
  wood: '나무',
  fire: '불',
  earth: '흙',
  metal: '쇠',
  water: '물',
};

/** 한국 날짜 */
function koreaDateOf(instant: UtcInstant) {
  return calendarDateOf(koreaDayNumberOf(instant.epochMilliseconds));
}

/** '올해'라고 부를 해. 새해 첫날부터 입춘까지는 없다(null) */
export function thisYearOf(currentYear: number | null, now: UtcInstant): number | null {
  return currentYear === koreaDateOf(now).year ? currentYear : null;
}

/** 함께 보일 다음 해. 12월 1일부터 입춘까지만 있다 */
export function nextYearOf(
  currentYear: number | null,
  range: { readonly last: number } | null,
  now: UtcInstant,
): number | null {
  if (currentYear === null || range === null || currentYear >= range.last) return null;
  const { year, month } = koreaDateOf(now);
  const near = year > currentYear || month >= NEXT_YEAR_FIRST_MONTH;
  return near ? currentYear + 1 : null;
}

/** 그해가 시작되는 입춘의 한국 날짜 ('2월 4일') */
export function ipchunLabelOf(year: number): string {
  return dateLabel(koreaDateOf(seunOf(year).start.instant));
}

/** 그해 천간의 오행 */
function elementOf(year: number): FiveElement {
  return stemAttributes(seunOf(year).ganji.stem).element;
}

/** 앞 해와 같은 기운이 이어지면 풀이가 닮은 까닭 (천간은 두 해씩 같은 오행이다) */
function likenessOf(year: number): string {
  const element = elementOf(year);
  if (element !== elementOf(year - 1)) return '';
  return ` ${String(year - 1)}년에 이어 ${ELEMENT_WORDS[element]}의 기운이 드는 해라 닮은 점이 많아요.`;
}

/** 운을 보는 해들 (결과 화면의 LuckTimeline에서 쓰는 값) */
interface SeenYears {
  readonly currentYear: number | null;
  readonly thisYear: number | null;
  readonly nextYear: number | null;
}

/** 해의 운 제목 아래의 안내: 언제부터, 언제까지의 운인지. 헷갈릴 일이 없는 해는 null */
export function yearNoteOf(
  year: number | null,
  { currentYear, thisYear, nextYear }: SeenYears,
): string | null {
  if (year === null || nextYear === null) return null;
  if (year === nextYear) {
    return `사주의 한 해는 설이 아니라 2월에 바뀌어서, ${ipchunLabelOf(year)}부터 들어오는 운이에요.${likenessOf(year)}`;
  }
  if (year === currentYear && thisYear === null) {
    return `사주의 한 해는 설이 아니라 2월에 바뀌어서, ${ipchunLabelOf(nextYear)} 전까지는 아직 ${String(year)}년의 운이에요.`;
  }
  return null;
}
