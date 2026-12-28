/**
 * 제목 글꼴 받기 (T16.1, T16.2): Google Fonts에서 display-text.ts의 글자만 담은 woff2 세 개를 받는다.
 * 보내는 것은 화면에 이미 보이는 제목 글자뿐이다. 받은 글자는 display-glyphs.json에 적고 시험이 견준다.
 *
 * 실행 (저장소 루트): pnpm fonts:display
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import pino from 'pino';

import {
  HANGUL_DISPLAY_TEXTS,
  HANJA_DISPLAY_TEXTS,
  SECTION_DISPLAY_TEXTS,
} from '../src/lib/display-text';

const logger = pino({ name: 'fetch-display-fonts' });

const CSS_ENDPOINT = 'https://fonts.googleapis.com/css2';
/** 일반 브라우저 이름. 짧게 줄이면 woff2가 아니라 세 배 큰 ttf를 준다 */
const BROWSER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
/** 글자 목록 파일의 들여쓰기 */
const INDENT = 2;
const FONT_DIR = new URL('../src/assets/fonts/', import.meta.url);

/** 앞 파일에 없는 글자만 */
function withoutFirst(texts: readonly string[]): string[] {
  const first = new Set(HANGUL_DISPLAY_TEXTS.join(''));
  return Array.from(texts.join('')).filter((character) => !first.has(character));
}

/** 받을 글꼴 */
const FONTS = [
  { file: 'hahmlet-display', family: 'Hahmlet:wght@700', texts: HANGUL_DISPLAY_TEXTS },
  {
    file: 'hahmlet-sections',
    family: 'Hahmlet:wght@700',
    texts: withoutFirst(SECTION_DISPLAY_TEXTS),
  },
  { file: 'noto-serif-kr-display', family: 'Noto Serif KR:wght@700', texts: HANJA_DISPLAY_TEXTS },
] as const;

/** 겹치지 않게 모아 차례대로 놓은 글자 */
function glyphsOf(texts: readonly string[]): string {
  return [...new Set(texts.join(''))].sort().join('');
}

/** 주소에서 받는다. 실패하면 멈춘다 */
async function fetchOk(url: string): Promise<Response> {
  const response = await fetch(url, { headers: { 'User-Agent': BROWSER_AGENT } });
  if (!response.ok) throw new Error(`받지 못했습니다 (${String(response.status)}): ${url}`);
  return response;
}

/** 글꼴 하나: 스타일시트에서 woff2 주소를 찾아 받는다 */
async function downloadFont(family: string, glyphs: string): Promise<Uint8Array> {
  const query = new URLSearchParams({ family, text: glyphs }).toString();
  const css = await (await fetchOk(`${CSS_ENDPOINT}?${query}`)).text();
  const url = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\) format\('woff2'\)/.exec(css)?.[1];
  if (url === undefined) throw new Error(`woff2 주소가 없습니다: ${family}`);
  return new Uint8Array(await (await fetchOk(url)).arrayBuffer());
}

const glyphsByFile: Record<string, string> = {};
for (const { file, family, texts } of FONTS) {
  const glyphs = glyphsOf(texts);
  const font = await downloadFont(family, glyphs);
  writeFileSync(fileURLToPath(new URL(`${file}.woff2`, FONT_DIR)), font);
  glyphsByFile[file] = glyphs;
  logger.info({ file, bytes: font.length, glyphs: glyphs.length }, '제목 글꼴을 받았습니다');
}
writeFileSync(
  fileURLToPath(new URL('display-glyphs.json', FONT_DIR)),
  `${JSON.stringify(glyphsByFile, null, INDENT)}\n`,
);
