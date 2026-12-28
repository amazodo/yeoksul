import type { ReactNode } from 'react';

/** 제목 바로 아래의 안내: 무슨 칸이고 어떻게 보는지 (T17.1) */
export function SectionGuide({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground" data-guide>
      {children}
    </p>
  );
}
