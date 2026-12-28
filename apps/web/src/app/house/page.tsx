import type { Metadata } from 'next';

import { HomeContent } from '@/components/home/home-content';
import { AppScreens } from '@/components/layout/app-screens';
import { chatConfigOf } from '@/features/chat/server/handler';
import { HOUSE_PATH, HOUSE_TITLE } from '@/features/navigation/paths';

export const metadata: Metadata = { title: HOUSE_TITLE };

/**
 * 집 살펴보기 화면 (T15.3). 첫 화면이나 결과 화면에서 페이지를 새로 열지 않고 온다. 생년월일을 쓰지 않아
 * 바로 열어도 볼 수 있고, 고른 답은 서버로 오지 않는다 (FR-HS-05)
 */
export default function HousePage() {
  return (
    <AppScreens
      path={HOUSE_PATH}
      home={<HomeContent />}
      chatEnabled={chatConfigOf(process.env).enabled}
    />
  );
}
