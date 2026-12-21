import * as React from 'react';

import { cn } from '@/lib/utils';

/** 입력 칸 이름표 (shadcn/ui Label 모양, 네이티브 label) */
function Label({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      data-slot="label"
      className={cn('text-sm leading-none font-medium select-none', className)}
      {...props}
    />
  );
}

export { Label };
