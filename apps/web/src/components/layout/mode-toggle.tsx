'use client';

import { Button } from '@/components/ui/button';
import { useViewModeStore, type ViewMode } from '@/stores/view-mode-store';

/** 모드 버튼 이름 */
const MODE_LABELS: Readonly<Record<ViewMode, string>> = {
  easy: '쉬운 모드',
  expert: '전문가 모드',
};

/** 쉬운 모드 ↔ 전문가 모드 전환 (FR-MODE-01) */
export function ModeToggle() {
  const mode = useViewModeStore((state) => state.mode);
  const setMode = useViewModeStore((state) => state.setMode);
  return (
    <div role="group" aria-label="화면 모드" className="flex rounded-lg bg-muted p-0.5">
      {(Object.keys(MODE_LABELS) as ViewMode[]).map((value) => (
        <Button
          key={value}
          type="button"
          size="sm"
          variant={mode === value ? 'default' : 'ghost'}
          aria-pressed={mode === value}
          className="h-8 px-2.5 text-xs sm:px-3 sm:text-sm"
          onClick={() => {
            setMode(value);
          }}
        >
          {MODE_LABELS[value]}
        </Button>
      ))}
    </div>
  );
}
