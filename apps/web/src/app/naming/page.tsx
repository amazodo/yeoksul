import type { Metadata } from 'next';

import { HomeContent } from '@/components/home/home-content';
import { AppScreens } from '@/components/layout/app-screens';
import { chatConfigOf } from '@/features/chat/server/handler';
import { NAMING_PATH, NAMING_TITLE } from '@/features/navigation/paths';

export const metadata: Metadata = { title: NAMING_TITLE };

/**
 * 작명·이름 풀이 화면 (T11.4·T11.8). 보통은 첫 화면이나 결과 화면에서 페이지를 새로 열지 않고 온다. 바로 열거나
 * 새로 고치면, 이 기기에 기억한 사주가 없을 때는 이름만 본다. 이름은 서버로 오지 않는다 (FR-NM-07)
 */
export default function NamingPage() {
  return (
    <AppScreens
      path={NAMING_PATH}
      home={<HomeContent />}
      chatEnabled={chatConfigOf(process.env).enabled}
    />
  );
}
