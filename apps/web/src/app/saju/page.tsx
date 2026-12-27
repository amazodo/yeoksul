import type { Metadata } from 'next';

import { SajuResult } from '@/components/saju/saju-result';
import { chatConfigOf } from '@/features/chat/server/handler';

export const metadata: Metadata = { title: '사주 원국' };

/**
 * 사주 결과 화면. 계산은 브라우저에서 한다 (NFR-PRIV-02, NFR-WEB-05).
 * AI 상담 칸은 서버 환경 변수로 켰을 때만 보인다 (T8.8). 정적 페이지라 빌드 때 읽고, 켜졌는지만 넘긴다
 */
export default function SajuPage() {
  return <SajuResult chatEnabled={chatConfigOf(process.env).enabled} />;
}
