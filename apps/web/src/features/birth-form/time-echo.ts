/**
 * 넣은 시각을 말로 되짚는다 (FR-IN-10, T18.9). 24시간으로 넣는 칸이라 오후 3시를 3으로 넣으면
 * 새벽 3시가 되므로, 어떻게 읽었는지 보여 주고 열두 시간을 옮기는 단추를 둔다.
 */
import { spokenClock, spokenHour } from '@/features/saju/time-format';

const NOON_HOUR = 12;
const HOURS_PER_DAY = 24;
const MINUTES_PER_HOUR = 60;
const SHORT_NUMBER = /^\d{1,2}$/;

/** 되짚는 말과, 잘못 넣었을 때 바꿀 시 */
export interface TimeEcho {
  /** 예: '오전 3시 20분으로 봐요.' */
  readonly text: string;
  /** 예: '오후로 바꾸기' */
  readonly swapLabel: string;
  /** 바꾸면 시 칸에 들어갈 값 */
  readonly swapHour: string;
}

/** 칸의 글자를 수로. 범위 밖이거나 숫자가 아니면 null */
function numberBelow(text: string, limit: number): number | null {
  const trimmed = text.trim();
  if (!SHORT_NUMBER.test(trimmed)) return null;
  const value = Number(trimmed);
  return value < limit ? value : null;
}

/** 바꾸는 단추의 이름. 열두 시끼리는 낮과 밤이 바뀐다 */
function swapLabelOf(swapped: number): string {
  if (swapped % NOON_HOUR === 0) return `${spokenHour(swapped)}로 바꾸기`;
  return swapped < NOON_HOUR ? '오전으로 바꾸기' : '오후로 바꾸기';
}

/** 시·분 칸의 글자를 되짚는다. 시가 비었거나 잘못되었으면 null (빈 분은 0분) */
export function timeEchoOf(hourInput: string, minuteInput: string): TimeEcho | null {
  const hour = numberBelow(hourInput, HOURS_PER_DAY);
  const minute = minuteInput.trim() === '' ? 0 : numberBelow(minuteInput, MINUTES_PER_HOUR);
  if (hour === null || minute === null) return null;
  const swapped = (hour + NOON_HOUR) % HOURS_PER_DAY;
  const minuteText = minute === 0 ? '' : ` ${String(minute)}분`;
  const midnight = hour === 0 ? `(0시${minuteText})` : '';
  const particle = minute === 0 ? '로' : '으로';
  return {
    text: `${spokenClock({ hour, minute })}${midnight}${particle} 봐요.`,
    swapLabel: swapLabelOf(swapped),
    swapHour: String(swapped),
  };
}
