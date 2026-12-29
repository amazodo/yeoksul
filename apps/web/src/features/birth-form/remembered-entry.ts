/**
 * 이 기기에 기억한 사주 입력 (FR-IN-08, T18.4). '이 기기에 기억하기'를 켠 사람의 것만 브라우저 저장소에 두고,
 * 서버로는 보내지 않는다 (NFR-PRIV-01·02). 읽을 때 입력 폼과 같은 검사를 거쳐 맞지 않는 값은 버린다.
 */
import type { BirthFormValues } from './form-values';
import { birthFormSchema, type BirthFormResult } from './schema';
import { loadWorldZones } from './world-zones';

/** 저장소 이름 */
export const REMEMBERED_ENTRY_KEY = 'yeoksul-birth-input';

/** 저장할 수 있는지 시험할 때 잠깐 쓰는 이름 */
const PROBE_KEY = 'yeoksul-storage-probe';

/** 저장소를 쓰는 일을 한다. 막혀 있으면(비공개 창·브라우저 설정·가득 참) fallback을 돌려준다 */
function withStorage<Value>(work: (storage: Storage) => Value, fallback: Value): Value {
  try {
    return work(localStorage);
  } catch {
    return fallback;
  }
}

/** 이 브라우저에 저장할 수 있는지 */
export function canRemember(): boolean {
  return withStorage((storage) => {
    storage.setItem(PROBE_KEY, PROBE_KEY);
    storage.removeItem(PROBE_KEY);
    return true;
  }, false);
}

/** 남긴 입력을 지운다 */
export function removeRememberedEntry(): void {
  withStorage((storage) => {
    storage.removeItem(REMEMBERED_ENTRY_KEY);
  }, undefined);
}

/** 입력의 폼 값을 남긴다. 남겼으면 true. 못 남기면 앞서 남긴 것도 지운다 */
export function writeRememberedEntry(values: BirthFormValues): boolean {
  const written = withStorage((storage) => {
    storage.setItem(REMEMBERED_ENTRY_KEY, JSON.stringify(values));
    return true;
  }, false);
  if (!written) removeRememberedEntry();
  return written;
}

/** JSON 글을 읽는다. 깨졌으면 null */
function parsedJson(text: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

/** 해외 출생인지 (검사하기 전의 값이라 모양부터 본다) */
function isOverseas(values: unknown): boolean {
  return (
    typeof values === 'object' &&
    values !== null &&
    'placeRegion' in values &&
    values.placeRegion === 'overseas'
  );
}

/** 나중에 생긴 칸의 처음 값. 그 전에 남긴 입력도 그대로 읽는다 (T18.9) */
const ADDED_LATER: Pick<BirthFormValues, 'timePeriod'> = { timePeriod: '' };

/** 폼과 같은 검사를 통과한 입력. 맞지 않으면 null */
function validEntry(values: unknown): BirthFormResult | null {
  if (typeof values !== 'object' || values === null) return null;
  try {
    return birthFormSchema.parse({ ...ADDED_LATER, ...values });
  } catch {
    return null;
  }
}

/** 읽은 결과: 되살린 입력, 없음(맞지 않는 값은 지운다), 남아 있지만 지금은 되살릴 수 없음 */
export type RememberedRead = BirthFormResult | 'none' | 'unavailable';

/**
 * 남긴 입력을 읽는다. 해외 출생은 시간대 묶음이 있어야 검사할 수 있어 먼저 받는다.
 * 연결이 끊겨 못 받으면 멀쩡한 값일 수 있으므로 지우지 않는다
 */
export async function readRememberedEntry(): Promise<RememberedRead> {
  const text = withStorage((storage) => storage.getItem(REMEMBERED_ENTRY_KEY), null);
  if (text === null) return 'none';
  const values = parsedJson(text);
  try {
    if (isOverseas(values)) await loadWorldZones();
  } catch {
    return 'unavailable';
  }
  const entry = validEntry(values);
  if (entry !== null) return entry;
  removeRememberedEntry();
  return 'none';
}
