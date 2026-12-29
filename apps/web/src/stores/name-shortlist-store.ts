/**
 * 담아 둔 이름 (T18.8, FR-NM-16). '담아 두기'를 누른 이름과 한자만 이 브라우저에 남기고 서버로 보내지 않는다.
 * 사주와 부모님의 이름은 넣지 않는다. 서버 렌더링과 어긋나지 않게 저장값은 이름 화면이 열린 뒤에 읽는다.
 */
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  keptNameKey,
  sanitizeShortlist,
  SHORTLIST_LIMIT,
  type KeptName,
} from '@/features/naming/name-shortlist';

/** 저장소 이름 */
export const NAME_SHORTLIST_KEY = 'yeoksul-name-shortlist';

/** 담아 둔 이름의 상태 */
interface NameShortlistState {
  readonly names: readonly KeptName[];
  /** 담는다. 이미 있거나 자리가 없으면 그대로 둔다 */
  readonly keep: (name: KeptName) => void;
  readonly drop: (key: string) => void;
  /** 모두 빼고 저장한 것도 지운다 */
  readonly clear: () => void;
}

/** 담아 둔 이름을 맡는 스토어 */
export const useNameShortlistStore = create<NameShortlistState>()(
  persist(
    (set, get) => ({
      names: [],
      keep: ({ entry: { surname, givenName }, choice }) => {
        const kept: KeptName = { entry: { surname, givenName }, choice };
        const { names } = get();
        const isKept = names.some((name) => keptNameKey(name) === keptNameKey(kept));
        if (!isKept && names.length < SHORTLIST_LIMIT) set({ names: [...names, kept] });
      },
      drop: (key) => {
        set({ names: get().names.filter((name) => keptNameKey(name) !== key) });
      },
      clear: () => {
        set({ names: [] });
        useNameShortlistStore.persist.clearStorage();
      },
    }),
    {
      name: NAME_SHORTLIST_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ names }) => ({ names }),
      merge: (persisted, current) => {
        const stored = (persisted as { names?: unknown } | undefined)?.names;
        return { ...current, names: sanitizeShortlist(stored) };
      },
      skipHydration: true,
    },
  ),
);
