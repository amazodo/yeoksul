import type { Metadata } from 'next';

import { HomeContent } from '@/components/home/home-content';
import { AppScreens } from '@/components/layout/app-screens';
import { chatConfigOf } from '@/features/chat/server/handler';
import { RESULT_PATH, RESULT_TITLE } from '@/features/navigation/paths';

export const metadata: Metadata = { title: RESULT_TITLE };

/**
 * 사주 결과 화면. 계산은 브라우저에서 한다 (NFR-PRIV-02, NFR-WEB-05).
 * AI 상담 칸은 서버 환경 변수로 켰을 때만 보인다 (T8.8). 정적 페이지라 빌드 때 읽고, 켜졌는지만 넘긴다
 */
export default function SajuPage() {
  return (
    <AppScreens
      path={RESULT_PATH}
      home={<HomeContent />}
      chatEnabled={chatConfigOf(process.env).enabled}
    />
  );
}
