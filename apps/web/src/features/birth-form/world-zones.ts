import type * as WorldTimeZones from '@yeoksul/engine/world-time-zones';
import { useEffect, useState } from 'react';

/**
 * 해외 시간대 목록·전이 표 묶음 (FR-IN-05, T6.4). 첫 화면 묶음에 넣지 않고 '해외'를 고를 때 한 번 받는다.
 * 모든 시간대가 한 묶음이라 어느 시간대를 골랐는지 요청에 드러나지 않는다 (NFR-PRIV-01).
 */
export type WorldZonesModule = typeof WorldTimeZones;

/** 받은 묶음 (아직이면 null) */
let loaded: WorldZonesModule | null = null;
/** 받는 중인 요청 (실패하면 지워 다시 받을 수 있게 한다) */
let pending: Promise<WorldZonesModule> | null = null;

/** 해외 시간대 묶음을 받는다 (한 번만) */
export function loadWorldZones(): Promise<WorldZonesModule> {
  pending ??= import('@yeoksul/engine/world-time-zones').then(
    (module) => {
      loaded = module;
      return module;
    },
    (error: unknown) => {
      pending = null;
      throw error;
    },
  );
  return pending;
}

/** 이미 받은 해외 시간대 묶음 (입력 검증용, 아직이면 null) */
export function loadedWorldZones(): WorldZonesModule | null {
  return loaded;
}

/** 묶음 상태: 받은 묶음, 받는 중, 실패 */
export type WorldZonesState = WorldZonesModule | 'loading' | 'error';

/** 해외 시간대 묶음을 받아 쓴다 (화면에 처음 나올 때 받기 시작한다) */
export function useWorldZones(): WorldZonesState {
  const [state, setState] = useState<WorldZonesState>(() => loaded ?? 'loading');
  useEffect(() => {
    if (loaded !== null) return undefined;
    let active = true;
    loadWorldZones().then(
      (module) => {
        if (active) setState(module);
      },
      () => {
        if (active) setState('error');
      },
    );
    return () => {
      active = false;
    };
  }, []);
  return state;
}
