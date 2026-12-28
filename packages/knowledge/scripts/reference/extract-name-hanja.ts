/**
 * 인명용 한자와 획수 추출 (pnpm reference:extract:name-hanja, T11.5).
 * 대법원 인명용 한자 조회 결과(DV-D68)와 Unihan(DV-D12)을 data/reference/name-hanja/raw/에 둔 뒤 실행한다.
 * 획수는 강희자전 부수의 본디 획수에 나머지 획수를 더한 원획이다 (氵은 水 4획, 艹은 艸 6획).
 */
import { join } from 'node:path';

import { datasetDirectory, todayInKorea, updateMeta, writeCsv } from './dataset-writer';
import { readRawFile } from './raw-file';

const DATASET_ID = 'name-hanja';
const LIST_NAME = 'data-gov.csv';
const UNIHAN_NAME = 'Unihan_IRGSources.txt';
const HEADER = ['reading', 'hanja', 'radical', 'strokes', 'common'];
/** KS X 1001에 든 한자의 Unihan 출처 머리 */
const COMMON_SOURCE = 'K0-';
const READING_PATTERN = /^[가-힣]$/;
const RADICAL_PATTERN = /^(\d+)'*\.(-?\d+)/;
const HEX = 16;

/** 강희자전 부수의 획수: 획수마다 마지막 부수의 번호 */
const RADICAL_STROKE_ENDS = '6 29 60 94 117 146 166 175 186 194 200 204 208 210 211 213 214'
  .split(' ')
  .map(Number);

/**
 * 成이 든 글자. Unihan은 成을 6획으로 세지만 강희자전은 戈부 3획(모두 7획)이라 한 획을 더한다
 */
const EXTRA_STROKE_CHARACTERS = new Set('成城晟盛誠娍珹宬筬郕鋮');

/** 부수의 본디 획수 */
function radicalStrokesOf(radical: number): number {
  return RADICAL_STROKE_ENDS.findIndex((end) => radical <= end) + 1;
}

/** Unihan에서 글자마다 쓰는 값 */
interface Glyph {
  radical?: number;
  strokes?: number;
  common?: boolean;
}

/** Unihan의 부수·획수와 KS X 1001 여부 */
function readGlyphs(text: string): Map<string, Glyph> {
  const glyphs = new Map<string, Glyph>();
  for (const line of text.split('\n')) {
    const [code = '', field, value = ''] = line.trim().split('\t');
    if (!code.startsWith('U+') || (field !== 'kRSUnicode' && field !== 'kIRG_KSource')) continue;
    const character = String.fromCodePoint(Number.parseInt(code.slice('U+'.length), HEX));
    const glyph = glyphs.get(character) ?? {};
    if (field === 'kIRG_KSource') glyph.common = value.startsWith(COMMON_SOURCE);
    else {
      const [, radical = '', rest = ''] = RADICAL_PATTERN.exec(value) ?? [];
      glyph.radical = Number(radical);
      glyph.strokes = radicalStrokesOf(glyph.radical) + Number(rest);
    }
    glyphs.set(character, glyph);
  }
  return glyphs;
}

/** 목록 한 줄의 읽는 소리들과 한자. 소리가 여럿이면 쉼표로 이어져 따옴표 안에 있다 */
function parseListLine(line: string): { readings: string[]; hanja: string } {
  const cells = line.trim().split(',');
  const readings = cells
    .map((cell) => cell.replaceAll('"', ''))
    .filter((cell) => READING_PATTERN.test(cell));
  return { readings, hanja: cells.at(-1) ?? '' };
}

/** 소리와 한자마다 한 줄. 유니코드에 부수가 없는 칸(글꼴용 부호)은 버린다 */
function rowsOf(list: string, glyphs: ReadonlyMap<string, Glyph>): string[][] {
  const rows = new Map<string, string[]>();
  for (const line of list.split('\n').slice(1)) {
    const { readings, hanja } = parseListLine(line);
    const glyph = glyphs.get(hanja);
    if (glyph?.radical === undefined || glyph.strokes === undefined) continue;
    const { radical, common = false } = glyph;
    const strokes = glyph.strokes + (EXTRA_STROKE_CHARACTERS.has(hanja) ? 1 : 0);
    for (const reading of readings) {
      const cells = [reading, hanja, String(radical), String(strokes), String(common)];
      rows.set(`${reading}${hanja}`, cells);
    }
  }
  return [...rows.entries()].sort(([a], [b]) => (a < b ? -1 : 1)).map(([, cells]) => cells);
}

/** 명령 진입점 */
function main(): void {
  const list = readRawFile(DATASET_ID, LIST_NAME);
  const unihan = readRawFile(DATASET_ID, UNIHAN_NAME);
  const rows = rowsOf(list.text, readGlyphs(unihan.text));
  writeCsv(join(datasetDirectory(DATASET_ID), 'characters.csv'), HEADER, rows);
  const characters = new Set(rows.map(([, hanja]) => hanja)).size;
  updateMeta(DATASET_ID, {
    collectedAt: todayInKorea(),
    coverage: `한자 ${String(characters)}자, 소리와 한자의 짝 ${String(rows.length)}개`,
    note: `원본 ${list.label}, ${unihan.label}. 원본은 raw/에 두고 커밋하지 않는다.`,
  });
  process.stdout.write(`${DATASET_ID} · ${String(characters)}자 · ${String(rows.length)}짝\n`);
}

main();
