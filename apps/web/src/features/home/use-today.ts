import { useSyncExternalStore } from 'react';

import { dateKeyOf, todayGanjiOf, type TodayGanji } from './ganji-dial';

/** 화면으로 돌아왔을 때 날짜가 바뀌었는지 다시 본다 */
function subscribe(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange);
  return () => {
    document.removeEventListener('visibilitychange', onChange);
  };
}

/**
 * 이 기기의 오늘과 일진. 첫 화면은 빌드 때 만들어 두므로 서버에서는 오늘을 모른다(null).
 * 이어받은 뒤에 값이 들어온다
 */
export function useToday(): TodayGanji | null {
  const key = useSyncExternalStore(
    subscribe,
    () => dateKeyOf(new Date()),
    () => null,
  );
  return key === null ? null : todayGanjiOf(key);
}
