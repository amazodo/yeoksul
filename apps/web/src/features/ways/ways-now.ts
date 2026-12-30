import { BRANCHES, type Branch } from '@yeoksul/knowledge';
import { useMemo, useSyncExternalStore } from 'react';

const MINUTE_MS = 60_000;
/** 한국 표준시 (UTC+9) */
const KOREA_OFFSET_MINUTES = 540;
/** 하루의 첫 시는 앞날 밤 11시 30분에 든다 */
const EARLY_MINUTES = 30;
/** 한 시는 두 시간 */
const SLOT_MINUTES = 120;
/** 돌아다니는 때는 卯시(오전 5시 30분)부터 본다 */
const FIRST_SLOT = 3;

/** 고를 수 있는 때: 오전 5시 30분부터 밤 11시 30분까지 두 시간씩 */
export const SLOT_BRANCHES: readonly Branch[] = BRANCHES.slice(FIRST_SLOT);

/** 지금이 드는 날과 때 */
export interface WaysNow {
  /** 1970-01-01부터 센 한국 날수 */
  readonly dayNumber: number;
  readonly branch: Branch;
  /** 고를 수 있는 때 안인지. 밤중이면 그 새벽 뒤의 첫 때를 준다 */
  readonly isAwake: boolean;
}

/** 순간이 든 때를 처음부터 센 수 */
export function slotNumberOf(epochMilliseconds: number): number {
  const minutes = epochMilliseconds / MINUTE_MS + KOREA_OFFSET_MINUTES + EARLY_MINUTES;
  return Math.floor(minutes / SLOT_MINUTES);
}

/** 센 수에서 날과 때를 푼다 */
export function waysNowOf(slotNumber: number): WaysNow {
  const dayNumber = Math.floor(slotNumber / BRANCHES.length);
  const index = slotNumber - dayNumber * BRANCHES.length;
  const isAwake = index >= FIRST_SLOT;
  return { dayNumber, branch: BRANCHES[isAwake ? index : FIRST_SLOT] ?? '卯', isAwake };
}

/** 때가 바뀌는 것을 따라가지 않는다 (화면을 다시 그릴 때만 새로 읽는다) */
function subscribeNothing() {
  return () => undefined;
}

/** 지금의 날과 때. 미리 만든 HTML에는 만든 때가 남으므로 브라우저에서만 읽고, 그 전에는 null */
export function useWaysNow(): WaysNow | null {
  const slotNumber = useSyncExternalStore(
    subscribeNothing,
    () => slotNumberOf(Date.now()),
    () => null,
  );
  return useMemo(() => (slotNumber === null ? null : waysNowOf(slotNumber)), [slotNumber]);
}
