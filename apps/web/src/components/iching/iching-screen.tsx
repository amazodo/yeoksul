'use client';

import { useState, type ReactNode } from 'react';

import { BookSpread } from '@/components/layout/book-spread';
import { BandStage, ScreenBand, ScreenBody } from '@/components/layout/screen-band';
import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { BackToForm } from '@/components/saju/no-input';
import { SettingChoices } from '@/components/saju/settings-choices';
import { Button } from '@/components/ui/button';
import { castOf, ICHING_CAUTION, REPEAT_NOTE } from '@/features/iching/iching-view';
import { ICHING_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { CastPlate, CoinTray } from './cast-plate';
import { ManualThrows, NO_THROWS, TossButtons, type Throws } from './coin-throws';
import { IchingReference, IchingResult } from './iching-result';

/** 던지는 방법 */
const THROW_METHODS = [
  { value: 'screen', label: '여기서 던지기' },
  { value: 'manual', label: '내 동전으로 던지기' },
] as const;
type ThrowMethod = (typeof THROW_METHODS)[number]['value'];

/** 지금까지 던진 결과 (화면에서 던질 때) */
function ThrowList({ throws }: { throws: Throws }) {
  const done = throws.filter((heads) => heads !== null);
  return (
    <p
      className="text-center text-sm text-muted-foreground"
      aria-live="polite"
      data-throws={done.length}
    >
      {done.length === 0
        ? '아직 던지지 않았어요. 첫 번째가 맨 아래 줄이 돼요.'
        : `앞면의 수: ${done.join(' · ')}`}
    </p>
  );
}

/** 여섯 번을 다 던진 뒤: 되풀이하지 말라는 안내와 다시 던지기 */
function RestartNote({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="space-y-3 border-t pt-4">
      <p className="text-sm leading-relaxed text-muted-foreground">{REPEAT_NOTE}</p>
      <Button type="button" variant="outline" onClick={onRestart}>
        새 물음으로 다시 던지기
      </Button>
    </div>
  );
}

/** 고른 방법으로 던지는 칸 */
function ThrowArea(props: {
  method: ThrowMethod;
  throws: Throws;
  onChange: (throws: Throws) => void;
}) {
  const { method, throws, onChange } = props;
  if (method === 'manual') return <ManualThrows throws={throws} onChange={onChange} />;
  return (
    <div className="space-y-4">
      <CoinTray throws={throws} />
      <ThrowList throws={throws} />
      <TossButtons throws={throws} onChange={onChange} />
    </div>
  );
}

/** 왼쪽 쪽: 던지는 방법과 동전, 다 던졌으면 다시 던지기 */
function ThrowPage(props: { throws: Throws; onChange: (throws: Throws) => void }) {
  const { throws, onChange } = props;
  const [method, setMethod] = useState<ThrowMethod>('screen');
  return (
    <div className="space-y-5">
      <SettingChoices
        name="iching-method"
        label="던지는 방법"
        choices={THROW_METHODS}
        value={method}
        onChange={(value) => {
          setMethod(value);
          onChange(NO_THROWS);
        }}
      />
      <ThrowArea method={method} throws={throws} onChange={onChange} />
      {!throws.includes(null) && (
        <RestartNote
          onRestart={() => {
            onChange(NO_THROWS);
          }}
        />
      )}
    </div>
  );
}

/** 던지기와 결과. 왼쪽에서 던지면 오른쪽에 괘가 쌓인다 (T16.3) */
function CastingArea({ back }: { back: ReactNode }) {
  const [throws, setThrows] = useState<Throws>(NO_THROWS);
  const mode = useViewModeStore((state) => state.mode);
  const heads = throws.filter((item) => item !== null);
  const cast = heads.length === throws.length ? castOf(heads) : null;
  return (
    <>
      <BandStage>
        <BookSpread
          even
          left={<ThrowPage throws={throws} onChange={setThrows} />}
          right={<CastPlate throws={throws} cast={cast} mode={mode} />}
        />
      </BandStage>
      <ScreenBody>
        {cast !== null && <IchingResult cast={cast} mode={mode} />}
        <IchingReference cast={cast} mode={mode} />
        {back}
      </ScreenBody>
    </>
  );
}

/** 주역 점 화면 (T12.4, FR-IC-01~06). 생년월일을 쓰지 않아 첫 화면에서도 바로 온다 */
export function IchingScreen() {
  const hasEntry = useBirthInputStore((state) => state.entry !== null);
  return (
    <>
      <ScreenBand title={<ScreenHeading>{ICHING_TITLE}</ScreenHeading>}>
        <p>{ICHING_CAUTION}</p>
        <p className="text-xs">
          물음은 적지 않아도 돼요. 던진 결과는 이 기기에서만 쓰고 저장하지 않아요.
        </p>
      </ScreenBand>
      <CastingArea back={hasEntry ? <BackToResult /> : <BackToForm label="첫 화면으로" />} />
    </>
  );
}
