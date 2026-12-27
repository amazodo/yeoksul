'use client';

import Link from 'next/link';

import { HOME_PATH } from '@/features/navigation/paths';
import { openHomeOnClick } from '@/features/navigation/screens';
import { SERVICE_NAME } from '@/lib/site';

import { ModeToggle } from './mode-toggle';

/** 상단 머리글: 서비스 이름('코도사', Q9)과 화면 모드 전환 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-3 px-4">
        <Link
          href={HOME_PATH}
          prefetch={false}
          onClick={openHomeOnClick}
          className="text-lg font-semibold"
        >
          {SERVICE_NAME}
        </Link>
        <ModeToggle />
      </div>
    </header>
  );
}
