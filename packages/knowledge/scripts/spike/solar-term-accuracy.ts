/**
 * T1.3 스파이크: 절입 시각 계산 방식 비교 (ADR-0004의 비교 수치를 만든다).
 *   실행: pnpm --filter @yeoksul/knowledge exec tsx scripts/spike/solar-term-accuracy.ts
 * 기준값: data/reference/kasi-solar-terms (KASI, 1920~2028년, 분 단위, UTC+9로 해석)
 * 후보 A: astronomy-engine SearchSunLongitude (VSOP87 + 장동·광행차 + ΔT 모델 내장)
 * 후보 B: 자체 구현 — Meeus 『Astronomical Algorithms』 25장 저정밀 태양 공식 + Espenak–Meeus ΔT 다항식
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { SearchSunLongitude } from 'astronomy-engine';

import { REPO_ROOT } from '../cli-common';

const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;
const KST_OFFSET_MS = 9 * HOUR_MS;
const SEARCH_BEFORE_DAYS = 10;
const SEARCH_LIMIT_DAYS = 20;
const J2000 = 2_451_545;
const UNIX_EPOCH_JD = 2_440_587.5;
const DAYS_PER_CENTURY = 36_525;
const TROPICAL_YEAR_DAYS = 365.2422;
const FULL_CIRCLE = 360;
const HALF_CIRCLE = 180;
const DEGREE = Math.PI / HALF_CIRCLE;
const NEWTON_STEPS = 6;
const SECOND_MS = 1000;

interface Term {
  name: string;
  longitude: number;
  kasi: number;
}

/** 'YYYY-MM-DDTHH:MM'(24:00 포함)을 UTC+9로 보고 UTC 밀리초로 */
function kasiInstant(local: string): number {
  const [date = '', time = ''] = local.split('T');
  const [year = 0, month = 1, day = 1] = date.split('-').map(Number);
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  return Date.UTC(year, month - 1, day, hour, minute) - KST_OFFSET_MS;
}

/** KASI 절입 시각을 읽는다 (절기 이름 → 황경은 24절기 표 순서로 정한다) */
function readKasiTerms(): Term[] {
  const names = [
    '춘분',
    '청명',
    '곡우',
    '입하',
    '소만',
    '망종',
    '하지',
    '소서',
    '대서',
    '입추',
    '처서',
    '백로',
  ];
  const later = [
    '추분',
    '한로',
    '상강',
    '입동',
    '소설',
    '대설',
    '동지',
    '소한',
    '대한',
    '입춘',
    '우수',
    '경칩',
  ];
  const order = [...names, ...later];
  const path = join(REPO_ROOT, 'data/reference/kasi-solar-terms/solar-terms.csv');
  const [, ...lines] = readFileSync(path, 'utf8').trim().split('\n');
  return lines.map((line) => {
    const [name = '', , local = ''] = line.split(',');
    const longitude = (order.indexOf(name) * FULL_CIRCLE) / order.length;
    return { name, longitude, kasi: kasiInstant(local) };
  });
}

/** 후보 A: astronomy-engine */
function candidateA(longitude: number, near: number): number {
  const start = new Date(near - SEARCH_BEFORE_DAYS * DAY_MS);
  const found = SearchSunLongitude(longitude, start, SEARCH_LIMIT_DAYS);
  if (found === null) throw new Error(`찾지 못함: ${String(longitude)}`);
  return found.date.getTime();
}

/** Espenak–Meeus ΔT (초), 1900~2150년 구간식 */
function deltaT(year: number): number {
  if (year < 1920) {
    const t = year - 1900;
    return -2.79 + 1.494119 * t - 0.0598939 * t ** 2 + 0.0061966 * t ** 3 - 0.000197 * t ** 4;
  }
  if (year < 1941) {
    const t = year - 1920;
    return 21.2 + 0.84493 * t - 0.0761 * t ** 2 + 0.0020936 * t ** 3;
  }
  if (year < 1961) {
    const t = year - 1950;
    return 29.07 + 0.407 * t - t ** 2 / 233 + t ** 3 / 2547;
  }
  if (year < 1986) {
    const t = year - 1975;
    return 45.45 + 1.067 * t - t ** 2 / 260 - t ** 3 / 718;
  }
  if (year < 2005) {
    const t = year - 2000;
    return (
      63.86 +
      0.3345 * t -
      0.060374 * t ** 2 +
      0.0017275 * t ** 3 +
      0.000651814 * t ** 4 +
      0.00002373599 * t ** 5
    );
  }
  if (year < 2050) {
    const t = year - 2000;
    return 62.92 + 0.32217 * t + 0.005589 * t ** 2;
  }
  return -20 + 32 * ((year - 1820) / 100) ** 2 - 0.5628 * (2150 - year);
}

/** Meeus 25장 저정밀 겉보기 황경 (도), jde는 역학시 율리우스일 */
function apparentLongitude(jde: number): number {
  const t = (jde - J2000) / DAYS_PER_CENTURY;
  const l0 = 280.46646 + 36000.76983 * t + 0.0003032 * t ** 2;
  const m = (357.52911 + 35999.05029 * t - 0.0001537 * t ** 2) * DEGREE;
  const c =
    (1.914602 - 0.004817 * t - 0.000014 * t ** 2) * Math.sin(m) +
    (0.019993 - 0.000101 * t) * Math.sin(2 * m) +
    0.000289 * Math.sin(3 * m);
  const omega = (125.04 - 1934.136 * t) * DEGREE;
  const lambda = l0 + c - 0.00569 - 0.00478 * Math.sin(omega);
  return ((lambda % FULL_CIRCLE) + FULL_CIRCLE) % FULL_CIRCLE;
}

