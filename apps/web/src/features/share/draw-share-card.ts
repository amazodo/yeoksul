/**
 * 결과 이미지 그리기 (T6.3). 위에서 아래로 글줄을 쌓고, 다 그린 높이를 돌려준다.
 * 캔버스는 ShareCanvas(그리기에 쓰는 기능만)로 받아 단위 테스트가 그린 글을 기록할 수 있다.
 * 한자는 웹폰트(Noto Serif KR·TC)로, 한글은 화면 본문과 같은 기기 고딕으로 그린다 (NFR-WEB-03).
 */
import type { FiveElement } from '@yeoksul/knowledge';

import type { ShareCard, ShareColumn, ShareGlyph } from './share-card';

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
const TEXT = {
  service: { size: 46, line: 60, weight: 700 },
  tagline: { size: 26, line: 60, weight: 400 },
  title: { size: 60, line: 84, weight: 700 },
  birth: { size: 30, line: 44, weight: 400 },
  label: { size: 30, line: 48, weight: 400 },
  hanja: { size: 120, line: 120, weight: 400 },
  korean: { size: 32, line: 40, weight: 400 },
  detail: { size: 26, line: 34, weight: 400 },
  heading: { size: 32, line: 52, weight: 700 },
  body: { size: 32, line: 48, weight: 400 },
  note: { size: 26, line: 38, weight: 400 },
  small: { size: 22, line: 34, weight: 400 },
} as const;

/** 글자 모양 하나 */
type TextStyle = (typeof TEXT)[keyof typeof TEXT];

/** 셀 안 글줄 자리 (셀 위에서부터, px) */
const CELL_LINES = { hanja: 142, korean: 194, detail: 232, unknown: 150 } as const;

/** 시각을 몰라 비운 칸 */
const UNKNOWN_CELL = '시각 모름';

/** 가운데를 구할 때 나누는 수 */
const LAYOUT_HALVES = 2;

/** 글꼴 문자열 */
function fontOf(style: TextStyle, family: string): string {
  return `${String(style.weight)} ${String(style.size)}px ${family}`;
}

/** 글 한 줄 */
function line(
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

/** 나눈 글줄을 그리고 다음 y를 돌려준다 */
function paragraph(ctx: ShareCanvas, text: string, y: number, style: TextStyle, theme: ShareTheme) {
  ctx.font = fontOf(style, theme.fonts.sans);
  let cursor = y;
  for (const row of wrapText(ctx, text, LAYOUT.content)) {
    line(ctx, row, LAYOUT.pad, cursor, style, theme.fonts.sans);
    cursor += style.line;
  }
  return cursor;
}

/** 머리: 서비스 이름·소개, 제목, (고르면) 생년월일시 */
function drawHeader(ctx: ShareCanvas, card: ShareCard, theme: ShareTheme, top: number): number {
  const { palette, fonts } = theme;
  const right = LAYOUT.pad + LAYOUT.content;
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.foreground;
  line(ctx, card.serviceName, LAYOUT.pad, top, TEXT.service, fonts.sans);
  ctx.textAlign = 'right';
  ctx.fillStyle = palette.muted;
  line(ctx, card.tagline, right, top, TEXT.tagline, fonts.sans);
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.foreground;
  let y = top + TEXT.service.line + TEXT.title.size;
  line(ctx, card.title, LAYOUT.pad, y, TEXT.title, fonts.sans);
  y += TEXT.title.line - TEXT.title.size + TEXT.birth.size;
  if (card.birthLine === null) return y;
  ctx.fillStyle = palette.muted;
  return paragraph(ctx, card.birthLine, y, TEXT.birth, theme);
}

/** 셀 상자 */
interface CellBox {
  readonly x: number;
  readonly y: number;
}

/** 칸 바탕과 (일주면) 굵은 테두리 */
function cellFrame(ctx: ShareCanvas, box: CellBox, fill: string, theme: ShareTheme, day: boolean) {
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, LAYOUT.cellWidth, LAYOUT.cellHeight, LAYOUT.cellRadius);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = day ? LAYOUT.dayBorder : 1;
  ctx.strokeStyle = day ? theme.palette.primary : theme.palette.border;
  ctx.stroke();
}

