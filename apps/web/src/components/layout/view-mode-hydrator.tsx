'use client';

import { useEffect } from 'react';

import { useViewModeStore } from '@/stores/view-mode-store';

/** 첫 화면을 그린 뒤 브라우저에 저장된 화면 모드를 읽는다 (FR-MODE-02) */
export function ViewModeHydrator(): null {
  useEffect(() => {
    void useViewModeStore.persist.rehydrate();
  }, []);
  return null;
}
