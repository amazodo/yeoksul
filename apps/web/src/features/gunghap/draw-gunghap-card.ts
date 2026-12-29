/**
 * 궁합 이미지 그리기 (T10.6). 위에서 아래로 머리 → 사이를 부르는 한 줄 → 두 사람의 일주 → 풀이 → 안내를 쌓는다.
 * 치수·글자 크기·글자 칸은 결과 이미지와 같은 부품(features/share/draw-base.ts)을 쓴다.
 */
import { SERVICE_NAME } from '@/lib/site';
import {
  drawAddress,
  drawCell,
  drawFinePrint,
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
} from '@/features/share/draw-base';
import {
  glyphHanja,
  type ShareFileInfo,
  type ShareImageSource,
} from '@/features/share/share-image';

import type {
  GunghapCard,
  GunghapCardParty,
  GunghapCardPoint,
  GunghapCardSection,
} from './gunghap-card';

/** 저장·공유할 파일 (개인정보 없음) */
export const GUNGHAP_FILE: ShareFileInfo = {
  name: 'kodosa-gunghap.png',
  title: `${SERVICE_NAME} 궁합`,
};

/** 두 사람 칸의 치수 (px). 210 × 4 + 24 × 2 + 48 = 본문 폭 936 */
const PARTY = { cellWidth: 210, width: 444, gap: 48, neededTop: 48 } as const;
/** 해 볼 방법 왼쪽 막대와 들여쓰기 (px) */
const REMEDY = { bar: 4, indent: 28 } as const;
/** 풀이 한 점 안의 틈: 오행 이름 아래, 해 볼 방법 위 (px) */
const POINT = { elementGap: 12, remedyGap: 8 } as const;
/** 해 볼 방법 앞에 붙는 말 (화면과 같다) */
const REMEDY_LABEL = '해 볼 방법: ';

/** 한자가 섞인 글의 글꼴: 한글은 기기 고딕, 거기 없는 한자는 한자 웹폰트 */
function mixedFamily({ fonts }: ShareTheme): string {
  return `${fonts.sans}, ${fonts.hanja}`;
}

/** 한 사람: 이름, 일간·일지 칸, 필요한 기운. 다 그린 y를 돌려준다 */
function drawParty(
  ctx: ShareCanvas,
  party: GunghapCardParty,
  theme: ShareTheme,
  left: number,
  top: number,
): number {
  const { palette, fonts } = theme;
  const center = left + PARTY.width / LAYOUT_HALVES;
  const labelTop = top + TEXT.heading.line;
  const cellTop = labelTop + LAYOUT.gap;
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.foreground;
  line(ctx, party.name, center, top, TEXT.heading, fonts.sans);
  const cells = [
    { label: '일간', glyph: party.stem },
    { label: '일지', glyph: party.branch },
  ];
  cells.forEach(({ label, glyph }, index) => {
    const x = left + index * (PARTY.cellWidth + LAYOUT.gap);
    ctx.fillStyle = palette.muted;
    line(ctx, label, x + PARTY.cellWidth / LAYOUT_HALVES, labelTop, TEXT.label, fonts.sans);
    drawCell(ctx, glyph, { x, y: cellTop, width: PARTY.cellWidth }, theme, false);
  });
  const neededY = cellTop + LAYOUT.cellHeight + PARTY.neededTop;
  ctx.fillStyle = palette.foreground;
  line(ctx, party.needed, center, neededY, TEXT.label, mixedFamily(theme));
  ctx.textAlign = 'left';
  return neededY;
}

/** 두 사람 사이를 부르는 한 줄과 함께 해 볼 일 (T18.7) */
function drawLine(ctx: ShareCanvas, card: GunghapCard, theme: ShareTheme, top: number): number {
  ctx.fillStyle = theme.palette.primary;
  const y = paragraph(ctx, card.line.headline, top + LAYOUT.gap, TEXT.lead, theme);
  ctx.fillStyle = theme.palette.foreground;
  return paragraph(ctx, card.line.tip, y, TEXT.body, theme) + LAYOUT.gap;
}

/** 두 사람을 나란히 그린다 */
function drawParties(ctx: ShareCanvas, card: GunghapCard, theme: ShareTheme, top: number): number {
  const bottoms = card.parties.map((party, index) =>
    drawParty(ctx, party, theme, LAYOUT.pad + index * (PARTY.width + PARTY.gap), top),
  );
  return Math.max(top, ...bottoms) + LAYOUT.section + LAYOUT.gap;
}

/** 해 볼 방법: 왼쪽에 막대를 긋고 들여 쓴다 */
function drawRemedy(ctx: ShareCanvas, text: string, theme: ShareTheme, top: number): number {
  const { palette } = theme;
  ctx.fillStyle = palette.foreground;
  const bottom = paragraph(ctx, `${REMEDY_LABEL}${text}`, top, TEXT.body, theme, {
    x: LAYOUT.pad + REMEDY.indent,
    width: LAYOUT.content - REMEDY.indent,
    family: mixedFamily(theme),
  });
  ctx.fillStyle = palette.primary;
  ctx.fillRect(LAYOUT.pad, top - TEXT.body.size, REMEDY.bar, bottom - top);
  return bottom;
}

/** 풀이 한 점: 오행 이름, 풀이, 해 볼 방법 */
function drawPoint(
  ctx: ShareCanvas,
  point: GunghapCardPoint,
  theme: ShareTheme,
  top: number,
): number {
  const family = mixedFamily(theme);
  let y = top;
  if (point.elements !== null) {
    ctx.fillStyle = theme.palette.muted;
    y = paragraph(ctx, point.elements, y, TEXT.strongNote, theme, { family }) + POINT.elementGap;
  }
  ctx.fillStyle = theme.palette.foreground;
  y = paragraph(ctx, point.reading, y, TEXT.body, theme, { family });
  if (point.remedy !== null) y = drawRemedy(ctx, point.remedy, theme, y + POINT.remedyGap);
  return y + LAYOUT.gap;
}

/** 풀이 한 묶음 */
function drawSection(
  ctx: ShareCanvas,
  section: GunghapCardSection,
  theme: ShareTheme,
  top: number,
): number {
  ctx.fillStyle = theme.palette.foreground;
  let y = paragraph(ctx, section.title, top, TEXT.section, theme);
  for (const point of section.points) y = drawPoint(ctx, point, theme, y);
  return y + LAYOUT.gap;
}

/** 궁합 이미지를 그리고 아래 여백까지 넣은 전체 높이를 돌려준다 */
export function drawGunghapCard(ctx: ShareCanvas, card: GunghapCard, theme: ShareTheme): number {
  ctx.textBaseline = 'alphabetic';
  let y = drawHeader(ctx, card, theme, FIRST_LINE);
  y = drawLine(ctx, card, theme, y);
  y = drawParties(ctx, card, theme, y + LAYOUT.gap);
  for (const section of card.sections) y = drawSection(ctx, section, theme, y);
  ctx.fillStyle = theme.palette.muted;
  for (const text of card.notes) y = paragraph(ctx, text, y, TEXT.note, theme);
  y = drawAddress(ctx, card.address, theme, y);
  return imageHeight(drawFinePrint(ctx, [card.settings, card.disclaimer], theme, y));
}

/** 궁합 이미지 내용 → 그릴 이미지 */
export function gunghapImageOf(card: GunghapCard): ShareImageSource {
  return {
    hanja: glyphHanja(card.parties.flatMap((party) => [party.stem, party.branch])),
    draw: (ctx, theme) => drawGunghapCard(ctx, card, theme),
  };
}
