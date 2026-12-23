'use client';

import { useEffect } from 'react';

import { useCalcSettingsStore } from '@/stores/calc-settings-store';
import { useViewModeStore } from '@/stores/view-mode-store';

/** 첫 화면을 그린 뒤 브라우저에 저장된 화면 모드(FR-MODE-02)와 계산 설정(T2.6)을 읽는다 */
export function ViewModeHydrator(): null {
  useEffect(() => {
    void useViewModeStore.persist.rehydrate();
    void useCalcSettingsStore.persist.rehydrate();
  }, []);
  return null;
}
