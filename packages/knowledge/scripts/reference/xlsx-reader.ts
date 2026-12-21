/**
 * 최소 xlsx 읽기 (T1.7): 첫 워크시트의 칸 값을 문자열로 읽는다.
 * xlsx는 zip 안의 XML이다. 중앙 디렉터리로 항목을 찾아 node:zlib로 풀고, 공유 문자열·셀 값만 정규식으로 뽑는다.
 * 서식·수식·병합·여러 시트는 다루지 않는다 (기상청 동네예보 지점 좌표 파일처럼 값만 있는 표 전용).
 */
import { inflateRawSync } from 'node:zlib';

/** zip 서명 */
const END_OF_CENTRAL_DIRECTORY = 0x06054b50;
const CENTRAL_DIRECTORY_ENTRY = 0x02014b50;
const LOCAL_FILE_HEADER = 0x04034b50;

/** zip 끝 레코드 최소 길이와 주석 최대 길이 */
const END_RECORD_LENGTH = 22;
const MAX_COMMENT_LENGTH = 0xffff;

/** 끝 레코드 안의 위치: 항목 수, 중앙 디렉터리 시작 */
const END_ENTRY_COUNT = 10;
const END_DIRECTORY_OFFSET = 16;

/** 중앙 디렉터리 항목 안의 위치 */
const ENTRY_METHOD = 10;
const ENTRY_COMPRESSED_SIZE = 20;
const ENTRY_NAME_LENGTH = 28;
const ENTRY_EXTRA_LENGTH = 30;
const ENTRY_COMMENT_LENGTH = 32;
const ENTRY_LOCAL_OFFSET = 42;
const ENTRY_HEADER_LENGTH = 46;

/** 로컬 헤더 안의 위치 */
const LOCAL_NAME_LENGTH = 26;
const LOCAL_EXTRA_LENGTH = 28;
const LOCAL_HEADER_LENGTH = 30;

/** 압축 방식: 저장 / deflate */
const METHOD_STORED = 0;
const METHOD_DEFLATE = 8;

/** 시트 경로 */
const SHARED_STRINGS_PATH = 'xl/sharedStrings.xml';
const FIRST_SHEET_PATH = 'xl/worksheets/sheet1.xml';

/** 한 행: 열 문자(A, B, …) → 값 */
export type SheetRow = Readonly<Record<string, string>>;

/** zip 끝 레코드 위치를 뒤에서부터 찾는다 */
function findEndRecord(zip: Buffer): number {
  const lowest = Math.max(0, zip.length - END_RECORD_LENGTH - MAX_COMMENT_LENGTH);
  for (let index = zip.length - END_RECORD_LENGTH; index >= lowest; index -= 1) {
    if (zip.readUInt32LE(index) === END_OF_CENTRAL_DIRECTORY) return index;
  }
  throw new Error('zip 끝 레코드를 찾지 못했습니다 (xlsx가 아닙니다)');
}

/** 로컬 헤더 위치의 항목 데이터를 푼다 */
function entryData(zip: Buffer, localOffset: number, method: number, size: number): Buffer {
  if (zip.readUInt32LE(localOffset) !== LOCAL_FILE_HEADER) throw new Error('zip 로컬 헤더 오류');
  const start =
    localOffset +
    LOCAL_HEADER_LENGTH +
    zip.readUInt16LE(localOffset + LOCAL_NAME_LENGTH) +
    zip.readUInt16LE(localOffset + LOCAL_EXTRA_LENGTH);
  const raw = zip.subarray(start, start + size);
  if (method === METHOD_STORED) return raw;
  if (method === METHOD_DEFLATE) return inflateRawSync(raw);
  throw new Error(`지원하지 않는 zip 압축 방식: ${String(method)}`);
}

/** zip 항목 이름 → 풀린 내용 */
export function readZipEntries(zip: Buffer): Map<string, Buffer> {
  const end = findEndRecord(zip);
  const count = zip.readUInt16LE(end + END_ENTRY_COUNT);
  const entries = new Map<string, Buffer>();
  let cursor = zip.readUInt32LE(end + END_DIRECTORY_OFFSET);
  for (let entry = 0; entry < count; entry += 1) {
    if (zip.readUInt32LE(cursor) !== CENTRAL_DIRECTORY_ENTRY) throw new Error('zip 디렉터리 오류');
    const nameLength = zip.readUInt16LE(cursor + ENTRY_NAME_LENGTH);
    const nameStart = cursor + ENTRY_HEADER_LENGTH;
    const name = zip.toString('utf8', nameStart, nameStart + nameLength);
    const method = zip.readUInt16LE(cursor + ENTRY_METHOD);
    const size = zip.readUInt32LE(cursor + ENTRY_COMPRESSED_SIZE);
    entries.set(name, entryData(zip, zip.readUInt32LE(cursor + ENTRY_LOCAL_OFFSET), method, size));
    cursor =
      nameStart +
      nameLength +
      zip.readUInt16LE(cursor + ENTRY_EXTRA_LENGTH) +
      zip.readUInt16LE(cursor + ENTRY_COMMENT_LENGTH);
  }
  return entries;
}

/** XML 엔티티를 푼다 */
function decodeXml(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

/** <t> 요소들의 글자를 이어 붙인다 */
function textRuns(xml: string): string {
  return [...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)]
    .map((match) => decodeXml(match[1] ?? ''))
    .join('');
}

/** 공유 문자열 목록 */
function sharedStrings(xml: string): string[] {
  return [...xml.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((match) => textRuns(match[1] ?? ''));
}

/** 셀 하나의 값: 공유 문자열 / 인라인 문자열 / 숫자 그대로 */
function cellValue(attributes: string, body: string, strings: readonly string[]): string {
  const type = /\bt="([^"]*)"/.exec(attributes)?.[1];
  if (type === 'inlineStr') return textRuns(body);
  const raw = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1];
  if (raw === undefined) return '';
  if (type !== 's') return decodeXml(raw);
  const shared = strings[Number(raw)];
  if (shared === undefined) throw new Error(`공유 문자열 번호가 범위 밖입니다: ${raw}`);
  return shared;
}

/** 첫 워크시트의 행들 (빈 칸은 키가 없다) */
export function readFirstSheet(xlsx: Buffer): SheetRow[] {
  const entries = readZipEntries(xlsx);
  const sheet = entries.get(FIRST_SHEET_PATH)?.toString('utf8');
  if (sheet === undefined) throw new Error(`${FIRST_SHEET_PATH}가 없습니다`);
  const strings = sharedStrings(entries.get(SHARED_STRINGS_PATH)?.toString('utf8') ?? '');
  return [...sheet.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)].map((row) => {
    const cells: Record<string, string> = {};
    for (const cell of (row[1] ?? '').matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attributes = cell[1] ?? '';
      const column = /\br="([A-Z]+)\d+"/.exec(attributes)?.[1];
      const value = cellValue(attributes, cell[2] ?? '', strings);
      if (column !== undefined && value !== '') cells[column] = value;
    }
    return cells;
  });
}
