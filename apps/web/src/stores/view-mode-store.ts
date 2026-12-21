import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

/** 화면 모드: 쉬운 모드 / 전문가 모드 (FR-MODE-01) */
export const VIEW_MODES = ['easy', 'expert'] as const;

export type ViewMode = (typeof VIEW_MODES)[number];

/** 화면 모드 상태 */
interface ViewModeState {
  readonly mode: ViewMode;
  readonly setMode: (mode: ViewMode) => void;
}

/** 브라우저 저장소 키 (화면 설정만 저장하고 사주 정보는 저장하지 않는다, FR-MODE-02) */
export const VIEW_MODE_STORAGE_KEY = 'yeoksul-view-mode';

/**
 * 화면 모드 상태. 서버 렌더링과 어긋나지 않도록 저장값은 첫 화면 뒤에 읽는다 (skipHydration).
 * 읽기는 ViewModeHydrator가 한다.
 */
export const useViewModeStore = create<ViewModeState>()(
  persist(
    (set) => ({
      mode: 'easy',
      setMode: (mode) => {
        set({ mode });
      },
    }),
    {
      name: VIEW_MODE_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ mode: state.mode }),
      skipHydration: true,
    },
  ),
);
