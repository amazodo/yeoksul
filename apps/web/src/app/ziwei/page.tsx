import type { Metadata } from 'next';

import { HomeContent } from '@/components/home/home-content';
import { AppScreens } from '@/components/layout/app-screens';
import { chatConfigOf } from '@/features/chat/server/handler';
import { ZIWEI_PATH, ZIWEI_TITLE } from '@/features/navigation/paths';

export const metadata: Metadata = { title: ZIWEI_TITLE };

/**
 * 자미두수 화면 (T14.4). 보통은 결과 화면에서 페이지를 새로 열지 않고 온다. 바로 열거나 새로 고치면
 * 입력이 없으므로 첫 화면으로 안내한다.
 */
export default function ZiweiPage() {
  return (
    <AppScreens
      path={ZIWEI_PATH}
      home={<HomeContent />}
      chatEnabled={chatConfigOf(process.env).enabled}
    />
  );
}
