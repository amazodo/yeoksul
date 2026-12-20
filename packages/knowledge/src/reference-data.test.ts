/**
 * 수집한 기준 데이터(data/reference)의 내부 일관성 검사 (T1.2).
 * 출처 자료에 오류가 섞였는지 확인한다. 데이터셋이 아직 계획(planned) 상태면 건너뛴다.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { BRANCHES, FULL_CIRCLE_DEGREES, STEMS } from './schema/constants';
import { getTableRows } from './tables';

const REFERENCE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../../../data/reference');
const DAY_MS = 86_400_000;
const SEXAGENARY_CYCLE_LENGTH = 60;
const TERMS_PER_YEAR = 24;
const LONGITUDE_STEP = 15;

/** 데이터셋 폴더의 CSV 파일들을 행 객체로 읽는다 (파일 이름 순) */
function readRows(datasetId: string, prefix: string): Record<string, string>[] {
  const directory = join(REFERENCE_DIR, datasetId);
  if (!existsSync(directory)) return [];
  return readdirSync(directory)
    .filter((name) => name.startsWith(prefix) && name.endsWith('.csv'))
    .sort()
    .flatMap((name) => {
      const [header = '', ...lines] = readFileSync(join(directory, name), 'utf8')
        .trim()
        .split('\n');
      const columns = header.split(',');
      return lines.map((line) => {
        const cells = line.split(',');
        return Object.fromEntries(columns.map((column, index) => [column, cells[index] ?? '']));
      });
    });
}

/** 육십갑자 순번 (甲子 = 0) */
const SEXAGENARY_INDEX = new Map(
  Array.from({ length: SEXAGENARY_CYCLE_LENGTH }, (_, index) => [
    `${STEMS[index % STEMS.length] ?? ''}${BRANCHES[index % BRANCHES.length] ?? ''}`,
    index,
  ]),
);

const lunarRows = readRows('kasi-lunar', 'days.');
const solarTermRows = readRows('kasi-solar-terms', 'solar-terms');
const transitionRows = readRows('timezone-transitions', 'transitions');

describe.skipIf(lunarRows.length === 0)('kasi-lunar — 음양력·일진', () => {
  it('양력 날짜가 하루씩 빠짐없이 이어지고, 율리우스적일도 1씩 늘어난다', () => {
    const gaps = lunarRows.slice(1).filter((row, index) => {
      const previous = lunarRows[index];
      const days =
        (Date.parse(row.solarDate ?? '') - Date.parse(previous?.solarDate ?? '')) / DAY_MS;
      const julian = Number(row.julianDay) - Number(previous?.julianDay);
      return days !== 1 || julian !== 1;
    });
    expect(gaps).toEqual([]);
  });

  it('일진이 날마다 육십갑자 순서로 한 칸씩 나아간다', () => {
    const breaks = lunarRows.slice(1).filter((row, index) => {
      const before = SEXAGENARY_INDEX.get(lunarRows[index]?.dayGanji ?? '') ?? -1;
      const current = SEXAGENARY_INDEX.get(row.dayGanji ?? '') ?? -1;
      return (before + 1) % SEXAGENARY_CYCLE_LENGTH !== current;
    });
    expect(breaks).toEqual([]);
  });

  it('음력 날짜는 1일부터 다시 시작할 때만 줄어든다 (월 1~12, 일 1~30)', () => {
    const odd = lunarRows.filter((row) => {
      const month = Number(row.lunarMonth);
      const day = Number(row.lunarDay);
      return month < 1 || month > 12 || day < 1 || day > 30;
    });
    expect(odd).toEqual([]);
  });
});

describe.skipIf(solarTermRows.length === 0)('kasi-solar-terms — 절입 시각', () => {
  it('해마다 24절기가 있고 시각 순서로 이어진다', () => {
    const perYear = new Map<string, number>();
    for (const row of solarTermRows) {
      const year = (row.kstLocal ?? '').slice(0, 4);
      perYear.set(year, (perYear.get(year) ?? 0) + 1);
    }
    expect([...perYear.values()].filter((count) => count !== TERMS_PER_YEAR)).toEqual([]);
  });

  it('절기가 입춘·우수·…·대한 순서로 이어지고, 황경이 있으면 24절기 표(T0.4)와 같다', () => {
    const longitudes = new Map(
      getTableRows('solar-terms').map((row) => [row.korean, row.longitude]),
    );
    const breaks = solarTermRows.slice(1).filter((row, index) => {
      const before = longitudes.get(solarTermRows[index]?.termName ?? '') ?? -1;
      const current = longitudes.get(row.termName ?? '') ?? -1;
      return (current - before + FULL_CIRCLE_DEGREES) % FULL_CIRCLE_DEGREES !== LONGITUDE_STEP;
    });
    const mismatched = solarTermRows.filter(
      (row) =>
        row.sunLongitude !== '' && Number(row.sunLongitude) !== longitudes.get(row.termName ?? ''),
    );
    expect(breaks).toEqual([]);
    expect(mismatched).toEqual([]);
  });
});

describe.skipIf(transitionRows.length === 0)('timezone-transitions — 표준시·서머타임 전이', () => {
  it('앞 전이의 "후" 오프셋이 다음 전이의 "전" 오프셋과 같고, 시각 순서로 이어진다', () => {
    const breaks = transitionRows.slice(1).filter((row, index) => {
      const previous = transitionRows[index];
      return (
        row.offsetBefore !== previous?.offsetAfter ||
        (row.utcInstant ?? '') <= (previous?.utcInstant ?? '')
      );
    });
    expect(breaks).toEqual([]);
  });

  it('서머타임 구간은 12번이다 (1948~1951, 1955~1960, 1987~1988)', () => {
    const starts = transitionRows
      .filter((row) => row.isDst === 'true')
      .map((row) => row.utcInstant?.slice(0, 4));
    expect(starts).toEqual([
      '1948',
      '1949',
      '1950',
      '1951',
      '1955',
      '1956',
      '1957',
      '1958',
      '1959',
      '1960',
      '1987',
      '1988',
    ]);
  });
});
