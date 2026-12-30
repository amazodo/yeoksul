/**
 * 첫 화면 윤도의 계산 (T16.1): 고리마다 글자 자리, 오늘의 일진이 맨 위에 오게 돌리는 각도, 눈금과 창의 모양.
 * 그림은 640×640 좌표로 그리고 화면 크기에 맞춰 줄인다.
 */
import { dayPillarOf, type Ganji } from '@yeoksul/engine';
import { getTableRows } from '@yeoksul/knowledge';

/** 그림 좌표의 한 변 */
export const DIAL_SIZE = 640;
const HALF = 0.5;
/** 그림의 한가운데 */
export const DIAL_CENTER = DIAL_SIZE * HALF;

const FULL_TURN = 360;
const HALF_TURN = FULL_TURN * HALF;
const QUARTER_TURN = HALF_TURN * HALF;
const SEXAGENARY_COUNT = 60;
/** 눈금 다섯마다 길게 */
const LONG_TICK_EVERY = 5;
/** 날짜 열쇠에서 달과 날의 자릿수 */
const DATE_DIGITS = 2;
/** 좌표를 적는 소수 자리 */
const COORDINATE_DIGITS = 2;

/** 고리에 놓은 글자 하나 */
export interface DialMark {
  readonly char: string;
  /** 맨 위에서 시계 방향으로 잰 각도 */
  readonly angle: number;
}

/** 글자들을 고리에 고르게 놓는다. 첫 글자가 맨 위 */
export function marksOf(chars: readonly string[]): DialMark[] {
  return chars.map((char, index) => ({ char, angle: (index * FULL_TURN) / chars.length }));
}

/** index번째 글자를 맨 위로 옮기는 각도. 가까운 쪽으로 돈다 (-180 초과 180 이하) */
export function ringTurn(index: number, count: number): number {
  const turn = (-index * FULL_TURN) / count;
  return turn <= -HALF_TURN ? turn + FULL_TURN : turn;
}

/** 각도와 반지름의 좌표 ('x y') */
function pointAt(radius: number, angle: number): string {
  const radians = ((angle - QUARTER_TURN) * Math.PI) / HALF_TURN;
  const x = DIAL_CENTER + radius * Math.cos(radians);
  const y = DIAL_CENTER + radius * Math.sin(radians);
  return `${x.toFixed(COORDINATE_DIGITS)} ${y.toFixed(COORDINATE_DIGITS)}`;
}

/** 두 반지름 사이에 고르게 그은 칸막이 (칸의 가운데에 글자가 오도록 반 칸 비낀다) */
export function dividerPath(count: number, inner: number, outer: number): string {
  const step = FULL_TURN / count;
  return Array.from({ length: count }, (_, index) => {
    const angle = (index + HALF) * step;
    return `M${pointAt(inner, angle)}L${pointAt(outer, angle)}`;
  }).join('');
}

/** 육십갑자 눈금 60개 */
export function tickPath(outer: number, short: number, long: number): string {
  return Array.from({ length: SEXAGENARY_COUNT }, (_, index) => {
    const angle = (index * FULL_TURN) / SEXAGENARY_COUNT;
    const length = index % LONG_TICK_EVERY === 0 ? long : short;
    return `M${pointAt(outer - length, angle)}L${pointAt(outer, angle)}`;
  }).join('');
}

/** 맨 위 한 칸의 부채꼴 (오늘의 글자가 들어오는 창) */
export function windowPath(count: number, inner: number, outer: number): string {
  const half = (FULL_TURN / count) * HALF;
  const [r, R] = [String(inner), String(outer)];
  return `M${pointAt(outer, -half)}A${R} ${R} 0 0 1 ${pointAt(outer, half)}L${pointAt(inner, half)}A${r} ${r} 0 0 0 ${pointAt(inner, -half)}Z`;
}

/** 오늘과 오늘의 일진 */
export interface TodayGanji {
  readonly ganji: Ganji;
  /** 천간 차례 (0~9) */
  readonly stemIndex: number;
  /** 지지 차례 (0~11) */
  readonly branchIndex: number;
  /** '12월 28일' */
  readonly dateLabel: string;
  /** '무자' */
  readonly korean: string;
  /** 오늘의 띠 동물 ('쥐'). 쉬운 모드는 일진 대신 '쥐의 날'이라고 부른다 (T20.2) */
  readonly animal: string;
}

const STEM_ROWS = getTableRows('heavenly-stems');
const BRANCH_ROWS = getTableRows('earthly-branches');

/** 'YYYY-MM-DD' 날짜의 일진 */
export function todayGanjiOf(dateKey: string): TodayGanji {
  const [year = 0, month = 1, day = 1] = dateKey.split('-').map(Number);
  const ganji = dayPillarOf({ year, month, day });
  const stemIndex = STEM_ROWS.findIndex((row) => row.stem === ganji.stem);
  const branchIndex = BRANCH_ROWS.findIndex((row) => row.branch === ganji.branch);
  return {
    ganji,
    stemIndex,
    branchIndex,
    dateLabel: `${String(month)}월 ${String(day)}일`,
    animal: BRANCH_ROWS[branchIndex]?.animal ?? '',
    korean: `${STEM_ROWS[stemIndex]?.korean ?? ''}${BRANCH_ROWS[branchIndex]?.korean ?? ''}`,
  };
}

/** 이 기기의 오늘 날짜 'YYYY-MM-DD' */
export function dateKeyOf(now: Date): string {
  const pad = (value: number) => String(value).padStart(DATE_DIGITS, '0');
  return `${String(now.getFullYear())}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
