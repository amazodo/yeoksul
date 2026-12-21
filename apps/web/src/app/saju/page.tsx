import type { Metadata } from 'next';

import { SajuResult } from '@/components/saju/saju-result';

export const metadata: Metadata = { title: '사주 원국 — 역술' };

/** 사주 결과 화면. 계산은 브라우저에서 한다 (NFR-PRIV-02, NFR-WEB-05) */
export default function SajuPage() {
  return <SajuResult />;
}
