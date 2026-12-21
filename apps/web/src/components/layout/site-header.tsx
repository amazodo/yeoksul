import Link from 'next/link';

import { ModeToggle } from './mode-toggle';

/** 상단 머리글: 서비스 이름과 화면 모드 전환 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-3 px-4">
        <Link href="/" className="flex items-baseline gap-1.5 font-semibold">
          <span className="font-hanja text-lg">易術</span>
          <span className="text-base">역술</span>
        </Link>
        <ModeToggle />
      </div>
    </header>
  );
}
