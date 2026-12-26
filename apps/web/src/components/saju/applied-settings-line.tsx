import type { ResolvedCalculationOptions } from '@yeoksul/engine';

import { appliedSettings } from '@/features/saju/applied-settings';
import { useCalcSettingsStore } from '@/stores/calc-settings-store';
import type { ViewMode } from '@/stores/view-mode-store';

/**
 * 결과 머리의 적용 설정 한 줄 (PRD 6.1·6.2, T2.6). 설정을 기억하므로 두 모드 모두 보인다.
 * 쉬운 모드는 프로파일 이름만, 전문가 모드는 자시·진태양시(배우자 별을 껐으면 그것도)까지 보인다.
 */
export function AppliedSettingsLine({
  options,
  mode,
}: {
  options: ResolvedCalculationOptions;
  mode: ViewMode;
}) {
  const spouseStar = useCalcSettingsStore((state) => state.spouseStar);
  const applied = appliedSettings(options, spouseStar);
  return (
    <p className="text-sm text-muted-foreground" data-settings-differ={applied.differsFromDefault}>
      계산 기준: {applied.profileTitle}
      {mode === 'expert' && ` · ${applied.timeRules}`}
      {applied.differsFromDefault && (
        <span className="ml-1 font-medium text-foreground">
          · 기본 설정과 다름{mode === 'easy' && ' (전문가 모드에서 바꿀 수 있습니다)'}
        </span>
      )}
    </p>
  );
}
