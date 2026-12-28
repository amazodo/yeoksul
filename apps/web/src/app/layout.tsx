import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { ViewModeHydrator } from '@/components/layout/view-mode-hydrator';
import {
  hahmletDisplay,
  hahmletSections,
  notoSerifDisplay,
  notoSerifKr,
  notoSerifTc,
} from '@/lib/fonts';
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

/** 머리글의 남색(--band). 휴대폰 주소창도 같은 색으로 잇는다 */
const BAND_COLOR = '#0f263f';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: BAND_COLOR,
};

/** 화면에서 쓰는 글꼴 변수 */
const FONT_VARIABLES = [notoSerifKr, notoSerifTc, hahmletDisplay, hahmletSections, notoSerifDisplay]
  .map((font) => font.variable)
  .join(' ');

/**
 * 모든 화면의 뼈대: 머리글, 본문, 바닥글(면책·개인정보·지원 브라우저·버전) (모바일 우선, NFR-WEB-01).
 * 본문의 너비와 여백은 화면마다 정한다: 첫 화면은 띠가 끝까지 차고, 나머지는 AppScreens가 좁게 둔다 (T16.1)
 */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ko" className={FONT_VARIABLES}>
      <body className="flex min-h-dvh flex-col">
        <ViewModeHydrator />
        <SiteHeader />
        <main className="w-full flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
