import type { Metadata } from 'next';

import { HomeContent } from '@/components/home/home-content';
import { AppScreens } from '@/components/layout/app-screens';
import { chatConfigOf } from '@/features/chat/server/handler';
import { DAYPICK_PATH, DAYPICK_TITLE } from '@/features/navigation/paths';

export const metadata: Metadata = { title: DAYPICK_TITLE };

/**
 * 날 고르기 화면 (T13.4). 첫 화면이나 결과 화면에서 페이지를 새로 열지 않고 온다. 생년월일을 쓰지 않아
 * 바로 열어도 볼 수 있고, 고른 할 일과 달은 서버로 오지 않는다 (FR-DP-06)
 */
export default function DaysPage() {
  return (
    <AppScreens
      path={DAYPICK_PATH}
      home={<HomeContent />}
      chatEnabled={chatConfigOf(process.env).enabled}
    />
  );
}
