import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { Disclaimer } from '@/components/layout/disclaimer';
import { SiteHeader } from '@/components/layout/site-header';
import { ViewModeHydrator } from '@/components/layout/view-mode-hydrator';
import { notoSerifKr, notoSerifTc } from '@/lib/fonts';

import './globals.css';

export const metadata: Metadata = {
  title: '역술 — 근거를 보여주는 사주 분석',
  description: '생년월일시로 사주를 세우고, 판단마다 근거 문헌을 함께 보여주는 사주 분석 서비스',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

/** 모든 화면의 뼈대: 머리글, 본문, 면책 문구 (모바일 우선, NFR-WEB-01) */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ko" className={`${notoSerifKr.variable} ${notoSerifTc.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <ViewModeHydrator />
        <SiteHeader />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">{children}</main>
        <Disclaimer />
      </body>
    </html>
  );
}
