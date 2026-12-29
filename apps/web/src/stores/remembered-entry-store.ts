import { create } from 'zustand';

import { formValuesOf, type BirthFormValues } from '@/features/birth-form/form-values';
import {
  canRemember,
  readRememberedEntry,
  removeRememberedEntry,
  writeRememberedEntry,
  type RememberedRead,
} from '@/features/birth-form/remembered-entry';
import type { BirthFormResult } from '@/features/birth-form/schema';

import { useBirthInputStore } from './birth-input-store';

/** '이 기기에 기억하기'의 상태 (FR-IN-08) */
interface RememberedEntryState {
  /** 기억한 입력이 있는지 읽어 보았는지. 읽기 전에는 '입력이 없다'고 말하지 않는다 */
  readonly restored: boolean;
  /** '이 기기에 기억하기'를 켰는지 */
  readonly wanted: boolean;
  /** 지금 이 기기에 남아 있는지 */
  readonly remembered: boolean;
  /** 남아 있는 입력의 폼 값. 없거나 지금 되살릴 수 없으면 null */
  readonly keptValues: BirthFormValues | null;
  /** 이미 기억한 사주를 지금 넣은 사주로 바꿀지 */
  readonly replacing: boolean;
  /** 밖에서 입력을 채우거나 비운 횟수. 바뀌면 입력 폼을 새로 그린다 */
  readonly revision: number;
  /** 화면을 그린 뒤 한 번 읽어, 있으면 내 사주로 정한다. 그사이 새로 넣은 사주는 덮어쓰지 않는다 */
  readonly restore: () => Promise<void>;
  /** 켜고 끈다. 끄면 남긴 것을 바로 지운다. 저장할 수 없는 브라우저면 켜지 않고 false */
  readonly setWanted: (wanted: boolean) => boolean;
  readonly setReplacing: (replacing: boolean) => void;
  /**
   * 켜 두었을 때만 입력을 남긴다. 이미 기억한 사주가 있으면 바꾸기를 골랐을 때만 바꾼다
   * (가족의 사주를 한 번 보았다고 내 사주가 지워지지 않게)
   */
  readonly keep: (entry: BirthFormResult) => void;
  /** 남긴 입력과 지금 보고 있는 입력을 함께 지운다 */
  readonly clear: () => void;
}

/** 남은 것이 없을 때의 값 */
const NOT_KEPT = { remembered: false, keptValues: null, replacing: false } as const;

/** 되살린 입력을 내 사주로 정한다. 되살릴 수 없거나 그사이 새로 넣은 사주가 있으면 두고 false */
function showRemembered(read: Exclude<RememberedRead, 'none'>): boolean {
  const { entry, setEntry } = useBirthInputStore.getState();
  if (read === 'unavailable' || entry !== null) return false;
  setEntry(read);
  return true;
}

/** 읽은 뒤의 상태 */
function restoredState(read: RememberedRead, revision: number): Partial<RememberedEntryState> {
  if (read === 'none') return { restored: true };
  return {
    restored: true,
    wanted: true,
    remembered: true,
    keptValues: read === 'unavailable' ? null : formValuesOf(read.input, read.placeCode),
    revision: revision + (showRemembered(read) ? 1 : 0),
  };
}

/** 입력을 남긴 뒤의 상태 (못 남기면 앞서 남긴 것도 없다) */
function keptState({ input, placeCode }: BirthFormResult): Partial<RememberedEntryState> {
  const keptValues = formValuesOf(input, placeCode);
  if (!writeRememberedEntry(keptValues)) return NOT_KEPT;
  return { remembered: true, keptValues, replacing: false };
}

/**
 * 내 사주 입력을 이 기기에 기억하는 일을 맡는다. 켠 사람만, 이 브라우저에만 남기고 서버로 보내지 않는다.
 * 궁합의 상대나 이름 풀이에 넣은 다른 사람의 정보는 남기지 않는다 (FR-GH-09, FR-NM-07).
 */
export const useRememberedEntryStore = create<RememberedEntryState>()((set, get) => ({
  restored: false,
  wanted: false,
  ...NOT_KEPT,
  revision: 0,
  restore: async () => {
    const read = await readRememberedEntry();
    if (get().restored) return;
    set(restoredState(read, get().revision));
  },
  setWanted: (wanted) => {
    if (!wanted) removeRememberedEntry();
    const usable = !wanted || canRemember();
    set(wanted ? { wanted: usable } : { wanted: false, ...NOT_KEPT });
    return usable;
  },
  setReplacing: (replacing) => {
    set({ replacing });
  },
  keep: (entry) => {
    const { wanted, remembered, replacing } = get();
    if (wanted && (!remembered || replacing)) set(keptState(entry));
  },
  clear: () => {
    removeRememberedEntry();
    useBirthInputStore.getState().clearEntry();
    set({ wanted: false, ...NOT_KEPT, revision: get().revision + 1 });
  },
}));
