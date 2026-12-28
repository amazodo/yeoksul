/**
 * 『역경』의 괘사와 효사 추출 (pnpm reference:extract:iching, T12.5).
 * Project Gutenberg #25501 평문(DV-D39)을 data/reference/iching-text/raw/pg25501.txt에 둔 뒤 실행한다.
 * 괘마다 괘사 하나와 효사 여섯(건·곤은 用九·用六까지)을 뽑고, 글에 나온 길흉의 말을 찾아 texts.csv로 쓴다.
 */
import { join } from 'node:path';

import { datasetDirectory, todayInKorea, updateMeta, writeCsv } from './dataset-writer';
import { readRawFile } from './raw-file';

const DATASET_ID = 'iching-text';
const RAW_NAME = 'pg25501.txt';
const HEADER = ['hexagram', 'place', 'text', 'signs'];
const HEXAGRAM_COUNT = 64;
/** 괘사 64, 효사 384, 用九·用六 */
const EXPECTED_ROWS = 450;

const HEADING_PATTERN = /^第.*卦$/;
const LINE_PATTERN = /^(初|[九六][二三四五]|上|用)[九六]?[：:](.*)$/;
const COMMENTARY_PATTERN = /^(彖|象|文言)/;
/** 효 이름의 글자 → 자리 */
const PLACES: Readonly<Record<string, string>> = {
  初: 'first',
  二: 'second',
  三: 'third',
  四: 'fourth',
  五: 'fifth',
  上: 'top',
  用: 'all',
};

/**
 * 길흉의 말을 찾는 차례 (긴 말부터). 말이 null이면 길흉의 말이 아니라서 지운다: 凶事는 흉한 일, 用亨·亨祀는 제사.
 * 無吉은 井괘 上六의 입력 오류로, 통행본의 元吉로 읽는다
 */
const SIGN_PATTERNS: readonly (readonly [RegExp, string | null])[] = [
  [/元吉|無吉/g, '元吉'],
  [/大吉/g, '大吉'],
  [/無攸利/g, '無攸利'],
  [/無不利/g, '無不利'],
  [/不利/g, '不利'],
  [/元，?亨/g, '元亨'],
  [/無咎|何咎|匪咎|何其咎|無大咎/g, '無咎'],
  [/悔亡/g, '悔亡'],
  [/無悔|無祗悔/g, '無悔'],
  [/勿恤/g, '勿恤'],
  [/無眚/g, '無眚'],
  [/終亂/g, '終亂'],
  [/凶事|用亨|享|亨祀/g, null],
  [/吉/g, '吉'],
  [/凶/g, '凶'],
  [/悔/g, '悔'],
  [/吝/g, '吝'],
  [/厲/g, '厲'],
  [/災/g, '災'],
  [/眚/g, '眚'],
  [/亨/g, '亨'],
  [/利/g, '利'],
];

/** 괘 하나의 글: 자리 → 글 */
type HexagramTexts = Map<string, string>;

/** 글에 나온 길흉의 말을 나온 차례로 */
function signsOf(text: string): string[] {
  const found: { index: number; word: string }[] = [];
  let rest = text;
  for (const [pattern, word] of SIGN_PATTERNS) {
    rest = rest.replace(pattern, (match, index: number) => {
      if (word !== null) found.push({ index, word });
      return '＿'.repeat(match.length);
    });
  }
  return found.sort((a, b) => a.index - b.index).map((item) => item.word);
}

/** 효 줄이면 자리와 글 */
function parseLine(line: string): { place: string; text: string } | null {
  const [, name = '', text = ''] = LINE_PATTERN.exec(line) ?? [];
  const place = PLACES[name.at(-1) ?? ''];
  return place === undefined ? null : { place, text };
}

/** 괘 하나의 줄들 → 괘사와 효사. 단전·상전·문언은 건너뛴다 */
function textsOf(lines: readonly string[]): HexagramTexts {
  const texts: HexagramTexts = new Map([['whole', '']]);
  let current: string | null = 'whole';
  for (const line of lines) {
    const parsed = parseLine(line);
    if (parsed !== null && !texts.has(parsed.place)) {
      texts.set(parsed.place, parsed.text);
      current = parsed.place;
    } else if (COMMENTARY_PATTERN.test(line)) current = null;
    else if (current !== null) texts.set(current, `${texts.get(current) ?? ''}${line}`);
  }
  return texts;
}

/** 원문 전체 → 괘마다의 글 */
function parseBook(text: string): HexagramTexts[] {
  const lines = text.split(/\r?\n/).map((line) => line.trim());
  const starts = lines.flatMap((line, index) => (HEADING_PATTERN.test(line) ? [index] : []));
  return starts.map((start, order) => {
    const body = lines.slice(start + 1, starts[order + 1]).filter((line) => line !== '');
    // 첫 줄은 괘 이름이다. 恆괘는 이름 줄이 없고 괘사로 바로 시작한다
    return textsOf(body[0]?.includes('：') === true ? body : body.slice(1));
  });
}

/** 명령 진입점 */
function main(): void {
  const raw = readRawFile(DATASET_ID, RAW_NAME);
  const hexagrams = parseBook(raw.text);
  const rows = hexagrams.flatMap((texts, index) =>
    [...texts].map(([place, text]) => [String(index + 1), place, text, signsOf(text).join(' ')]),
  );
  if (hexagrams.length !== HEXAGRAM_COUNT || rows.length !== EXPECTED_ROWS) {
    throw new Error(`괘 ${String(hexagrams.length)}개, 글 ${String(rows.length)}개를 찾았습니다`);
  }
  writeCsv(join(datasetDirectory(DATASET_ID), 'texts.csv'), HEADER, rows);
  updateMeta(DATASET_ID, {
    collectedAt: todayInKorea(),
    note: `원본 ${raw.label}. 원본은 raw/에 두고 커밋하지 않는다.`,
  });
  process.stdout.write(`${DATASET_ID} · 글 ${String(rows.length)}개\n`);
}

main();
