'use client';

import { useViewModeStore } from '@/stores/view-mode-store';

/** 지금 화면 모드에서 보게 될 내용 안내 (PRD 4.8 표) */
export function ModeHint() {
  const mode = useViewModeStore((state) => state.mode);
  return (
    <p className="text-sm text-muted-foreground" aria-live="polite">
      {mode === 'easy'
        ? '쉬운 모드: 여덟 글자와 오행, 성격과 오늘·이번 달·올해의 운을 쉬운 문장으로 보여줍니다.'
        : '전문가 모드: 원국표(십신·지장간·12운성), 용신 비교, 계산 과정까지 펼쳐 보여줍니다.'}
    </p>
  );
}
