import type { Metadata } from 'next';

import { HomeContent } from '@/components/home/home-content';
import { AppScreens } from '@/components/layout/app-screens';
import { chatConfigOf } from '@/features/chat/server/handler';
import { GUNGHAP_PATH, GUNGHAP_TITLE } from '@/features/navigation/paths';

export const metadata: Metadata = { title: GUNGHAP_TITLE };

/**
 * 궁합 화면 (T10.5). 보통은 결과 화면에서 페이지를 새로 열지 않고 온다. 바로 열거나 새로 고치면
 * 이 기기에 기억한 입력이 없을 때 첫 화면으로 안내한다. 두 사람의 정보는 서버로 오지 않는다 (FR-GH-09)
 */
export default function GunghapPage() {
  return (
    <AppScreens
      path={GUNGHAP_PATH}
      home={<HomeContent />}
      chatEnabled={chatConfigOf(process.env).enabled}
    />
  );
}
