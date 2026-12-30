/**
 * 자미두수의 때의 흐름 (T14.6, FR-ZW-09): 지금의 열 해, 올해와 다음 해, 열 해마다의 차례.
 * 문장은 ziwei-limits·ziwei-lights 표에서 고르고, 여기서는 차례와 잇는 말만 정한다.
 */
import {
  ziweiDecades,
  ziweiStarSignOf,
  ziweiYearOf,
  type FortuneGrade,
  type PlacedPalace,
  type Sex,
  type ZiweiChart,
  type ZiweiDecade,
  type ZiweiYear,
} from '@yeoksul/engine';
import type { ZiweiLimitRow, ZiweiPalace, ZiweiTransform } from '@yeoksul/knowledge';
import { getZiweiRows } from '@yeoksul/knowledge/ziwei';

import { withSubject } from '@/features/saju/particles';
import type { ViewMode } from '@/stores/view-mode-store';

import { ziweiEffectOf } from './ziwei-report';
import { ganjiReading, majorStarsOf, starLabelOf, ZIWEI_LIGHTS, ZIWEI_TABLES } from './ziwei-view';

const LIMIT_ROWS = getZiweiRows('ziwei-limits');
/** 좋은 쪽의 말을 고르는 낮은 쪽 끝 */
const GOOD_FLOOR = 60;
/** 곁의 별을 말하는 수 */
const TOLD_SIDE_COUNT = 2;
/** 열 해, 한 해, 소한 가운데 둘이 같은 쪽이면 그쪽으로 본다 */
const AGREED_COUNT = 2;
/** 올해와 다음 해 */
const SHOWN_YEARS = 2;
/** 차례에 싣는 마지막 열 해의 시작 나이 */
const LAST_SHOWN_AGE = 90;

/** 열 해나 한 해의 풀이 */
export interface LimitReading {
  readonly label: string;
  readonly title: string;
  readonly grade: FortuneGrade;
  readonly text: string;
}

/** 열 해마다의 차례 한 줄 */
export interface DecadeLine {
  readonly ages: string;
  readonly years: string;
  readonly title: string;
  readonly grade: FortuneGrade;
  readonly isNow: boolean;
  readonly palace: ZiweiPalace;
}

/** 때의 흐름 */
export interface ZiweiFlow {
  /** 지금의 열 해. 첫 열 해가 오지 않았으면 null */
  readonly now: LimitReading | null;
  /** 첫 열 해가 시작하는 나이 */
  readonly firstAge: number;
  readonly years: readonly LimitReading[];
  readonly decades: readonly DecadeLine[];
}

/** 궁의 말 */
function limitRowOf({ palace }: PlacedPalace): ZiweiLimitRow {
  const row = LIMIT_ROWS.find((item) => item.palace === palace.id);
  if (row === undefined) throw new Error(`궁의 말이 없습니다: ${palace.id}`);
  return row;
}

/** 큰 별이 열 해에 하는 일. 첫 별에는 더 또렷한 다섯 해를 덧붙인다 */
function majorSentences(place: PlacedPalace, mode: ViewMode): string[] {
  const majors = majorStarsOf(place);
  if (majors.length === 0) {
    return ['큰 별이 없는 자리라 둘레 사람과 분위기를 많이 타요. 누구와 함께할지를 먼저 고르세요.'];
  }
  return majors.flatMap(({ star }, index) => {
    const row = ZIWEI_LIGHTS.find((item) => item.id === star.id);
    if (row === undefined) return [];
    const verb = index === 0 ? '머물러' : '함께 있어';
    const sentence = `${withSubject(starLabelOf(star, mode))} ${verb} ${row.decade}`;
    if (index > 0 || row.half === undefined) return [sentence];
    const half = row.half === 'first' ? '앞' : '뒤';
    return [sentence, `이 힘은 ${half} 다섯 해에 더 또렷해요.`];
  });
}

/** 곁의 별과 태어날 때 붙은 변화 */
function sideSentences({ stars }: PlacedPalace, mode: ViewMode): string[] {
  return stars
    .flatMap(({ star, transform }) => [
      ...(ziweiStarSignOf(star.id) === 0 ? [] : [{ star: star.id, transform: null, light: null }]),
      ...(transform === null ? [] : [{ star: star.id, transform, light: null }]),
    ])
    .slice(0, TOLD_SIDE_COUNT)
    .map((part) => `${ziweiEffectOf(part, mode)}.`);
}

/** '45~54세' */
function agesOf({ fromAge, toAge }: ZiweiDecade): string {
  return `${String(fromAge)}~${String(toAge)}세`;
}

