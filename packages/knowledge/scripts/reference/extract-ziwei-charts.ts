/**
 * iztro로 만든 자미두수 명반 120개 추출 (pnpm reference:extract:ziwei, T14.5).
 * 공개 저장소(DV-D54, MIT)의 iztro_cases.json을 data/reference/ziwei-charts/raw/에 둔 뒤 실행한다.
 * 우리가 놓는 별 스물여덟과 명궁·신궁·오행국·사화, 성별, 대한이 시작하는 나이, 큰 별의 밝기만 우리 이름으로
 * 바꿔 charts.csv로 쓴다 (별 넷과 대한, 밝기는 T14.6에서 더함).
 */
import { join } from 'node:path';

import { ZIWEI_STARS, ZIWEI_TRANSFORMS } from '../../src/schema/ziwei-facts';
import { datasetDirectory, todayInKorea, updateMeta, writeCsv } from './dataset-writer';
import { readRawFile } from './raw-file';

const DATASET_ID = 'ziwei-charts';
const RAW_NAME = 'iztro_cases.json';
const HEADER = [
  ...['id', 'birth', 'lunar', 'life', 'body', 'bureau', 'stars', 'transforms'],
  ...['sex', 'decades', 'lights'],
];
const ID_DIGITS = 3;

/** 별의 간체 이름, 우리 표의 차례 (iztro는 天空을 地空이라 부른다) */
const STAR_NAMES =
  '紫微 天机 太阳 武曲 天同 廉贞 天府 太阴 贪狼 巨门 天相 天梁 七杀 破军 文昌 文曲 左辅 右弼 禄存 擎羊 陀罗 天马 地劫 地空 天魁 天钺 火星 铃星'.split(
    ' ',
  );
/** 사화의 간체 이름, 우리 차례 */
const TRANSFORM_NAMES = ['禄', '权', '科', '忌'];
/** 밝기의 간체 이름과 우리 이름 */
const LIGHT_NAMES: Readonly<Record<string, string>> = {
  庙: '묘',
  旺: '왕',
  得地: '득',
  利: '이',
  平: '평',
  不得地: '불',
  落陷: '함',
};
const DIGITS = '〇一二三四五六七八九';
/** 음력 날짜의 앞 글자: 初八, 十一, 二十, 廿四, 三十 */
const DAY_TENS: Readonly<Record<string, number>> = { 初: 0, 十: 10, 廿: 20 };
const MONTHS = '正二三四五六七八九十冬腊';
const LUNAR_PATTERN = /^(.{4})年(闰?)(.)月(..)$/;

/** 원본의 명반 하나 (쓰는 칸만) */
interface RawCase {
  readonly input: Readonly<Record<'birth_time' | 'gender', string>>;
  readonly iztro: {
    readonly lunar: string;
    readonly ming: string;
    readonly shen: string;
    readonly ju: string;
    readonly stars: Readonly<Record<string, string>>;
    readonly sihua: Readonly<Record<string, string>>;
    readonly brightness: Readonly<Record<string, string>>;
    /** 子부터 亥까지 그 궁에서 대한이 시작하는 나이 */
  } & Readonly<Record<'decadal_starts', readonly number[]>>;
}

/** 3 → '03' */
function twoDigits(value: number): string {
  return String(value).padStart('00'.length, '0');
}

/** '廿四' → 24 */
function lunarDayOf(text: string): number {
  const special: Readonly<Record<string, number>> = { 初十: 10, 二十: 20, 三十: 30 };
  const [tens = '', ones = ''] = text;
  return special[text] ?? (DAY_TENS[tens] ?? Number.NaN) + DIGITS.indexOf(ones);
}

/** '一九七一年闰五月廿四' → '1971-L05-24' (윤달은 L) */
function lunarDateOf(text: string): string {
  const [, year = '', leap = '', month = '', day = ''] = LUNAR_PATTERN.exec(text) ?? [];
  const yearNumber = Array.from(year, (digit) => String(DIGITS.indexOf(digit))).join('');
  const monthNumber = MONTHS.indexOf(month) + 1;
  const dayNumber = lunarDayOf(day);
  if (monthNumber === 0 || Number.isNaN(dayNumber)) throw new Error(`음력 날짜: ${text}`);
  const leapMark = leap === '' ? '' : 'L';
  return `${yearNumber}-${leapMark}${twoDigits(monthNumber)}-${twoDigits(dayNumber)}`;
}

/** 간체 이름의 별 → 우리 이름. 우리 표에 없는 별(左辅科 같은 사화의 별은 있다)은 예외 */
function starIdOf(name: string): string {
  const id = ZIWEI_STARS[STAR_NAMES.indexOf(name)];
  if (id === undefined) throw new Error(`모르는 별: ${name}`);
  return id;
}

/** 성별, 대한이 시작하는 나이, 큰 별의 밝기 */
function limitCellsOf({ input, iztro }: RawCase): string[] {
  const lights = Object.entries(iztro.brightness).map(([star, name]) => {
    const light = LIGHT_NAMES[name];
    if (light === undefined) throw new Error(`모르는 밝기: ${name}`);
    return `${starIdOf(star)}:${light}`;
  });
  return [
    input.gender === '女' ? 'female' : 'male',
    iztro.decadal_starts.join(' '),
    lights.join(' '),
  ];
}

/** 명반 하나 → CSV 한 줄 */
function rowOf(raw: RawCase, index: number): string[] {
  const { input, iztro } = raw;
  const stars = STAR_NAMES.map((name) => `${starIdOf(name)}:${iztro.stars[name] ?? ''}`);
  const transforms = Object.entries(iztro.sihua).map(
    ([star, name]) => [TRANSFORM_NAMES.indexOf(name), starIdOf(star)] as const,
  );
  return [
    `iztro-${String(index + 1).padStart(ID_DIGITS, '0')}`,
    input.birth_time.replace(' ', 'T'),
    lunarDateOf(iztro.lunar),
    iztro.ming,
    iztro.shen,
    iztro.ju,
    stars.join(' '),
    transforms
      .sort(([a], [b]) => a - b)
      .map(([order, star]) => `${ZIWEI_TRANSFORMS[order] ?? ''}:${star}`)
      .join(' '),
    ...limitCellsOf(raw),
  ];
}

/** 명령 진입점 */
function main(): void {
  const raw = readRawFile(DATASET_ID, RAW_NAME);
  const { cases } = JSON.parse(raw.text) as { readonly cases: readonly RawCase[] };
  writeCsv(join(datasetDirectory(DATASET_ID), 'charts.csv'), HEADER, cases.map(rowOf));
  updateMeta(DATASET_ID, {
    collectedAt: todayInKorea(),
    note: `원본 ${raw.label}. 원본은 raw/에 두고 커밋하지 않는다. 원본의 잡성(天刑·天姚 등)은 쓰지 않아 옮기지 않았다.`,
  });
  process.stdout.write(`${DATASET_ID} · 명반 ${String(cases.length)}개\n`);
}

main();
