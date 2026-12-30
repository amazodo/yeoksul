import type { ResolvedCalculationOptions } from '@yeoksul/engine';

import { appliedSettings } from '@/features/saju/applied-settings';
import { useCalcSettingsStore } from '@/stores/calc-settings-store';
import type { ViewMode } from '@/stores/view-mode-store';

/**
 * 결과 머리의 적용 설정 한 줄 (PRD 6.1·6.2, T2.6). 화면 머리의 남색 판 위에 놓는다.
 * 전문가 모드는 프로파일과 자시·진태양시(배우자 별을 껐으면 그것도)를 늘 보인다.
 * 쉬운 모드는 기본 설정이면 적지 않고, 기억해 둔 설정이 기본과 다를 때만 알린다 (T20.1).
 */
export function AppliedSettingsLine({
  options,
  mode,
}: {
  options: ResolvedCalculationOptions;
  mode: ViewMode;
}) {
  const spouseStar = useCalcSettingsStore((state) => state.spouseStar);
  const { profileTitle, timeRules, differsFromDefault } = appliedSettings(options, spouseStar);
  if (mode === 'easy') {
    if (!differsFromDefault) return null;
    return (
      <p className="font-medium text-band-foreground" data-settings-differ>
        사주를 보는 법을 기본과 다르게 골라 두었어요. 전문가 모드에서 바꿀 수 있어요.
      </p>
    );
  }
  return (
    <p data-settings-differ={differsFromDefault}>
      계산 기준: {profileTitle} · {timeRules}
      {differsFromDefault && (
        <span className="ml-1 font-medium text-band-foreground">· 기본 설정과 다름</span>
      )}
    </p>
  );
}