/** 후보 B: 저정밀 공식을 뉴턴 반복으로 풀어 UTC 순간을 구한다 */
function candidateB(longitude: number, near: number): number {
  let instant = near;
  for (let step = 0; step < NEWTON_STEPS; step += 1) {
    const year = new Date(instant).getUTCFullYear();
    const jde = instant / DAY_MS + UNIX_EPOCH_JD + deltaT(year) / (DAY_MS / SECOND_MS);
    let diff = longitude - apparentLongitude(jde);
    diff = ((((diff + HALF_CIRCLE) % FULL_CIRCLE) + FULL_CIRCLE) % FULL_CIRCLE) - HALF_CIRCLE;
    instant += (diff / FULL_CIRCLE) * TROPICAL_YEAR_DAYS * DAY_MS;
  }
  return instant;
}

/** 차이(초) 목록의 요약 */
function summarize(label: string, diffs: readonly number[]): string {
  const absolute = diffs.map(Math.abs);
  const mean = diffs.reduce((sum, value) => sum + value, 0) / diffs.length;
  const within = (seconds: number): number => absolute.filter((value) => value <= seconds).length;
  return `${label}: n=${String(diffs.length)} 평균 ${mean.toFixed(1)}초, 최대 |차이| ${Math.max(...absolute).toFixed(1)}초, ±60초 이내 ${String(within(60))}개, ±30초 이내 ${String(within(30))}개`;
}

/** 명령 진입점 */
function main(): void {
  const terms = readKasiTerms();
  const write = (text: string): void => {
    process.stdout.write(`${text}\n`);
  };
  // A·B의 KASI 대비 차이 (초) — KASI는 분 단위이므로 '계산 − KASI'
  const diffA = terms.map(
    (term) => (candidateA(term.longitude, term.kasi) - term.kasi) / SECOND_MS,
  );
  const diffB = terms.map(
    (term) => (candidateB(term.longitude, term.kasi) - term.kasi) / SECOND_MS,
  );
  write(summarize('후보 A astronomy-engine', diffA));
  write(summarize('후보 B Meeus 저정밀', diffB));
  // A − KASI의 연대별 분포와 60초를 넘는 경우
  for (const [from, to] of [
    [1920, 1949],
    [1950, 1979],
    [1980, 2009],
    [2010, 2028],
  ] as const) {
    const part = terms
      .map((term, index) => ({
        year: new Date(term.kasi + KST_OFFSET_MS).getUTCFullYear(),
        diff: diffA[index] ?? 0,
      }))
      .filter(({ year }) => year >= from && year <= to)
      .map(({ diff }) => diff);
    write(summarize(`  A ${String(from)}~${String(to)}년`, part));
  }
  terms.forEach((term, index) => {
    const diff = diffA[index] ?? 0;
    if (Math.abs(diff) > 45)
      write(
        `  |A − KASI| > 45초: ${new Date(term.kasi + KST_OFFSET_MS).toISOString().slice(0, 16)} KST ${term.name} ${diff.toFixed(1)}초`,
      );
  });
  // KASI 분 표기: 버림이면 A − KASI가 [0, 60)초, 반올림이면 [−30, 30)초에 몰린다
  const truncated = diffA.filter((value) => value >= -1 && value < 61).length;
  const rounded = diffA.filter((value) => value >= -31 && value < 31).length;
  const sameMinute = terms.filter((term, index) => {
    const a = term.kasi + (diffA[index] ?? 0) * SECOND_MS;
    return Math.round(a / MINUTE_MS) === Math.round(term.kasi / MINUTE_MS);
  }).length;
  const offByOne = terms.filter((term, index) => {
    const a = term.kasi + (diffA[index] ?? 0) * SECOND_MS;
    return Math.abs(Math.round(a / MINUTE_MS) - Math.round(term.kasi / MINUTE_MS)) === 1;
  }).length;
  write(
    `A를 분 단위로 반올림했을 때 KASI와 같은 분: ${String(sameMinute)}개, 1분 차이: ${String(offByOne)}개 (총 ${String(terms.length)})`,
  );
  write(
    `KASI 분 표기 판단(A 기준): [0,60)초 ${String(truncated)}개 / [−30,30)초 ${String(rounded)}개 (총 ${String(diffA.length)})`,
  );
  // 1954~1961년(당시 UTC+8:30)도 UTC+9 기준인지: 이 구간의 A − KASI 평균
  const era = terms
    .map((term, index) => ({ term, diff: diffA[index] ?? 0 }))
    .filter(({ term }) => {
      const year = new Date(term.kasi).getUTCFullYear();
      return year >= 1954 && year <= 1961;
    })
    .map(({ diff }) => diff);
  write(summarize('1954~1961년(A, UTC+9로 해석)', era));
  // 범위 밖(1900·2150년)에서 A와 B의 차이, 1900~2150년 전체 계산 시간
  const started = performance.now();
  let count = 0;
  const edge: number[] = [];
  for (let year = 1900; year <= 2150; year += 1) {
    for (let k = 0; k < 24; k += 1) {
      const longitude = k * 15;
      const guess = Date.UTC(year, 2, 20) + (longitude / FULL_CIRCLE) * TROPICAL_YEAR_DAYS * DAY_MS;
      const a = candidateA(longitude, guess);
      count += 1;
      if (year === 1900 || year === 2150) edge.push((candidateB(longitude, a) - a) / SECOND_MS);
    }
  }
  const elapsed = performance.now() - started;
  write(`1900~2150년 ${String(count)}개 계산(A): ${(elapsed / SECOND_MS).toFixed(1)}초`);
  write(summarize('1900·2150년 B − A', edge));
  write(`참고: 1분 = ${String(MINUTE_MS / SECOND_MS)}초`);
}

main();
