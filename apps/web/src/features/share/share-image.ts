/**
 * 이미지를 브라우저에서 만들고 공유·저장한다 (T6.3, FR-SHARE-01). 결과 이미지와 궁합 이미지(T10.6)가 함께 쓴다.
 * 이미지는 이 기기의 캔버스로만 만들고 서버로 보내지 않는다 (NFR-PRIV-02).
 * 파일 이름과 공유 글에는 생년월일시를 넣지 않는다 (NFR-PRIV-01).
 */
import type { FiveElement } from '@yeoksul/knowledge';

import { SERVICE_NAME } from '@/lib/site';

import { LAYOUT, type ShareCanvas, type SharePalette, type ShareTheme } from './draw-base';
import { drawShareCard } from './draw-share-card';
import type { ShareCard, ShareGlyph } from './share-card';

/** 저장·공유할 파일의 이름과 공유 시트 제목 (개인정보 없음) */
export interface ShareFileInfo {
  readonly name: string;
  readonly title: string;
}

/** 결과 이미지 파일 */
export const SAJU_FILE: ShareFileInfo = {
  name: 'kodosa-saju.png',
  title: `${SERVICE_NAME} 사주 풀이`,
};

/** 그릴 이미지 하나 */
export interface ShareImageSource {
  /** 한자 웹폰트로 그릴 글자 (먼저 받아 둔다) */
  readonly hanja: string;
  /** 그리고 아래 여백까지 넣은 높이를 돌려준다 */
  readonly draw: (ctx: ShareCanvas, theme: ShareTheme) => number;
}

/** 높이를 재는 첫 그리기의 캔버스 높이 (내용보다 넉넉하게) */
const MEASURE_HEIGHT = 4000;

/** 글꼴을 기다리는 최대 시간 (밀리초). 넘으면 이미 받은 글꼴과 기기 글꼴로 그린다 */
const FONT_WAIT_MS = 3000;

/** 이미지 만들기가 멈춘 단계 (실기기에서도 원인을 알 수 있게 화면에 짧게 보인다, T6.7) */
export type ShareFailure = 'canvas' | 'draw' | 'png';

/** 단계가 붙은 이미지 만들기 오류 */
export class ShareImageError extends Error {
  readonly reason: ShareFailure;

  constructor(reason: ShareFailure, options?: ErrorOptions) {
    super(`이미지를 만들지 못했습니다: ${reason}`, options);
    this.name = 'ShareImageError';
    this.reason = reason;
  }
}

const ELEMENTS: readonly FiveElement[] = ['wood', 'fire', 'earth', 'metal', 'water'];

/** :root의 CSS 변수 값 */
function cssVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** 오행마다 CSS 변수 값 (예: --element-wood, --element-wood-strong) */
function elementColors(suffix: string): Record<FiveElement, string> {
  const entries = ELEMENTS.map((element) => [element, cssVar(`--element-${element}${suffix}`)]);
  return Object.fromEntries(entries) as Record<FiveElement, string>;
}

/** 화면과 같은 색·글꼴 (globals.css) */
export function browserTheme(): ShareTheme {
  const palette: SharePalette = {
    background: cssVar('--background'),
    foreground: cssVar('--foreground'),
    muted: cssVar('--muted-foreground'),
    border: cssVar('--border'),
    primary: cssVar('--primary'),
    track: cssVar('--muted'),
    cell: elementColors(''),
    bar: elementColors('-strong'),
  };
  const hanja = cssVar('--font-hanja');
  const fonts = {
    sans: getComputedStyle(document.body).fontFamily,
    hanja,
    ganji: `${cssVar('--font-noto-serif-display')}, ${hanja}`,
  };
  return { palette, fonts };
}

/**
 * 한자 웹폰트로 먼저 그리는 글자: 글자 칸의 간지 (같은 글자는 한 번).
 * 오행 이름·요약의 한자는 화면처럼 기기 고딕이 먼저 그리고, 기기 글꼴에 없으면 화면이 이미 받은
 * Noto 조각을 쓴다
 */
