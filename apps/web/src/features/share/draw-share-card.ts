/**
 * 결과 이미지 그리기 (T6.3). 위에서 아래로 글줄을 쌓고, 다 그린 높이를 돌려준다.
 * 함께 쓰는 부품은 draw-base.ts에 있다.
 */
import {
  drawAddress,
  drawCell,
  drawFinePrint,
  finePrintOf,
  drawHeader,
  FIRST_LINE,
  imageHeight,
  LAYOUT,
  LAYOUT_HALVES,
  line,
  paragraph,
  TEXT,
  type ShareCanvas,
  type ShareTheme,
} from './draw-base';
import type { ShareCard, ShareColumn } from './share-card';

/** 풀이 네 줄의 이름 칸 폭 (px) */
const LINE_LABEL_WIDTH = 176;

/** 풀이 네 줄: 이름을 왼쪽에 작게, 한마디를 크게 (T18.7) */
function drawLines(ctx: ShareCanvas, card: ShareCard, theme: ShareTheme, top: number): number {
  const { palette, fonts } = theme;
  let y = top;
  for (const { label, headline } of card.lines) {
    ctx.fillStyle = palette.muted;
    line(ctx, label, LAYOUT.pad, y, TEXT.label, fonts.sans);
    ctx.fillStyle = palette.primary;
    y = paragraph(ctx, headline, y, TEXT.section, theme, {
      x: LAYOUT.pad + LINE_LABEL_WIDTH,
      width: LAYOUT.content - LINE_LABEL_WIDTH,
    });
  }
  return y + LAYOUT.gap;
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

/** 요약·안내·주소·계산 기준·면책 문구 */
function drawFooter(ctx: ShareCanvas, card: ShareCard, theme: ShareTheme, top: number): number {
  const { palette } = theme;
  let y = top;
  ctx.fillStyle = palette.foreground;
  for (const text of card.summary) y = paragraph(ctx, text, y, TEXT.body, theme);
  ctx.fillStyle = palette.muted;
  for (const text of card.notes) y = paragraph(ctx, text, y, TEXT.note, theme);
  y = drawAddress(ctx, card.address, theme, y);
  return drawFinePrint(ctx, finePrintOf(card), theme, y);
}

/**
 * 결과 이미지를 그린다. 바탕은 부르는 쪽이 칠한다 (높이를 먼저 재고 다시 그린다, share-image.ts).
 * 돌려주는 값은 아래 여백까지 넣은 전체 높이다.
 */
export function drawShareCard(ctx: ShareCanvas, card: ShareCard, theme: ShareTheme): number {
  ctx.textBaseline = 'alphabetic';
  const birthLines = card.birthLine === null ? [] : [card.birthLine];
  let y = drawHeader(ctx, { ...card, birthLines }, theme, FIRST_LINE);
  y = drawLines(ctx, card, theme, y + LAYOUT.gap);
  y = drawChart(ctx, card.columns, theme, y);
  y = drawElements(ctx, card, theme, y);
  return imageHeight(drawFooter(ctx, card, theme, y));
}
