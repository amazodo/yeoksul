/**
 * 이미지 그리기의 공통 부품 (T6.3, T10.6에서 나눔): 치수·글자 크기·줄 나누기·머리·글자 칸·바닥글.
 * 결과 이미지(draw-share-card.ts)와 궁합 이미지(draw-gunghap-card.ts)가 함께 쓴다.
 * 캔버스는 ShareCanvas(그리기에 쓰는 기능만)로 받아 단위 테스트가 그린 글을 기록할 수 있다.
 * 한자는 웹폰트(Noto Serif KR·TC)로, 한글은 화면 본문과 같은 기기 고딕으로 그린다 (NFR-WEB-03).
 */
import type { FiveElement } from '@yeoksul/knowledge';

import type { ShareGlyph } from './share-card';

/** 그리기에 쓰는 캔버스 기능 */
export type ShareCanvas = Pick<
  CanvasRenderingContext2D,
  | 'fillStyle'
  | 'strokeStyle'
  | 'lineWidth'
  | 'font'
  | 'textAlign'
  | 'textBaseline'
  | 'fillRect'
  | 'fillText'
  | 'measureText'
  | 'beginPath'
  | 'roundRect'
  | 'fill'
  | 'stroke'
>;

/** 색 (화면 CSS 변수에서 읽는다, share-image.ts) */
export interface SharePalette {
  readonly background: string;
  readonly foreground: string;
  readonly muted: string;
  readonly border: string;
  readonly primary: string;
  readonly track: string;
  readonly cell: Readonly<Record<FiveElement, string>>;
  readonly bar: Readonly<Record<FiveElement, string>>;
}

/** 글꼴 이름 목록 (CSS font-family 값) */
export interface ShareFonts {
  readonly sans: string;
  readonly hanja: string;
  /** 글자 칸에 크게 그리는 간지: 화면의 원국표와 같은 제목 한자 (T16.2) */
  readonly ganji: string;
}

/** 색과 글꼴 */
export interface ShareTheme {
  readonly palette: SharePalette;
  readonly fonts: ShareFonts;
}

/** 이미지 치수 (px). 폭은 고정, 높이는 내용을 따른다 */
export const LAYOUT = {
  width: 1080,
  pad: 72,
  content: 936,
  gap: 24,
  cellWidth: 216,
  cellHeight: 250,
  cellRadius: 24,
  dayBorder: 6,
  barLabel: 158,
  barCount: 120,
  barHeight: 26,
  barRow: 54,
  section: 56,
} as const;

/** 글자 크기와 줄 높이 (px) */
export const TEXT = {
  service: { size: 46, line: 60, weight: 700 },
  tagline: { size: 26, line: 60, weight: 400 },
  title: { size: 60, line: 84, weight: 700 },
  birth: { size: 30, line: 44, weight: 400 },
  label: { size: 30, line: 48, weight: 400 },
  hanja: { size: 120, line: 120, weight: 700 },
  korean: { size: 32, line: 40, weight: 400 },
  detail: { size: 26, line: 34, weight: 400 },
  lead: { size: 48, line: 66, weight: 700 },
  section: { size: 40, line: 60, weight: 700 },
  heading: { size: 32, line: 52, weight: 700 },
  body: { size: 32, line: 48, weight: 400 },
  note: { size: 26, line: 38, weight: 400 },
  strongNote: { size: 26, line: 38, weight: 700 },
  small: { size: 22, line: 34, weight: 400 },
} as const;

/** 글자 모양 하나 */
export type TextStyle = (typeof TEXT)[keyof typeof TEXT];

/** 셀 안 글줄 자리 (셀 위에서부터, px) */
const CELL_LINES = { hanja: 142, korean: 194, detail: 232, unknown: 150 } as const;

/** 시각을 몰라 비운 칸 */
const UNKNOWN_CELL = '시각 모름';

/** 가운데를 구할 때 나누는 수 */
export const LAYOUT_HALVES = 2;

/** 글꼴 문자열 */
function fontOf(style: TextStyle, family: string): string {
  return `${String(style.weight)} ${String(style.size)}px ${family}`;
}

/** 글 한 줄 */
export function line(
  ctx: ShareCanvas,
  text: string,
  x: number,
  y: number,
  style: TextStyle,
  family: string,
) {
  ctx.font = fontOf(style, family);
  ctx.fillText(text, x, y);
}

/** 폭에 맞춰 줄을 나눈다 (띄어쓰기 단위, 한 낱말이 넘치면 글자 단위) */
export function wrapText(ctx: ShareCanvas, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let current = '';
  for (const word of text.split(' ')) {
    const next = current === '' ? word : `${current} ${word}`;
    if (ctx.measureText(next).width <= maxWidth) {
      current = next;
      continue;
    }
    if (current !== '') lines.push(current);
    current = word;
    while (ctx.measureText(current).width > maxWidth && current.length > 1) {
      let cut = current.length - 1;
      while (cut > 1 && ctx.measureText(current.slice(0, cut)).width > maxWidth) cut -= 1;
      lines.push(current.slice(0, cut));
      current = current.slice(cut);
    }
  }
  if (current !== '') lines.push(current);
  return lines;
}

/** 글 문단의 자리와 글꼴 (안 주면 이미지 본문 폭, 기기 고딕) */
export interface ParagraphOptions {
  readonly x?: number;
  readonly width?: number;
  readonly family?: string;
}

