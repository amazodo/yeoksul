/** 64괘를 가로세로 여덟 칸에 줄로만 그린 그림 (T16.1). 줄 여섯을 이진수로 보아 0부터 63까지 놓는다 */

const GRID = 8;
const LINES = 6;
/** 그림 좌표: 한 칸, 괘의 너비, 줄 사이, 끊긴 줄의 한쪽 길이 */
const SHAPE = { cell: 15, width: 10, step: 1.75, side: 4 } as const;
/** 칸 안의 여백 (좌우와 위) */
const MARGIN = 2.5;
/** 줄은 이어짐과 끊김 두 가지다 */
const BINARY = 2;

/** 그림의 한 변 */
export const HEXAGRAM_GRID_SIZE = GRID * SHAPE.cell;

/** 괘 하나. 맨 아랫줄이 이진수의 끝자리다 (1이 이어진 줄, 0이 끊긴 줄) */
function hexagramPath(value: number): string {
  const x = (value % GRID) * SHAPE.cell + MARGIN;
  const top = Math.floor(value / GRID) * SHAPE.cell + MARGIN;
  return Array.from({ length: LINES }, (_, line) => {
    const y = String(top + (LINES - 1 - line) * SHAPE.step);
    const solid = Math.floor(value / BINARY ** line) % BINARY === 1;
    if (solid) return `M${String(x)} ${y}h${String(SHAPE.width)}`;
    const second = String(x + SHAPE.width - SHAPE.side);
    return `M${String(x)} ${y}h${String(SHAPE.side)}M${second} ${y}h${String(SHAPE.side)}`;
  }).join('');
}

/** 64괘 전체의 줄 */
export function hexagramGridPath(): string {
  return Array.from({ length: GRID * GRID }, (_, value) => hexagramPath(value)).join('');
}
