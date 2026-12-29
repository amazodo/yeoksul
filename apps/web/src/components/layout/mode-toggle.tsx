'use client';

import { Button } from '@/components/ui/button';
import { useViewModeStore, type ViewMode } from '@/stores/view-mode-store';

/** 모드 버튼 이름 */
const MODE_LABELS: Readonly<Record<ViewMode, string>> = {
  easy: '쉬운 모드',
  expert: '전문가 모드',
};

/** 쉬운 모드 ↔ 전문가 모드 전환 (FR-MODE-01). 글자를 크게 키우면 이름이 두 줄이 되어 머리글이 넘치지 않는다 (T18.9) */
export function ModeToggle() {
  const mode = useViewModeStore((state) => state.mode);
  const setMode = useViewModeStore((state) => state.setMode);
  return (
    <div role="group" aria-label="화면 모드" className="flex rounded-lg bg-band-raised p-0.5">
      {(Object.keys(MODE_LABELS) as ViewMode[]).map((value) => (
        <Button
          key={value}
          type="button"
          size="sm"
          variant="ghost"
          aria-pressed={mode === value}
          className="tap-area h-8 min-w-0 shrink px-2 text-xs leading-tight whitespace-normal text-band-muted hover:bg-transparent hover:text-band-foreground focus-visible:ring-gold aria-pressed:bg-band-foreground aria-pressed:text-band sm:px-3 sm:text-sm touch:min-h-0"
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
