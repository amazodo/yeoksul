/**
 * 한국 표준시·서머타임 전이 수집 (pnpm reference:collect:timezone, T1.2(c)).
 * IANA tz database의 Asia/Seoul을 Node 내장 ICU 시간대 데이터로 읽어, UTC 오프셋이 바뀌는 순간을 찾는다.
 * 하루 간격으로 오프셋을 보고, 바뀐 날 안에서 초 단위 이분 탐색으로 전이 순간을 정한다.
 * 서머타임 여부: 전이 후 오프셋이 이듬해 1월 15일(표준시) 오프셋보다 1시간 크면 서머타임으로 본다.
 * 한국의 서머타임은 모두 5~10월이고, ICU의 시간대 이름은 1970년 이전에 서머타임을 구분하지 못하기 때문이다.
 */
import { join } from 'node:path';

import { datasetDirectory, todayInKorea, updateMeta, writeCsv } from './dataset-writer';

const DATASET_ID = 'timezone-transitions';
const TIME_ZONE = 'Asia/Seoul';
const SCAN_FIRST_YEAR = 1900;
const SCAN_END_YEAR = 2040;
const SCAN_START = Date.UTC(SCAN_FIRST_YEAR, 0, 1);
const SCAN_END = Date.UTC(SCAN_END_YEAR, 0, 1);
const HALF = 2;
const SECOND_MS = 1000;
const DAY_MS = 86_400_000;
const HEADER = ['utcInstant', 'offsetBefore', 'offsetAfter', 'isDst'];

/** 서머타임 보정량 (초) */
const DST_SAVING_SECONDS = 3600;

/** 표준시를 확인할 날: 이듬해 1월 15일 */
const STANDARD_CHECK_DAY = 15;

const wallClock = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

/** 순간(밀리초)의 UTC 오프셋 (초): 현지 벽시계를 UTC로 읽은 값 − 순간 */
function offsetSecondsAt(instant: number): number {
  const parts = Object.fromEntries(
    wallClock.formatToParts(new Date(instant)).map((part) => [part.type, Number(part.value)]),
  );
  const asUtc = Date.UTC(
    parts.year ?? 0,
    (parts.month ?? 1) - 1,
    parts.day ?? 1,
    parts.hour ?? 0,
    parts.minute ?? 0,
    parts.second ?? 0,
  );
  return Math.round((asUtc - instant) / SECOND_MS);
}

/** 오프셋이 low의 값에서 바뀌는 첫 순간(초 단위)을 찾는다 */
function findTransition(low: number, high: number): number {
  const before = offsetSecondsAt(low);
  let lo = low;
  let hi = high;
  while (hi - lo > SECOND_MS) {
    const middle = lo + Math.floor((hi - lo) / HALF / SECOND_MS) * SECOND_MS;
    if (offsetSecondsAt(middle) === before) lo = middle;
    else hi = middle;
  }
  return hi;
}

/** 순간을 'YYYY-MM-DDTHH:MM(:SS)Z'로 (초가 0이면 생략) */
function formatUtc(instant: number): string {
  const match = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}):(\d{2})/.exec(new Date(instant).toISOString());
  const minutes = match?.[1] ?? '';
  const seconds = match?.[2] ?? '00';
  return seconds === '00' ? `${minutes}Z` : `${minutes}:${seconds}Z`;
}

/** 전이 한 건을 CSV 행으로. 서머타임 = 이듬해 1월 15일 표준시보다 1시간 큰 오프셋 */
function transitionRow(instant: number, before: number, after: number): string[] {
  const nextYear = new Date(instant).getUTCFullYear() + 1;
  const standard = offsetSecondsAt(Date.UTC(nextYear, 0, STANDARD_CHECK_DAY));
  const isDst = after - standard === DST_SAVING_SECONDS;
  return [formatUtc(instant), String(before), String(after), String(isDst)];
}

/** 검사 구간 전체에서 전이를 모은다 */
function collectTransitions(): string[][] {
  const rows: string[][] = [];
  let previous = offsetSecondsAt(SCAN_START);
  for (let day = SCAN_START + DAY_MS; day <= SCAN_END; day += DAY_MS) {
    const current = offsetSecondsAt(day);
    if (current === previous) continue;
    const instant = findTransition(day - DAY_MS, day);
    rows.push(transitionRow(instant, previous, offsetSecondsAt(instant)));
    previous = current;
  }
  return rows;
}

/** 명령 진입점 */
function main(): void {
  const rows = collectTransitions();
  writeCsv(join(datasetDirectory(DATASET_ID), 'transitions.csv'), HEADER, rows);
  const versions = `tzdata ${process.versions.tz ?? '?'} (Node ${process.version} 내장 ICU ${process.versions.icu ?? '?'})`;
  updateMeta(DATASET_ID, {
    collectedAt: todayInKorea(),
    coverage: `1900-01-01 ~ 2040-01-01 사이 Asia/Seoul의 모든 전이 (${String(rows.length)}건)`,
    note: `${versions}에서 계산. 1900년 시작 시점의 오프셋은 지방시(LMT) ${String(offsetSecondsAt(SCAN_START))}초 (UTC+8:27:52).`,
  });
  process.stdout.write(
    `전이 ${String(rows.length)}건 → ${DATASET_ID}/transitions.csv (${versions})\n`,
  );
}

main();