/** 글자 한 칸: 한자, 한글 독음, 음양·오행. 시각 모름이면 비운 칸 */
function drawCell(
  ctx: ShareCanvas,
  glyph: ShareGlyph | null,
  box: CellBox,
  theme: ShareTheme,
  day: boolean,
) {
  const { palette, fonts } = theme;
  const center = box.x + LAYOUT.cellWidth / LAYOUT_HALVES;
  cellFrame(ctx, box, glyph === null ? palette.track : palette.cell[glyph.element], theme, day);
  ctx.textAlign = 'center';
  if (glyph === null) {
    ctx.fillStyle = palette.muted;
    line(ctx, UNKNOWN_CELL, center, box.y + CELL_LINES.unknown, TEXT.detail, fonts.sans);
    return;
  }
  ctx.fillStyle = palette.foreground;
  line(ctx, glyph.char, center, box.y + CELL_LINES.hanja, TEXT.hanja, fonts.hanja);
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

/** 원국표: 기둥 이름, 천간 줄, 지지 줄 */
function drawChart(
  ctx: ShareCanvas,
  columns: readonly ShareColumn[],
  theme: ShareTheme,
  top: number,
) {
  const stemTop = top + TEXT.label.line - TEXT.label.size + LAYOUT.gap;
  const branchTop = stemTop + LAYOUT.cellHeight + LAYOUT.gap;
  columns.forEach((column, index) => {
    const x = LAYOUT.pad + index * (LAYOUT.cellWidth + LAYOUT.gap);
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.palette.muted;
    line(
      ctx,
      column.label,
      x + LAYOUT.cellWidth / LAYOUT_HALVES,
      top,
      TEXT.label,
      theme.fonts.sans,
    );
    drawCell(ctx, column.stem, { x, y: stemTop }, theme, column.isDay);
    drawCell(ctx, column.branch, { x, y: branchTop }, theme, column.isDay);
  });
  ctx.textAlign = 'left';
  return branchTop + LAYOUT.cellHeight + LAYOUT.section;
}

/** 오행 분포: 제목과 다섯 막대 */
function drawElements(ctx: ShareCanvas, card: ShareCard, theme: ShareTheme, top: number) {
  const { palette, fonts } = theme;
  const total = Math.max(
    card.elements.reduce((sum, item) => sum + item.count, 0),
    1,
  );
  const trackX = LAYOUT.pad + LAYOUT.barLabel;
  const trackWidth = LAYOUT.content - LAYOUT.barLabel - LAYOUT.barCount;
  ctx.fillStyle = palette.foreground;
  line(ctx, card.elementCaption, LAYOUT.pad, top, TEXT.heading, fonts.sans);
  let y = top + TEXT.heading.line;
  for (const item of card.elements) {
    ctx.textAlign = 'left';
    ctx.fillStyle = palette.foreground;
    line(ctx, item.label, LAYOUT.pad, y, TEXT.body, `${fonts.sans}, ${fonts.hanja}`);
    const barTop = y - LAYOUT.barHeight;
    ctx.fillStyle = palette.track;
    ctx.fillRect(trackX, barTop, trackWidth, LAYOUT.barHeight);
    ctx.fillStyle = palette.bar[item.element];
    ctx.fillRect(trackX, barTop, (trackWidth * item.count) / total, LAYOUT.barHeight);
    ctx.textAlign = 'right';
    ctx.fillStyle = palette.foreground;
    line(ctx, `${String(item.count)}글자`, LAYOUT.pad + LAYOUT.content, y, TEXT.body, fonts.sans);
    y += LAYOUT.barRow;
  }
  ctx.textAlign = 'left';
  return y + LAYOUT.section - LAYOUT.barRow + TEXT.body.size;
}

/** 요약·안내·계산 기준·면책 문구 */
function drawFooter(ctx: ShareCanvas, card: ShareCard, theme: ShareTheme, top: number): number {
  const { palette } = theme;
  let y = top;
  ctx.fillStyle = palette.foreground;
  for (const text of card.summary) y = paragraph(ctx, text, y, TEXT.body, theme);
  ctx.fillStyle = palette.muted;
  for (const text of card.notes) y = paragraph(ctx, text, y, TEXT.note, theme);
  y += LAYOUT.gap;
  ctx.fillStyle = palette.border;
  ctx.fillRect(LAYOUT.pad, y - TEXT.small.size - LAYOUT.gap, LAYOUT.content, 1);
  ctx.fillStyle = palette.muted;
  y = paragraph(ctx, card.settings, y, TEXT.small, theme);
  return paragraph(ctx, card.disclaimer, y, TEXT.small, theme);
}

/**
 * 결과 이미지를 그린다. 바탕은 부르는 쪽이 칠한다 (높이를 먼저 재고 다시 그린다, share-image.ts).
 * 돌려주는 값은 아래 여백까지 넣은 전체 높이다.
 */
export function drawShareCard(ctx: ShareCanvas, card: ShareCard, theme: ShareTheme): number {
  ctx.textBaseline = 'alphabetic';
  let y = drawHeader(ctx, card, theme, LAYOUT.pad + TEXT.service.size);
  y = drawChart(ctx, card.columns, theme, y + LAYOUT.gap);
  y = drawElements(ctx, card, theme, y);
  y = drawFooter(ctx, card, theme, y);
  return Math.ceil(y - TEXT.small.line + LAYOUT.pad);
}
