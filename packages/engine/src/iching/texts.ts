/**
 * 읽을 글과 점수 (T12.5, FR-IC-07~08). 변하는 효의 수에 따라 읽을 괘사나 효사를 『易學啓蒙』 「考變占」대로 고르고,
 * 글에 나온 길흉의 말로 점수를 셈한다. 읽을 글을 고르는 법은 옛 책에 있고, 점수는 이 서비스가 정한 기준이다.
 */
import {
  LINE_POSITIONS,
  type IchingPlace,
  type IchingSignKind,
  type IchingSignRow,
  type IchingTextRow,
} from '@yeoksul/knowledge';

import { fortuneScoreOf, NEUTRAL_SCORE, type FortuneScore } from '../fortune';
import { itemAt } from '../util/math';
import { LAST_ALL_TEXT_HEXAGRAM, type Cast } from './cast';

/** 괘사·효사 표와 길흉의 말 표 */
export interface IchingTextTables {
  readonly texts: readonly IchingTextRow[];
  readonly signs: readonly IchingSignRow[];
}

/** 읽을 글 하나 */
export interface ReadingText {
  /** 처음 나온 괘의 글인지, 바뀐 괘의 글인지 */
  readonly from: 'original' | 'changed';
  readonly row: IchingTextRow;
  /** 두 글을 읽을 때 주로 보는 글인지 */
  readonly isMain: boolean;
}

/** 읽을 글의 점수 */
export interface TextScore extends ReadingText {
  readonly signs: readonly IchingSignRow[];
  readonly score: number;
}

/** 글마다의 점수와 모두 합친 점수 */
export interface CastScore extends FortuneScore {
  readonly texts: readonly TextScore[];
}

/** 갈래마다의 점수. 이 서비스가 정한 기준이다 */
export const SIGN_SCORES: Readonly<Record<IchingSignKind, number>> = {
  great: 95,
  good: 80,
  smooth: 70,
  clear: NEUTRAL_SCORE,
  care: 40,
  bad: 30,
};
/** 좋다는 말(吉·無不利)이 거듭 나올 때 */
const REPEATED_GOOD_SCORE = 90;
/** 어그러진다는 말(凶·無攸利)이 거듭 나올 때 */
const REPEATED_BAD_SCORE = 15;
/** 두 글을 읽을 때 주로 보는 글의 무게 */
const MAIN_WEIGHT = 2;

/** 읽을 자리의 수에 따른 규칙의 갈림: 변하는 효의 수 */
const ONE_CHANGE = 1;
const TWO_CHANGES = 2;
const BOTH_WHOLES = 3;
const TWO_UNCHANGED = 4;
const ONE_UNCHANGED = 5;

/** 읽을 글의 자리: 어느 괘, 어느 자리, 주로 보는지 */
type TextPick = readonly [from: ReadingText['from'], place: IchingPlace, isMain: boolean];

/** 변하거나 변하지 않는 효의 자리, 아래부터 */
function positionsOf(cast: Cast, changing: boolean): IchingPlace[] {
  return LINE_POSITIONS.filter((_, index) => cast.lines[index]?.changing === changing);
}

/** 「考變占」: 변하는 효의 수 → 읽을 글의 자리 */
function picksOf(cast: Cast): TextPick[] {
  switch (cast.changes) {
    case 0:
      return [['original', 'whole', true]];
    case ONE_CHANGE:
    case TWO_CHANGES: {
      const places = positionsOf(cast, true);
      return places.map((place) => ['original', place, place === places.at(-1)]);
    }
    case BOTH_WHOLES:
      return [
        ['original', 'whole', true],
        ['changed', 'whole', true],
      ];
    case TWO_UNCHANGED:
    case ONE_UNCHANGED:
      return positionsOf(cast, false).map((place, index) => ['changed', place, index === 0]);
    default:
      return cast.original.number <= LAST_ALL_TEXT_HEXAGRAM
        ? [['original', 'all', true]]
        : [['changed', 'whole', true]];
  }
}

/** 얻은 괘에서 읽을 글 (한둘) */
export function readingTextsOf(cast: Cast, texts: readonly IchingTextRow[]): ReadingText[] {
  return picksOf(cast).map(([from, place, isMain]) => {
    const hexagram = cast[from]?.number;
    const row = texts.find((item) => item.hexagram === hexagram && item.place === place);
    if (row === undefined) throw new Error(`글이 없습니다: ${String(hexagram)} ${place}`);
    return { from, row, isMain };
  });
}

/** 글에 나온 길흉의 말 (나온 차례) */
function signRowsOf(row: IchingTextRow, signs: readonly IchingSignRow[]): IchingSignRow[] {
  return row.signs.flatMap((word) => signs.filter((sign) => sign.word === word));
}

/** 갈래들 가운데 좋은 쪽의 점수. 없으면 null */
function bestScoreOf(kinds: readonly IchingSignKind[]): number | null {
  if (kinds.includes('great')) return SIGN_SCORES.great;
  const goodCount = kinds.filter((kind) => kind === 'good').length;
  if (goodCount > 1) return REPEATED_GOOD_SCORE;
  if (goodCount === 1) return SIGN_SCORES.good;
  return kinds.includes('smooth') ? SIGN_SCORES.smooth : null;
}

/** 갈래들 가운데 나쁜 쪽의 점수. 없으면 null */
function worstScoreOf(kinds: readonly IchingSignKind[]): number | null {
  const badCount = kinds.filter((kind) => kind === 'bad').length;
  if (badCount > 1) return REPEATED_BAD_SCORE;
  if (badCount === 1) return SIGN_SCORES.bad;
  return kinds.includes('care') ? SIGN_SCORES.care : null;
}

/** 두 값의 가운데 */
function middleOf(...pair: readonly [number, number]): number {
  return (pair[0] + pair[1]) / pair.length;
}

/**
 * 글 하나의 점수. 좋은 말과 나쁜 말이 함께 있으면 가운데이고, 허물 없다는 말은 나쁜 말만 있을 때 덜어 준다
 */
export function scoreOfKinds(kinds: readonly IchingSignKind[]): number {
  const best = bestScoreOf(kinds);
  const worst = worstScoreOf(kinds);
  if (worst === null) return best ?? SIGN_SCORES.clear;
  if (best !== null) return middleOf(best, worst);
  return kinds.includes('clear') ? middleOf(SIGN_SCORES.clear, worst) : worst;
}

/** 읽을 글들의 점수. 두 글이면 주로 보는 글을 두 배로 센다 */
export function scoreCast(cast: Cast, tables: IchingTextTables): CastScore {
  const texts = readingTextsOf(cast, tables.texts).map((text) => {
    const signs = signRowsOf(text.row, tables.signs);
    const { tone } = text.row;
    const kinds = tone === undefined ? signs.map((sign) => sign.kind) : [tone];
    return { ...text, signs, score: scoreOfKinds(kinds) };
  });
  const weights = texts.map((text) => (text.isMain ? MAIN_WEIGHT : 1));
  const total = texts.reduce((sum, text, index) => sum + text.score * itemAt(weights, index), 0);
  const weight = weights.reduce((sum, item) => sum + item, 0);
  return { ...fortuneScoreOf(total / weight), texts };
}
