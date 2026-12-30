import { SettingChoices } from '@/components/saju/settings-choices';
import { WAY_CHOICES, WAY_HINT, type MovingWay, type WayAdvice } from '@/features/daypick/day-plan';

/** 이사 가는 쪽 고르기의 속성 */
export interface MovingWayProps {
  readonly way: MovingWay;
  readonly onWay: (way: MovingWay) => void;
  readonly ways: readonly WayAdvice[];
}

/** 이사 가는 쪽을 고르고 그 해의 풀이를 본다 (T13.6, FR-DP-12) */
export function MovingWayPicker({ way, onWay, ways }: MovingWayProps) {
  return (
    <div className="space-y-2 text-sm leading-relaxed" data-moving-way>
      <p className="font-semibold">어느 쪽으로 이사하나요?</p>
      <SettingChoices
        name="daypick-way"
        label="이사 가는 쪽"
        choices={WAY_CHOICES}
        fill
        value={way}
        onChange={onWay}
      />
      <p className="text-xs text-muted-foreground">{WAY_HINT}</p>
      <div aria-live="polite" className="space-y-2">
        {ways.map(({ period, text }) => (
          <p key={text} data-way-advice>
            {period !== null && <span className="font-semibold">{period} </span>}
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}
