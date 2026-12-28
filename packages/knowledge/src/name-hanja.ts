import { NAME_HANJA_TABLE } from './generated/name-hanja';
import type { FiveElement } from './schema/constants';

/** 인명용 한자 한 글자 ('@yeoksul/knowledge/name-hanja', T11.5) */
export interface NameHanja {
  readonly hanja: string;
  /** 원획: 부수를 강희자전의 본디 꼴로 센 획수 */
  readonly strokes: number;
  /** 부수가 말하는 오행. 오행과 이어지지 않는 부수면 null */
  readonly element: FiveElement | null;
  /** 흔히 쓰는 글자(KS X 1001)인지 */
  readonly common: boolean;
}

/** 생성 파일의 한 칸: 한자, 획수 두 자리, 오행 글자, 흔한 글자 표시 */
const CELL_LENGTH = 5;
const ELEMENT_BY_LETTER: Readonly<Record<string, FiveElement>> = {
  w: 'wood',
  f: 'fire',
  e: 'earth',
  m: 'metal',
  a: 'water',
};

/** 한 칸을 읽는다 */
function readCell([
  hanja = '',
  tens = '',
  ones = '',
  element = '',
  common = '',
]: string[]): NameHanja {
  return {
    hanja,
    strokes: Number(`${tens}${ones}`),
    element: ELEMENT_BY_LETTER[element] ?? null,
    common: common === '1',
  };
}

/** 이 소리로 이름에 쓸 수 있는 한자들 (획수의 차례). 없는 소리면 빈 배열 */
export function nameHanjaOf(reading: string): NameHanja[] {
  const letters = Array.from(NAME_HANJA_TABLE[reading] ?? '');
  return Array.from({ length: letters.length / CELL_LENGTH }, (_, index) =>
    readCell(letters.slice(index * CELL_LENGTH, (index + 1) * CELL_LENGTH)),
  );
}
