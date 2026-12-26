import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { ViewModeHydrator } from '@/components/layout/view-mode-hydrator';
import { notoSerifKr, notoSerifTc } from '@/lib/fonts';
import { SERVICE_DESCRIPTION, SERVICE_NAME, SERVICE_TAGLINE } from '@/lib/site';

import './globals.css';

/** 문서 제목·메타 정보 (Q9 서비스 이름). 화면마다 제목은 '사주 원국 — 코도사'처럼 붙는다 */
export const metadata: Metadata = {
  title: { default: `${SERVICE_NAME} — ${SERVICE_TAGLINE}`, template: `%s — ${SERVICE_NAME}` },
  description: SERVICE_DESCRIPTION,
  applicationName: SERVICE_NAME,
  openGraph: {
    title: SERVICE_NAME,
    description: SERVICE_DESCRIPTION,
    siteName: SERVICE_NAME,
    locale: 'ko_KR',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

/** 모든 화면의 뼈대: 머리글, 본문, 바닥글(면책·개인정보·지원 브라우저·버전) (모바일 우선, NFR-WEB-01) */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ko" className={`${notoSerifKr.variable} ${notoSerifTc.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <ViewModeHydrator />
        <SiteHeader />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
