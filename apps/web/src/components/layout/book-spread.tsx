import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/** 쪽 하나의 안쪽 여백 */
const PAGE_CLASS = 'min-w-0 p-3 sm:p-5 lg:p-7';

/** 옛 책의 네 둘레 겹줄(사주쌍변)로 두른 종이 한 장 */
export function BookFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="bg-card p-1.5 text-card-foreground md:p-2">
      <div className="border-[3px] border-primary p-[3px]">
        <div className={cn('border border-primary', className)}>{children}</div>
      </div>
    </div>
  );
}

/**
 * 펼친 책 두 쪽 (T16.2): 화면마다 주인공을 여기에 놓는다. 넓은 화면은 나란히, 휴대폰은 위아래로 둔다.
 * even이 아니면 왼쪽이 조금 넓다
 */
export function BookSpread(props: {
  left: ReactNode;
  right: ReactNode;
  even?: boolean;
  /** 두 쪽 아래에 걸치는 줄 */
  footer?: ReactNode;
}) {
  const { left, right, even = false, footer } = props;
  return (
    <BookFrame
      className={cn(
        'grid grid-cols-[minmax(0,1fr)]',
        even
          ? 'md:grid-cols-[repeat(2,minmax(0,1fr))]'
          : 'md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]',
      )}
    >
      <div className={PAGE_CLASS}>{left}</div>
      <div className={cn(PAGE_CLASS, 'border-t border-primary md:border-t-0 md:border-l')}>
        {right}
      </div>
      {footer !== undefined && (
        <div className={cn(PAGE_CLASS, 'border-t border-primary md:col-span-2')}>{footer}</div>
      )}
    </BookFrame>
  );
}
