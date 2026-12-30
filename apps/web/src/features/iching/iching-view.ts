/**
 * 주역 점 화면의 재료 (T12.4): 던진 동전으로 괘를 얻고(엔진) 화면에 낼 이름과 문장을 만든다.
 * 던진 결과는 브라우저에서만 쓴다 (FR-IC-06). 표와 카드는 이 화면을 열 때만 받는다.
 */
import {
  castHexagram,
  hexagramFullName,
  readIching,
  scoreCast,
  type Cast,
  type CastLine,
  type CastScore,
  type IchingPoint,
  type IchingReading,
  type IchingTables,
  type IchingTextTables,
  type InterpretationMode,
  type TextScore,
} from '@yeoksul/engine';
import type { HexagramRow, IchingPlace } from '@yeoksul/knowledge';
import { getIchingRows, listIchingCards } from '@yeoksul/knowledge/iching';

import { referenceCardsOf, type ReferenceContent } from '@/features/fortune/reference-view';
import { webfontText } from '@/lib/hanja-forms';

const CARDS = listIchingCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));
const TABLES: IchingTables = {
  trigrams: getIchingRows('trigrams'),
  hexagrams: getIchingRows('hexagrams'),
};

const TEXT_TABLES: IchingTextTables = {
  texts: getIchingRows('iching-texts'),
  signs: getIchingRows('iching-signs'),
};

/** 글이 놓인 자리를 부르는 말 */
const PLACE_LABELS: Readonly<Record<IchingPlace, string>> = {
  whole: '괘 전체의 글',
  first: '맨 아래 줄의 글',
  second: '아래에서 둘째 줄의 글',
  third: '아래에서 셋째 줄의 글',
  fourth: '아래에서 넷째 줄의 글',
  fifth: '아래에서 다섯째 줄의 글',
  top: '맨 위 줄의 글',
  all: '여섯 줄이 모두 변할 때의 글',
};

/** 점수의 단서 (참고 칸에 적는다) */
const ICHING_SCORE_BASIS =
  '『주역』에는 점수가 없어요. 읽을 글을 고르는 법은 『역학계몽』을 따랐고, 글에 나온 길흉의 말을 점수로 바꾼 셈법은 이 서비스가 정한 기준이에요.';
/** 말의 갈래마다의 점수 */
const SIGN_SCALE_NOTE =
  '아주 좋다는 말(원길·대길)은 95점, 좋다는 말(길)은 80점, 통하고 이롭다는 말은 70점, 허물이 없다는 말은 60점, 아쉽거나 아슬아슬하다는 말은 40점, 어그러진다는 말(흉)은 30점으로 세요. 좋은 말과 나쁜 말이 함께 있으면 그 가운데예요.';

/** 화면 머리의 안내 */
export const ICHING_CAUTION =
  '마음속으로 물음을 하나 정하고 동전을 던지세요. 재미와 참고로 봐 주세요. 결정은 스스로 하는 것이 먼저예요.';
/** 같은 물음을 되풀이하지 말라는 안내 (蒙괘 괘사 再三瀆) */
export const REPEAT_NOTE =
  '같은 물음을 두 번 세 번 되풀이하면 답이 흐려진다고 해요. 마음에 들 때까지 다시 던지기보다 얻은 괘를 한 번 곱씹어 보세요.';

/** 여섯 번 던진 앞면의 수 → 얻은 괘 */
export function castOf(heads: readonly number[]): Cast {
  return castHexagram(heads, TABLES);
}

/** 괘의 온 이름과 한마디 뜻. 쉬운 모드는 뜻만 앞세운다 ('우물') */
export function hexagramTitle(row: HexagramRow, mode: InterpretationMode): string {
  if (mode === 'easy') return row.meaning;
  return webfontText(`${hexagramFullName(row, TABLES)} — ${row.meaning}`);
}

/** 괘의 온 이름을 한글로만 ('수풍정') */
export function hexagramKoreanName(row: HexagramRow): string {
  return hexagramFullName(row, TABLES).replace(/\(.*\)$/u, '');
}

/** 화면에 낼 글꼴로 바꾼 풀이 */
function forScreen(points: readonly IchingPoint[]): IchingPoint[] {
  return points.map((point) => ({ ...point, text: webfontText(point.text) }));
}

/** 얻은 괘의 풀이 */
export function ichingReadingOf(cast: Cast): IchingReading {
  const reading = readIching(CARDS, cast);
  return {
    focus: reading.focus,
    method: forScreen(reading.method),
    original: forScreen(reading.original),
    lines: forScreen(reading.lines),
    changed: forScreen(reading.changed),
  };
}

/** 괘를 처음 보는 사람에게 하는 말 (쉬운 모드, T20.2) */
export const HEXAGRAM_INTRO =
  '괘는 여섯 줄로 그린 그림이에요. 이어진 줄과 끊어진 줄이 놓인 모양이 예순네 가지이고, 저마다 우물이나 하늘 같은 뜻이 있어요.';
