import type { Metadata } from 'next';

import { HomeContent } from '@/components/home/home-content';
import { AppScreens } from '@/components/layout/app-screens';
import { chatConfigOf } from '@/features/chat/server/handler';
import { ICHING_PATH, ICHING_TITLE } from '@/features/navigation/paths';

export const metadata: Metadata = { title: ICHING_TITLE };

/**
 * 주역 점 화면 (T12.4). 첫 화면이나 결과 화면에서 페이지를 새로 열지 않고 온다. 생년월일을 쓰지 않아
 * 바로 열어도 볼 수 있고, 던진 결과는 서버로 오지 않는다 (FR-IC-06)
 */
export default function IchingPage() {
  return (
    <AppScreens
      path={ICHING_PATH}
      home={<HomeContent />}
      chatEnabled={chatConfigOf(process.env).enabled}
    />
  );
}
