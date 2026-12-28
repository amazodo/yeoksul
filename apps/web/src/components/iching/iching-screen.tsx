'use client';

import { useState } from 'react';

import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { BackToForm } from '@/components/saju/no-input';
import { SettingChoices } from '@/components/saju/settings-choices';
import { Button } from '@/components/ui/button';
import { castOf, ICHING_CAUTION, lineLabel, REPEAT_NOTE } from '@/features/iching/iching-view';
import { ICHING_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { ManualThrows, NO_THROWS, TossButtons, type Throws } from './coin-throws';
import { IchingResult } from './iching-result';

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
    <p className="text-sm text-muted-foreground" aria-live="polite" data-throws={done.length}>
      {done.length === 0
        ? '아직 던지지 않았어요. 첫 번째가 맨 아래 줄이 돼요.'
        : `앞면의 수: ${done.join(' · ')}`}
    </p>
  );
}

/** 넣지 않은 것과 근거의 한계 (접어 둠) */
function MethodNote() {
  return (
    <details className="text-sm leading-relaxed">
      <summary className="cursor-pointer text-muted-foreground">어떻게 읽나요</summary>
      <div className="space-y-2 pt-2">
        <p>
          동전 셋의 앞면을 3, 뒷면을 2로 세어 더해요. 6은{' '}
          {lineLabel({ yang: false, changing: true })}, 7은 양, 8은 음, 9는{' '}
          {lineLabel({ yang: true, changing: true })}이에요. 앞면을 3으로 보는 것은 요즘 널리 쓰는
          약속이고, 옛 글은 확인하지 못했어요.
        </p>
        <p>
          몇 자리가 변했는지에 따라 어느 괘를 중심으로 읽을지는 주희의 『역학계몽』을 따랐어요. 이
          책은 변하는 줄마다의 글(효사)까지 읽으라고 하지만, 그 풀이는 아직 없어요.
        </p>
        <p>좋고 나쁨을 점수로 매기지 않아요. 풀이는 『주역』의 글을 바탕으로 새로 썼어요.</p>
      </div>
    </details>
  );
}

/** 여섯 번을 다 던진 뒤: 풀이와 다시 던지기 */
function FinishedCast({ heads, onRestart }: { heads: readonly number[]; onRestart: () => void }) {
  const mode = useViewModeStore((state) => state.mode);
  return (
    <>
      <IchingResult cast={castOf(heads)} mode={mode} />
      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-muted-foreground">{REPEAT_NOTE}</p>
        <Button type="button" variant="outline" onClick={onRestart}>
          새 물음으로 다시 던지기
        </Button>
      </div>
    </>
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
    <div className="space-y-3">
      <TossButtons throws={throws} onChange={onChange} />
      <ThrowList throws={throws} />
    </div>
  );
}

/** 던지기와 결과 */
function CastingArea() {
  const [method, setMethod] = useState<ThrowMethod>('screen');
  const [throws, setThrows] = useState<Throws>(NO_THROWS);
  const heads = throws.filter((item) => item !== null);
  const restart = () => {
    setThrows(NO_THROWS);
  };
  const changeMethod = (value: ThrowMethod) => {
    setMethod(value);
    restart();
  };
  return (
    <>
      <SettingChoices
        name="iching-method"
        label="던지는 방법"
        choices={THROW_METHODS}
        value={method}
        onChange={changeMethod}
      />
      <ThrowArea method={method} throws={throws} onChange={setThrows} />
      {heads.length === throws.length && <FinishedCast heads={heads} onRestart={restart} />}
    </>
  );
}

/** 주역 점 화면 (T12.4, FR-IC-01~06). 생년월일을 쓰지 않아 첫 화면에서도 바로 온다 */
export function IchingScreen() {
  const hasEntry = useBirthInputStore((state) => state.entry !== null);
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <ScreenHeading>{ICHING_TITLE}</ScreenHeading>
        <p className="text-sm leading-relaxed">{ICHING_CAUTION}</p>
        <p className="text-xs text-muted-foreground">
          물음은 적지 않아도 돼요. 던진 결과는 이 기기에서만 쓰고 저장하지 않아요.
        </p>
      </header>
      <CastingArea />
      <MethodNote />
      {hasEntry ? <BackToResult /> : <BackToForm label="첫 화면으로" />}
    </div>
  );
}
