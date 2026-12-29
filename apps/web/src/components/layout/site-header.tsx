'use client';

import Link from 'next/link';

import { HOME_PATH } from '@/features/navigation/paths';
import { openHomeOnClick } from '@/features/navigation/screens';
import { SERVICE_NAME } from '@/lib/site';

import { BrandMark } from './brand-mark';
import { ModeToggle } from './mode-toggle';
import { SiteNav } from './site-nav';

/** 상단 머리글: 서비스 이름('코도사', Q9), 메뉴(넓은 화면), 화면 모드 전환 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 bg-band text-band-foreground">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 md:px-8">
        <Link
          href={HOME_PATH}
          prefetch={false}
          onClick={openHomeOnClick}
          className="tap-area flex items-center gap-2 rounded-md font-display text-xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <BrandMark className="size-6" />
          {SERVICE_NAME}
        </Link>
        <SiteNav />
        <ModeToggle />
      </div>
    </header>
  );
}