/** 나눈 글줄을 그리고 다음 y를 돌려준다 */
export function paragraph(
  ctx: ShareCanvas,
  text: string,
  y: number,
  style: TextStyle,
  theme: ShareTheme,
  options: ParagraphOptions = {},
): number {
  const { x = LAYOUT.pad, width = LAYOUT.content, family = theme.fonts.sans } = options;
  ctx.font = fontOf(style, family);
  let cursor = y;
  for (const row of wrapText(ctx, text, width)) {
    line(ctx, row, x, cursor, style, family);
    cursor += style.line;
  }
  return cursor;
}

/** 이미지 머리의 글 */
export interface ShareHeader {
  readonly serviceName: string;
  readonly tagline: string;
  readonly title: string;
  /** 생년월일시 줄. 넣기로 고르지 않으면 빈 목록 */
  readonly birthLines: readonly string[];
}

/** 머리: 서비스 이름·소개, 제목, (고르면) 생년월일시 */
export function drawHeader(
  ctx: ShareCanvas,
  header: ShareHeader,
  theme: ShareTheme,
  top: number,
): number {
  const { palette, fonts } = theme;
  const right = LAYOUT.pad + LAYOUT.content;
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.foreground;
  line(ctx, header.serviceName, LAYOUT.pad, top, TEXT.service, fonts.sans);
  ctx.textAlign = 'right';
  ctx.fillStyle = palette.muted;
  line(ctx, header.tagline, right, top, TEXT.tagline, fonts.sans);
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.foreground;
  let y = top + TEXT.service.line + TEXT.title.size;
  line(ctx, header.title, LAYOUT.pad, y, TEXT.title, fonts.sans);
  y += TEXT.title.line - TEXT.title.size + TEXT.birth.size;
  ctx.fillStyle = palette.muted;
  for (const text of header.birthLines) y = paragraph(ctx, text, y, TEXT.birth, theme);
  return y;
}

/** 셀 상자 */
interface CellBox {
  readonly x: number;
  readonly y: number;
  /** 칸 폭 (안 주면 원국표 네 기둥의 폭) */
  readonly width?: number;
}

/** 칸 바탕과 (일주면) 굵은 테두리 */
function cellFrame(ctx: ShareCanvas, box: CellBox, fill: string, theme: ShareTheme, day: boolean) {
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.width ?? LAYOUT.cellWidth, LAYOUT.cellHeight, LAYOUT.cellRadius);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = day ? LAYOUT.dayBorder : 1;
  ctx.strokeStyle = day ? theme.palette.primary : theme.palette.border;
  ctx.stroke();
}

/** 글자 한 칸: 한자, 한글 독음, 음양·오행. 시각 모름이면 비운 칸 */
export function drawCell(
  ctx: ShareCanvas,
  glyph: ShareGlyph | null,
  box: CellBox,
  theme: ShareTheme,
  day: boolean,
): void {
  const { palette, fonts } = theme;
  const center = box.x + (box.width ?? LAYOUT.cellWidth) / LAYOUT_HALVES;
  cellFrame(ctx, box, glyph === null ? palette.track : palette.cell[glyph.element], theme, day);
  ctx.textAlign = 'center';
  if (glyph === null) {
    ctx.fillStyle = palette.muted;
    line(ctx, UNKNOWN_CELL, center, box.y + CELL_LINES.unknown, TEXT.detail, fonts.sans);
    return;
  }
  ctx.fillStyle = palette.foreground;
  line(ctx, glyph.char, center, box.y + CELL_LINES.hanja, TEXT.hanja, fonts.ganji);
  line(ctx, glyph.korean, center, box.y + CELL_LINES.korean, TEXT.korean, fonts.sans);
  ctx.fillStyle = palette.muted;
  line(
    ctx,
    glyph.detail,
    center,
    box.y + CELL_LINES.detail,
    TEXT.detail,
    `${fonts.sans}, ${fonts.hanja}`,
  );
}

/** 받은 사람이 찾아올 주소 (T18.7) */
export function drawAddress(
  ctx: ShareCanvas,
  address: string,
  theme: ShareTheme,
  top: number,
): number {
  ctx.fillStyle = theme.palette.primary;
  return paragraph(ctx, `내 사주도 보기: ${address}`, top + LAYOUT.gap, TEXT.heading, theme);
}

/** 이미지 아래의 작은 글: 계산 기준(전문가 모드)과 면책 문구 */
export function finePrintOf(card: {
  readonly settings: string | null;
  readonly disclaimer: string;
}): string[] {
  return card.settings === null ? [card.disclaimer] : [card.settings, card.disclaimer];
}

/** 이미지 아래의 작은 글을 가는 줄 밑에 그린다 */
export function drawFinePrint(
  ctx: ShareCanvas,
  texts: readonly string[],
  theme: ShareTheme,
  top: number,
): number {
  const { palette } = theme;
  let y = top + LAYOUT.gap;
  ctx.fillStyle = palette.border;
  ctx.fillRect(LAYOUT.pad, y - TEXT.small.size - LAYOUT.gap, LAYOUT.content, 1);
  ctx.fillStyle = palette.muted;
  for (const text of texts) y = paragraph(ctx, text, y, TEXT.small, theme);
  return y;
}

/** 첫 글줄의 자리 */
export const FIRST_LINE = LAYOUT.pad + TEXT.service.size;

/** 마지막으로 그린 자리 → 아래 여백까지 넣은 이미지 높이 */
export function imageHeight(bottom: number): number {
  return Math.ceil(bottom - TEXT.small.line + LAYOUT.pad);
}
