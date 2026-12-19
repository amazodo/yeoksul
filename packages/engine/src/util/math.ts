/** 음수에도 0 이상의 나머지를 돌려준다 (예: positiveModulo(-1, 12) = 11) */
export function positiveModulo(value: number, divisor: number): number {
  return ((value % divisor) + divisor) % divisor;
}

/** 배열의 index번째 값을 돌려준다. 범위를 벗어나면 RangeError */
export function itemAt<T>(items: readonly T[], index: number): T {
  const item = items[index];
  if (item === undefined) {
    throw new RangeError(`범위를 벗어난 순번입니다: ${String(index)}`);
  }
  return item;
}