/** '2034~2043년' */
function yearsOf({ fromYear, toYear }: ZiweiDecade): string {
  return `${String(fromYear)}~${String(toYear)}년`;
}

/** 열 해의 풀이 */
export function decadeReadingOf(decade: ZiweiDecade, mode: ViewMode): LimitReading {
  const { place, result } = decade;
  const row = limitRowOf(place);
  const tip = result.score >= GOOD_FLOOR ? row.good : row.care;
  return {
    label: `${agesOf(decade)} · ${yearsOf(decade)}`,
    title: row.title,
    grade: result.grade,
    text: [row.text, ...majorSentences(place, mode), ...sideSentences(place, mode), tip].join(' '),
  };
}

/** 등급이 기운 쪽 */
function sideOf(grade: FortuneGrade): number {
  if (grade === 'even') return 0;
  return grade === 'great' || grade === 'good' ? 1 : -1;
}

/** 열 해와 한 해, 소한이 어느 쪽으로 모이는지 */
function agreementOf({ result, minorResult }: ZiweiYear, decade: ZiweiDecade | undefined): string {
  const grades = [result.grade, minorResult.grade, ...(decade ? [decade.result.grade] : [])];
  const sum = grades.reduce((total, grade) => total + sideOf(grade), 0);
  if (sum >= AGREED_COUNT) {
    return '여러 흐름이 같은 쪽을 보고 있어서 벌여 둔 일을 키우기 좋아요.';
  }
  if (sum <= -AGREED_COUNT) {
    return '속도를 늦추고 가진 것을 지키는 쪽이 편해요. 큰 결정은 나눠서 하세요.';
  }
  const own = sideOf(result.grade);
  if (own > 0) return '별이 좋은 편이니 하고 싶던 일 하나를 골라 먼저 해 보세요.';
  if (own < 0) return '별이 거친 편이니 급한 것부터 차례로 끝내면 지나가기 수월해요.';
  return '잘되는 일과 더딘 일이 섞이니 급한 것부터 차례로 하세요.';
}

/** 그해의 변화가 붙은 자리의 이름 */
function themeWith(palaces: readonly PlacedPalace[], transform: ZiweiTransform): string {
  const found = palaces.find(({ stars }) => stars.some((item) => item.transform === transform));
  const theme = found?.palace.theme ?? '';
  return found?.palace.id === 'ming' ? `${theme} 자신` : theme;
}

/** 한 해의 풀이 */
export function yearReadingOf(
  year: ZiweiYear,
  decade: ZiweiDecade | undefined,
  mode: ViewMode,
): LimitReading {
  const { stem, branch, palaces, place, result, age } = year;
  const good = themeWith(palaces, 'nok');
  const care = themeWith(palaces, 'gi');
  const change =
    good === care
      ? `그해의 복도 마음 쓸 일도 ${good} 쪽에 함께 와요.`
      : `그해의 복은 ${good} 쪽에 붙고, 마음은 ${care} 쪽에 자주 쓰여요.`;
  const name = mode === 'expert' ? ` ${ganjiReading(stem)}${ganjiReading(branch)}년` : '';
  return {
    label: `${String(year.year)}년${name} · ${String(age)}세`,
    title: `${place.palace.theme}의 해`,
    grade: result.grade,
    text: [limitRowOf(place).year, change, agreementOf(year, decade)].join(' '),
  };
}

/** 때의 흐름. lunarYear는 오늘의 음력 해 */
export function ziweiFlowOf(
  { chart, sex }: { readonly chart: ZiweiChart; readonly sex: Sex },
  lunarYear: number,
  mode: ViewMode,
): ZiweiFlow {
  const input = { chart, sex, tables: ZIWEI_TABLES, lights: ZIWEI_LIGHTS };
  const decades = ziweiDecades(input);
  const decadeAt = (year: number) =>
    decades.find(({ fromYear, toYear }) => fromYear <= year && year <= toYear);
  const now = decadeAt(lunarYear);
  const years = Array.from({ length: SHOWN_YEARS }, (_, index) => lunarYear + index);
  return {
    now: now === undefined ? null : decadeReadingOf(now, mode),
    firstAge: decades[0]?.fromAge ?? 0,
    years: years.map((year) => yearReadingOf(ziweiYearOf(input, year), decadeAt(year), mode)),
    decades: decades
      .filter(({ fromAge }) => fromAge <= LAST_SHOWN_AGE)
      .map((decade) => ({
        ages: agesOf(decade),
        years: yearsOf(decade),
        title: limitRowOf(decade.place).title,
        grade: decade.result.grade,
        isNow: decade === now,
        palace: decade.place.palace.id,
      })),
  };
}
