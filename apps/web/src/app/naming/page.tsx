import type { Metadata } from 'next';

import { HomeContent } from '@/components/home/home-content';
import { AppScreens } from '@/components/layout/app-screens';
import { chatConfigOf } from '@/features/chat/server/handler';
import { NAMING_PATH, NAMING_TITLE } from '@/features/navigation/paths';

export const metadata: Metadata = { title: NAMING_TITLE };

/**
 * 이름 풀이 화면 (T11.4). 보통은 결과 화면에서 페이지를 새로 열지 않고 온다. 바로 열거나 새로 고치면
 * 입력이 없으므로 첫 화면으로 안내한다. 이름은 서버로 오지 않는다 (FR-NM-07)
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
