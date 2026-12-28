import type { ComponentProps, ReactNode } from 'react';

import { cn } from '@/lib/utils';

/** 칸 제목의 글꼴과 크기 */
export const SECTION_TITLE_CLASS =
  'font-display text-xl leading-snug font-bold break-keep text-primary md:text-2xl';

/** 책 쪽 안의 제목: 칸 제목보다 조금 작다 */
export const PAGE_TITLE_CLASS =
  'font-display text-lg leading-snug font-bold break-keep text-primary md:text-xl';

/** 제목 줄과 본문의 자리: 넓은 화면은 옛 책의 두주처럼 제목을 왼쪽 여백에 둔다 */
const MARGIN_GRID = 'md:grid md:grid-cols-[13rem_minmax(0,1fr)] md:gap-x-12';

interface ScreenSectionProps extends Omit<ComponentProps<'section'>, 'title'> {
  readonly titleId: string;
  readonly title: ReactNode;
  /** 제목 아래의 작은 안내 */
  readonly note?: ReactNode;
  /** 표나 그림처럼 넓게 쓸 칸. 아니면 글을 읽기 좋은 너비로 묶는다 */
  readonly wide?: boolean;
}

/** 본문 칸 하나 (T16.2): 가는 줄로 나누고 상자에 넣지 않는다 */
export function ScreenSection(props: ScreenSectionProps) {
  const { titleId, title, note, wide = false, className, children, ...rest } = props;
  return (
    <section
      aria-labelledby={titleId}
      className={cn('border-t border-primary/30 pt-5 md:pt-8', MARGIN_GRID, className)}
      {...rest}
    >
      <div className="space-y-2">
        <h2 id={titleId} className={SECTION_TITLE_CLASS}>
          {title}
        </h2>
        {note !== undefined && (
          <div className="text-xs leading-relaxed text-muted-foreground md:text-sm">{note}</div>
        )}
      </div>
      <div className={cn('mt-4 min-w-0 leading-relaxed md:mt-0', !wide && 'max-w-2xl')}>
        {children}
      </div>
    </section>
  );
}
