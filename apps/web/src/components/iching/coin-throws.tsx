import { COIN_COUNT } from '@yeoksul/engine';
import { LINE_COUNT } from '@yeoksul/knowledge';

import { SettingChoices } from '@/components/saju/settings-choices';
import { Button } from '@/components/ui/button';
import { tossCoins } from '@/features/iching/coins';

/** 던진 앞면의 수. 아직 안 넣은 자리는 null */
export type Throws = readonly (number | null)[];

/** 아직 하나도 던지지 않음 */
export const NO_THROWS: Throws = Array.from({ length: LINE_COUNT }, () => null);

/** 화면에서 던지기: 한 번씩, 또는 남은 것을 한꺼번에 */
export function TossButtons(props: { throws: Throws; onChange: (throws: Throws) => void }) {
  const { throws, onChange } = props;
  const next = throws.indexOf(null);
  if (next === -1) return null;
  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        size="lg"
        onClick={() => {
          onChange(throws.map((heads, index) => (index === next ? tossCoins() : heads)));
        }}
      >
        동전 세 개 던지기 ({next + 1}/{LINE_COUNT})
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => {
          onChange(throws.map((heads) => heads ?? tossCoins()));
        }}
      >
        남은 것 한꺼번에 던지기
      </Button>
    </div>
  );
}

/** 앞면의 수 고르기 (0~3) */
const HEADS_CHOICES = Array.from({ length: COIN_COUNT + 1 }, (_, heads) => ({
  value: String(heads),
  label: `${String(heads)}개`,
}));

/** 직접 던진 동전 넣기: 던진 차례대로 앞면이 몇 개였는지 */
export function ManualThrows(props: { throws: Throws; onChange: (throws: Throws) => void }) {
  const { throws, onChange } = props;
  return (
    <div className="space-y-2">
      <p className="text-sm leading-relaxed text-muted-foreground">
        동전 세 개를 여섯 번 던지고, 던진 차례대로 앞면(숫자가 아닌 그림 쪽)이 몇 개 나왔는지
        고르세요.
      </p>
      <ol className="space-y-1.5">
        {throws.map((heads, index) => {
          const label = `${String(index + 1)}번째 앞면`;
          return (
            <li key={label} className="flex items-center justify-between gap-2">
              <span className="text-sm">{label}</span>
              <SettingChoices
                name={`iching-throw-${String(index)}`}
                label={label}
                choices={HEADS_CHOICES}
                value={heads === null ? '' : String(heads)}
                onChange={(value) => {
                  onChange(throws.map((item, at) => (at === index ? Number(value) : item)));
                }}
              />
            </li>
          );
        })}
      </ol>
    </div>
  );
}
