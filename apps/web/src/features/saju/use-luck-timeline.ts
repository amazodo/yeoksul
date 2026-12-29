/**
 * 결과 화면이 함께 쓰는 운의 시점 (T6.2): 화면을 연 순간, 대운, 세운을 고를 수 있는 해, 고른 해.
 * '운의 흐름'의 연도 고르기와 '주제별 풀이'의 운 문단이 같은 해를 본다.
 */
import type { BirthInput, UtcInstant } from '@yeoksul/engine';
import { useMemo, useState } from 'react';

import { daeunViewOf, initialSeunYear, seunYearRangeOf, type DaeunView } from './luck-view';
import { nextYearOf, thisYearOf } from './saju-year';

/** 세운을 고를 수 있는 해 */
export interface SeunYearRange {
  readonly first: number;
  readonly last: number;
}

/** 결과 화면의 운 시점. 대운을 못 구하면 view·range·year가 모두 null */
export interface LuckTimeline {
  readonly now: UtcInstant;
  readonly view: DaeunView | null;
  readonly range: SeunYearRange | null;
  /** 지금이 든 사주 연도 (처음 고른 해) */
  readonly currentYear: number | null;
  /** '올해'라고 부를 해. 새해 첫날부터 입춘까지는 null (T18.5) */
  readonly thisYear: number | null;
  /** 함께 보일 다음 해. 12월 1일부터 입춘까지만 있다 (T18.5) */
  readonly nextYear: number | null;
  /** 고른 해 (고르기 전에는 지금 연도) */
  readonly year: number | null;
  readonly selectYear: (year: number) => void;
}

/** 고른 해를 범위 안으로 (입력이 바뀌어 범위가 달라졌을 때) */
export function clampYear(year: number, range: SeunYearRange): number {
  return Math.min(Math.max(year, range.first), range.last);
}

/** 결과 화면 한 번의 운 시점을 만든다 (화면을 연 순간을 고정해 칸마다 같은 '지금'을 쓴다) */
export function useLuckTimeline(input: BirthInput): LuckTimeline {
  const [now] = useState<UtcInstant>(() => ({ epochMilliseconds: Date.now() }));
  const [picked, setPicked] = useState<number | null>(null);
  const view = useMemo(() => daeunViewOf(input, now), [input, now]);
  const range = useMemo(
    () => (view === null ? null : seunYearRangeOf(view.calculation.primary.start.birth)),
    [view],
  );
  const currentYear = range === null ? null : initialSeunYear(range, now);
  const year =
    range === null || currentYear === null ? null : clampYear(picked ?? currentYear, range);
  return {
    now,
    view,
    range,
    currentYear,
    thisYear: thisYearOf(currentYear, now),
    nextYear: nextYearOf(currentYear, range, now),
    year,
    selectYear: setPicked,
  };
}
