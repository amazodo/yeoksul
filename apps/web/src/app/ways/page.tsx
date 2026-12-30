import type { Metadata } from 'next';

import { HomeContent } from '@/components/home/home-content';
import { AppScreens } from '@/components/layout/app-screens';
import { chatConfigOf } from '@/features/chat/server/handler';
import { WAYS_PATH, WAYS_TITLE } from '@/features/navigation/paths';

export const metadata: Metadata = { title: WAYS_TITLE };

/**
 * 방향 고르기 화면 (T19.1). 첫 화면이나 결과 화면에서 페이지를 새로 열지 않고 온다. 생년월일을 쓰지 않아
 * 바로 열어도 볼 수 있고, 고른 할 일과 가는 쪽은 서버로 오지 않는다 (FR-QM-06)
 */
export default function WaysPage() {
  return (
    <AppScreens
      path={WAYS_PATH}
      home={<HomeContent />}
      chatEnabled={chatConfigOf(process.env).enabled}
    />
  );
}