/** 변하는 자리가 무엇인지 (쉬운 모드) */
export const CHANGES_INTRO =
  '동전 세 개가 모두 같은 면이면 그 줄이 변해요. 지금 움직이고 있는 일이 어디쯤 와 있는지 보는 자리예요.';

/** 효 하나를 읽는 말: '이어진 줄', '끊어진 줄, 변함' */
export function lineLabel({ yang, changing }: Pick<CastLine, 'yang' | 'changing'>): string {
  return `${yang ? '이어진 줄' : '끊어진 줄'}${changing ? ', 변함' : ''}`;
}

/** 바뀐 괘의 효: 변하는 효는 음양이 바뀌고, 더는 변하지 않는다 */
export function changedLinesOf(cast: Cast): { yang: boolean; changing: boolean }[] {
  return cast.lines.map((line) => ({ yang: line.yang !== line.changing, changing: false }));
}

/** 화면에 낼 읽을 글 하나 */
export interface ReadingTextView {
  readonly id: string;
  /** '처음 나온 괘 · 아래에서 둘째 줄의 글' */
  readonly label: string;
  readonly isMain: boolean;
  /** 쉬운 풀이. 괘 전체의 글은 괘 풀이에 있어 null */
  readonly easy: string | null;
  /** 참고에 싣는 한 줄: '처음 나온 괘 · 맨 위 줄의 글 「亢龍有悔」: 회(悔) 뉘우침 → 40점' */
  readonly scoreLine: string;
}

/** 글에 나온 길흉의 말. 없으면 우리가 뜻을 보고 정했다고 적는다 */
function signsText({ signs }: TextScore): string {
  if (signs.length === 0) return '길흉을 말하는 낱말이 없어, 글의 뜻을 보고 이 서비스가 정했어요';
  const names = signs.map(({ word, korean, meaning }) => `${korean}(${word}) ${meaning}`);
  return webfontText([...new Set(names)].join(' · '));
}

/** 읽을 글들과 점수 (FR-IC-07~08) */
export interface IchingScoreView {
  readonly result: CastScore;
  readonly texts: readonly ReadingTextView[];
  readonly parts: readonly string[];
}

/** 읽을 글 하나를 화면의 말로 */
function textViewOf(text: TextScore): ReadingTextView {
  const { from, row, isMain, score } = text;
  const label = `${from === 'original' ? '처음 나온 괘' : '바뀐 괘'} · ${PLACE_LABELS[row.place]}`;
  return {
    id: `${from}-${row.place}`,
    label,
    isMain,
    easy: row.easy ?? null,
    scoreLine: `${label} 「${webfontText(row.quote)}」: ${signsText(text)} → ${String(score)}점`,
  };
}

/** 얻은 괘에서 읽을 글과 점수 */
export function ichingScoreOf(cast: Cast): IchingScoreView {
  const result = scoreCast(cast, TEXT_TABLES);
  const texts = result.texts.map(textViewOf);
  const weighted = texts.some((text) => !text.isMain)
    ? ['두 글을 읽을 때는 주로 보는 글을 두 배로 세요.']
    : [];
  return {
    result,
    texts,
    parts: [...texts.map((text) => text.scoreLine), ...weighted, SIGN_SCALE_NOTE],
  };
}

/** 던지기 전에도 보이는 설명 */
const METHOD_NOTES: ReferenceContent['notes'] = [
  {
    title: '던지는 법',
    text: `동전 셋의 앞면을 3, 뒷면을 2로 세어 더해요. 6은 ${lineLabel({ yang: false, changing: true })}, 7은 양, 8은 음, 9는 ${lineLabel({ yang: true, changing: true })}이에요. 앞면을 3으로 보는 것은 요즘 널리 쓰는 약속이고, 옛 글은 확인하지 못했어요.`,
  },
  {
    title: '읽는 법',
    text: '몇 자리가 변했는지에 따라 어느 글을 읽을지는 주희의 『역학계몽』을 따랐어요. 괘 전체의 글(괘사)이나 줄마다의 글(효사)을 읽어요. 풀이는 『주역』의 글을 바탕으로 새로 썼어요.',
  },
];

/** 맨 아래 참고 칸. 던지기 전에는 설명만 있다 */
export function ichingReferenceOf(
  cast: Cast | null,
  reading: IchingReading | null,
): ReferenceContent {
  if (cast === null || reading === null) {
    return { basis: null, parts: [], notes: METHOD_NOTES, cards: [] };
  }
  const { method, original, lines, changed } = reading;
  const ids = [method, original, lines, changed].flat().map((point) => point.cardId);
  return {
    basis: ICHING_SCORE_BASIS,
    parts: ichingScoreOf(cast).parts,
    notes: METHOD_NOTES,
    cards: referenceCardsOf(ids, CARD_BY_ID),
  };
}
