import { useState } from 'react';

import { openScreen } from './screens';

/** 화면 코드를 받는 상태 */
export type OpenState = 'idle' | 'loading' | 'failed';

/**
 * 화면 열기. 코드를 다 받은 뒤에 옮겨, 못 받아도 지금 화면과 입력이 그대로 남는다.
 * 새 배포와 겹쳐 실패하면 한 번 더 받는다 (T10.5)
 */
export function useOpenScreen(path: string, load: () => Promise<unknown>) {
  const [state, setState] = useState<OpenState>('idle');
  const open = async () => {
    setState('loading');
    try {
      await load().catch(load);
    } catch {
      setState('failed');
      return;
    }
    setState('idle');
    openScreen(path);
  };
  return { state, open };
}
