/**
 * 주역 점 화면의 재료 (T12.4): 던진 동전으로 괘를 얻고(엔진) 화면에 낼 이름과 문장을 만든다.
 * 던진 결과는 브라우저에서만 쓴다 (FR-IC-06). 표와 카드는 이 화면을 열 때만 받는다.
 */
import {
  castHexagram,
  hexagramFullName,
  readIching,
  type Cast,
  type CastLine,
  type IchingPoint,
  type IchingReading,
  type IchingTables,
  type InterpretationMode,
} from '@yeoksul/engine';
import type { HexagramRow } from '@yeoksul/knowledge';
import { getIchingRows, listIchingCards } from '@yeoksul/knowledge/iching';

import { evidenceCardsOf, type EvidenceCard } from '@/features/saju/interpretation-view';
import { webfontText } from '@/lib/hanja-forms';

const CARDS = listIchingCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));
const TABLES: IchingTables = {
  trigrams: getIchingRows('trigrams'),
  hexagrams: getIchingRows('hexagrams'),
};

/** 화면 머리의 안내 */
export const ICHING_CAUTION =
  '마음속으로 물음을 하나 정하고 동전을 던지세요. 재미와 참고로 봐 주세요. 결정은 스스로 하는 것이 먼저예요.';
/** 같은 물음을 되풀이하지 말라는 안내 (蒙괘 괘사 再三瀆) */
export const REPEAT_NOTE =
  '『주역』의 몽괘는 같은 물음을 두 번 세 번 되풀이하면 답이 흐려진다고 해요. 마음에 들 때까지 다시 던지기보다 얻은 괘를 한 번 곱씹어 보세요.';

/** 여섯 번 던진 앞면의 수 → 얻은 괘 */
export function castOf(heads: readonly number[]): Cast {
  return castHexagram(heads, TABLES);
}

/** 괘의 온 이름과 한마디 뜻 */
export function hexagramTitle(row: HexagramRow): string {
  return webfontText(`${hexagramFullName(row, TABLES)} — ${row.meaning}`);
}

/** 화면에 낼 글꼴로 바꾼 풀이 */
function forScreen(points: readonly IchingPoint[]): IchingPoint[] {
  return points.map((point) => ({ ...point, text: webfontText(point.text) }));
}

/** 얻은 괘의 풀이 */
export function ichingReadingOf(cast: Cast, mode: InterpretationMode): IchingReading {
  const reading = readIching(CARDS, cast, mode);
  return {
    focus: reading.focus,
    method: forScreen(reading.method),
    original: forScreen(reading.original),
    lines: forScreen(reading.lines),
    changed: forScreen(reading.changed),
  };
}

/** 풀이에 쓴 카드의 근거 */
export function ichingEvidenceOf(reading: IchingReading): EvidenceCard[] {
  const { method, original, lines, changed } = reading;
  const ids = [method, original, lines, changed].flat().map((point) => point.cardId);
  return evidenceCardsOf(ids, CARD_BY_ID);
}

/** 효 하나를 읽는 말: '양', '음, 변함' */
export function lineLabel({ yang, changing }: Pick<CastLine, 'yang' | 'changing'>): string {
  return `${yang ? '양' : '음'}${changing ? ', 변함' : ''}`;
}

/** 바뀐 괘의 효: 변하는 효는 음양이 바뀌고, 더는 변하지 않는다 */
export function changedLinesOf(cast: Cast): { yang: boolean; changing: boolean }[] {
  return cast.lines.map((line) => ({ yang: line.yang !== line.changing, changing: false }));
}
