import type { CalendarDate } from '@yeoksul/engine';
import { calendarDateOf } from '@yeoksul/engine';
import { useMemo, useSyncExternalStore } from 'react';

const DAY_MS = 86_400_000;
/** 한국 표준시 (UTC+9) */
const KOREA_OFFSET_MS = 32_400_000;

/** 순간이 속한 한국 날짜를 1970-01-01부터 센 날수 */
export function koreaDayNumberOf(epochMilliseconds: number): number {
  return Math.floor((epochMilliseconds + KOREA_OFFSET_MS) / DAY_MS);
}

/** 날짜가 바뀌는 것을 따라가지 않는다 (화면을 다시 그릴 때만 새로 읽는다) */
function subscribeNothing() {
  return () => undefined;
}

/** 한국의 오늘. 미리 만든 HTML에는 만든 날이 남으므로 브라우저에서만 읽고, 그 전에는 null */
export function useKoreaToday(): CalendarDate | null {
  const dayNumber = useSyncExternalStore(
    subscribeNothing,
    () => koreaDayNumberOf(Date.now()),
    () => null,
  );
  return useMemo(() => (dayNumber === null ? null : calendarDateOf(dayNumber)), [dayNumber]);
}