export function glyphHanja(glyphs: readonly (ShareGlyph | null)[]): string {
  return [...new Set(glyphs.flatMap((glyph) => (glyph === null ? [] : [glyph.char])))].join('');
}

/** 결과 이미지의 한자 */
export function cardHanja(card: ShareCard): string {
  return glyphHanja(card.columns.flatMap((column) => [column.stem, column.branch]));
}

/** 결과 이미지 내용 → 그릴 이미지 */
export function sajuImageOf(card: ShareCard): ShareImageSource {
  return { hanja: cardHanja(card), draw: (ctx, theme) => drawShareCard(ctx, card, theme) };
}

/**
 * CSS 글꼴 목록의 첫 글꼴. next/font 변수에는 'Fallback' 글꼴이 붙는데, 이것은 기기 글꼴
 * (local("Times New Roman"))이라 그 글꼴이 없는 기기(안드로이드)에서는 받기 전체가 실패한다 (T6.7)
 */
export function firstFamily(list: string): string {
  return list.split(',')[0]?.trim() ?? '';
}

/** 정해진 시간 뒤에 끝나는 약속 */
function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/**
 * 글자 칸의 간지를 그릴 글꼴을 기다린다 (NFR-WEB-03).
 * 간지 22자가 다 든 제목 한자 파일 하나만 받는다 (T16.2). 글 전체나 목록 전체(--font-hanja)를 넘기면
 * 화면에서 쓰지 않은 한글·TC·오행 한자 조각을 받는다 (T6.3 측정).
 * 화면의 원국표가 같은 파일을 이미 써서 보통은 받을 것이 없다. 받지 못하거나 오래 걸려도
 * 이미지는 만든다 (휴대폰 망이 끊기거나 느릴 때, 이미 받은 글꼴과 기기 글꼴로 그린다)
 */
async function loadFonts(hanja: string): Promise<void> {
  const family = firstFamily(cssVar('--font-noto-serif-display'));
  const loading = (async () => {
    if (hanja !== '' && family !== '') await document.fonts.load(`700 120px ${family}`, hanja);
    await document.fonts.ready;
  })().catch(() => undefined);
  await Promise.race([loading, wait(FONT_WAIT_MS)]);
}

/** 캔버스 → PNG */
function toPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob === null) reject(new ShareImageError('png'));
      else resolve(blob);
    }, 'image/png');
  });
}

/** 이미지 PNG를 만든다: 높이를 먼저 재고, 바탕을 칠해 다시 그린다 */
export async function renderShareImage(source: ShareImageSource): Promise<Blob> {
  const theme = browserTheme();
  await loadFonts(source.hanja);
  const canvas = document.createElement('canvas');
  canvas.width = LAYOUT.width;
  canvas.height = MEASURE_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (ctx === null) throw new ShareImageError('canvas');
  try {
    canvas.height = source.draw(ctx, theme);
    ctx.fillStyle = theme.palette.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    source.draw(ctx, theme);
  } catch (error) {
    throw new ShareImageError('draw', { cause: error });
  }
  return toPng(canvas);
}

/** 공유·저장할 파일 */
export function shareFileOf(blob: Blob, info: ShareFileInfo): File {
  return new File([blob], info.name, { type: 'image/png' });
}

/** 이 기기에서 파일 공유(Web Share)가 되는지 (확인이 오류를 내면 안 되는 것으로 본다) */
export function canShareFile(file: File): boolean {
  try {
    return typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

/** 공유 시트를 연다. 사용자가 닫으면 'cancelled' */
export async function shareFile(file: File, title: string): Promise<'shared' | 'cancelled'> {
  try {
    await navigator.share({ files: [file], title });
    return 'shared';
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    throw error;
  }
}
