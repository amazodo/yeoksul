import { BRANCHES, STEMS, type Branch, type Stem } from '@yeoksul/knowledge';

/** 육십갑자 길이: 천간 10개와 지지 12개의 최소공배수 */
export const SEXAGENARY_CYCLE_LENGTH = 60;

/** 간지 하나: 육십갑자 순번(0 = 甲子 … 59 = 癸亥)과 천간·지지 */
export interface Ganji {
  index: number;
  stem: Stem;
  branch: Branch;
}

/** 음수에도 0 이상의 나머지를 돌려준다 */
function positiveModulo(value: number, divisor: number): number {
  return ((value % divisor) + divisor) % divisor;
}

/** 배열의 index번째 값 (범위를 벗어나면 오류) */
function itemAt<T>(items: readonly T[], index: number): T {
  const item = items[index];
  if (item === undefined) {
    throw new RangeError(`범위를 벗어난 순번입니다: ${String(index)}`);
  }
  return item;
}

/**
 * 육십갑자 순번의 간지. 천간은 10개, 지지는 12개 주기로 함께 나아간다.
 * 60 이상이나 음수 순번도 순환해서 계산한다 (예: 60 → 甲子, -1 → 癸亥).
 */
export function ganjiAt(index: number): Ganji {
  if (!Number.isInteger(index)) {
    throw new RangeError(`간지 순번은 정수여야 합니다: ${String(index)}`);
  }
  const cycleIndex = positiveModulo(index, SEXAGENARY_CYCLE_LENGTH);
  return {
    index: cycleIndex,
    stem: itemAt(STEMS, cycleIndex % STEMS.length),
    branch: itemAt(BRANCHES, cycleIndex % BRANCHES.length),
  };
}

/** 甲子부터 癸亥까지 육십갑자 60개 */
export function sexagenaryCycle(): Ganji[] {
  return Array.from({ length: SEXAGENARY_CYCLE_LENGTH }, (_, index) => ganjiAt(index));
}

/**
 * 천간·지지 쌍의 육십갑자 순번을 구한다.
 * 음양이 다른 쌍(예: 甲丑)은 육십갑자에 없으므로 undefined를 돌려준다.
 */
export function ganjiIndex(stem: Stem, branch: Branch): number | undefined {
  const stemIndex = STEMS.indexOf(stem);
  const branchIndex = BRANCHES.indexOf(branch);
  // 순번 i는 i % 10 = 천간 순번, i % 12 = 지지 순번을 함께 만족해야 한다
  for (let index = stemIndex; index < SEXAGENARY_CYCLE_LENGTH; index += STEMS.length) {
    if (index % BRANCHES.length === branchIndex) return index;
  }
  return undefined;
}

/** 간지를 '甲子'처럼 두 글자로 나타낸다 */
export function formatGanji(ganji: Pick<Ganji, 'stem' | 'branch'>): string {
  return `${ganji.stem}${ganji.branch}`;
}
