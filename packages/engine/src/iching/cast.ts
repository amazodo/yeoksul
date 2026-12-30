/**
 * 동전으로 괘 얻기 (T12.2, FR-IC-01·02): 동전 셋을 여섯 번 던져 아래 효부터 쌓는다.
 * 앞면을 3, 뒷면을 2로 세어 합이 6(노음)·7(소양)·8(소음)·9(노양)이고, 6과 9가 변한다.
 * 앞면을 3으로 보는 것은 요즘 널리 쓰는 약속이고 옛 글은 확인하지 못했다. 반대로 세어도 네 값이 나올 확률은 같다.
 * 표는 '@yeoksul/knowledge/iching'에서 받아 넘긴다 (엔진은 주역 표를 싣지 않는다).
 */
import { LINE_COUNT, type HexagramRow, type Trigram, type TrigramRow } from '@yeoksul/knowledge';

/** 한 번에 던지는 동전 수 */
export const COIN_COUNT = 3;
/** 팔괘 하나의 줄 수 */
const TRIGRAM_LINE_COUNT = 3;
/** 모두 뒷면일 때의 합 (2 × 3) */
const ALL_TAILS = 6;
/** 소양과 노양: 양효 */
const YOUNG_YANG = 7;
const OLD_YANG = 9;

/** 효 하나 */
export interface CastLine {
  /** 앞면의 수 */
  readonly heads: number;
  /** 6 노음 · 7 소양 · 8 소음 · 9 노양 */
  readonly value: number;
  readonly yang: boolean;
  /** 변하는 효인지 (노음·노양) */
  readonly changing: boolean;
}

/** 주역 표 두 가지 */
export interface IchingTables {
  readonly trigrams: readonly TrigramRow[];
  readonly hexagrams: readonly HexagramRow[];
}

/** 어느 괘를 중심으로 읽는지: 처음 괘(본괘) · 둘 다 · 바뀐 괘(지괘) */
export type IchingFocus = 'original' | 'both' | 'changed';

/** 얻은 괘 */
export interface Cast {
  /** 아래에서 위로 여섯 효 */
  readonly lines: readonly CastLine[];
  readonly original: HexagramRow;
  /** 변하는 효를 바꾼 괘. 변하는 효가 없으면 null */
  readonly changed: HexagramRow | null;
  readonly changes: number;
  readonly focus: IchingFocus;
}

/** 본괘를 중심으로 읽는 변효 수의 끝, 두 괘를 함께 읽는 변효 수 (『易學啓蒙』 「考變占」) */
const MAX_ORIGINAL_CHANGES = 2;
const BOTH_CHANGES = 3;

/** 앞면의 수 → 효. 0~3이 아니면 예외 */
export function castLineOf(heads: number): CastLine {
  if (!Number.isInteger(heads) || heads < 0 || heads > COIN_COUNT) {
    throw new Error(`앞면의 수는 0~${String(COIN_COUNT)}이어야 합니다: ${String(heads)}`);
  }
  const value = ALL_TAILS + heads;
  return {
    heads,
    value,
    yang: value === YOUNG_YANG || value === OLD_YANG,
    changing: value === ALL_TAILS || value === OLD_YANG,
  };
}

/** 아래에서 위로 여섯 줄(양이면 true) → 괘 */
export function hexagramOf(yangs: readonly boolean[], tables: IchingTables): HexagramRow {
  const trigramOf = (lines: readonly boolean[]): Trigram | undefined =>
    tables.trigrams.find((row) => row.lines.every((line, index) => (line === 1) === lines[index]))
      ?.id;
  const lower = trigramOf(yangs.slice(0, TRIGRAM_LINE_COUNT));
  const upper = trigramOf(yangs.slice(TRIGRAM_LINE_COUNT));
  const found = tables.hexagrams.find((row) => row.lower === lower && row.upper === upper);
  if (yangs.length !== LINE_COUNT || found === undefined) throw new Error('괘를 찾을 수 없습니다');
  return found;
}

/** 여섯 효가 모두 변해도 처음 괘의 글(用九·用六)로 읽는 마지막 괘 (건 1, 곤 2) */
export const LAST_ALL_TEXT_HEXAGRAM = 2;

/** 변하는 효의 수 → 중심으로 읽을 괘 */
function focusOf(changes: number, original: number): IchingFocus {
  if (changes === LINE_COUNT && original <= LAST_ALL_TEXT_HEXAGRAM) return 'original';
  if (changes <= MAX_ORIGINAL_CHANGES) return 'original';
  return changes === BOTH_CHANGES ? 'both' : 'changed';
}

/** 던질 때마다 나온 앞면의 수 여섯 개(첫 번째가 맨 아래 효) → 얻은 괘 */
export function castHexagram(heads: readonly number[], tables: IchingTables): Cast {
  const lines = heads.map(castLineOf);
  const changes = lines.filter((line) => line.changing).length;
  const original = hexagramOf(
    lines.map((line) => line.yang),
    tables,
  );
  const changed = hexagramOf(
    lines.map((line) => line.yang !== line.changing),
    tables,
  );
  return {
    lines,
    original,
    changed: changes === 0 ? null : changed,
    changes,
    focus: focusOf(changes, original.number),
  };
}

/** 이름의 첫 글자로 올 때 달라지는 소리 (두음법칙) */
const INITIAL_SOUNDS: Readonly<Record<string, string>> = { 뢰: '뇌' };

/** 괘의 온 이름: '수뢰둔(水雷屯)', '뇌풍항(雷風恆)', 같은 팔괘가 겹치면 '중천건(重天乾)' */
export function hexagramFullName(row: HexagramRow, { trigrams }: IchingTables): string {
  const upper = trigrams.find((item) => item.id === row.upper);
  const lower = trigrams.find((item) => item.id === row.lower);
  if (upper === undefined || lower === undefined) throw new Error('팔괘를 찾을 수 없습니다');
  return row.upper === row.lower
    ? `중${upper.imageKorean}${row.korean}(重${upper.imageHanja}${row.hanja})`
    : `${INITIAL_SOUNDS[upper.imageKorean] ?? upper.imageKorean}${lower.imageKorean}${row.korean}(${upper.imageHanja}${lower.imageHanja}${row.hanja})`;
}
