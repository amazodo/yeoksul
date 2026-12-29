import * as React from 'react';

import { cn } from '@/lib/utils';

/** 한 줄 입력 칸 (shadcn/ui Input 모양). 오류면 aria-invalid로 테두리를 바꾼다 */
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-10 touch:min-h-11 w-full min-w-0 rounded-md border border-input bg-card px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none',
        // 자리 표시 글도 WCAG AA 4.5:1 (T6.5: /50은 2.33:1이었다)
        'placeholder:text-muted-foreground/85 disabled:cursor-not-allowed disabled:opacity-50',
        'focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
        'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
