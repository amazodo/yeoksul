import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/** 화면의 너비와 양옆 여백 (머리글과 같은 줄에 맞춘다) */
const WIDTH_CLASS = 'mx-auto w-full max-w-6xl px-4 md:px-8';

/** 화면 제목의 글꼴과 크기 */
export const SCREEN_TITLE_CLASS =
  'font-display text-3xl leading-tight font-bold break-keep outline-none md:text-5xl';

/** 화면 머리 (T16.2): 머리글에서 이어지는 남색 판에 제목을 크게, 안내를 그 옆에 작게 둔다 */
export function ScreenBand({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <header className="bg-band text-band-foreground">
      <div
        className={cn(
          WIDTH_CLASS,
          'pt-5 pb-5 md:flex md:items-end md:justify-between md:gap-12 md:pt-12 md:pb-9',
        )}
      >
        <div className="shrink-0 md:max-w-[60%]">{title}</div>
        <div className="mt-2.5 max-w-lg space-y-1.5 text-sm leading-relaxed break-keep text-band-muted md:mt-0 md:min-w-80">
          {children}
        </div>
      </div>
    </header>
  );
}

/** 화면의 주인공을 올리는 남색 판. 화면 머리 바로 아래에 이어 둔다 */
export function BandStage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="bg-band">
      <div className={cn(WIDTH_CLASS, 'px-3 pb-8 md:pb-14', className)}>{children}</div>
    </div>
  );
}

/** 첫 칸은 남색 판이 위를 막아 주므로 줄을 긋지 않는다 */
const FIRST_SECTION_CLASS =
  '[&>details:first-child]:border-t-0 [&>details:first-child]:pt-0 [&>section:first-child]:border-t-0 [&>section:first-child]:pt-0';

/** 남색 판 아래의 본문 */
export function ScreenBody({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        WIDTH_CLASS,
        'space-y-9 py-8 md:space-y-14 md:py-14',
        FIRST_SECTION_CLASS,
        className,
      )}
    >
      {children}
    </div>
  );
}
