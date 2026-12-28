'use client';

import type { CalculationResult } from '@yeoksul/engine';
import { DEFAULT_SOUND_ELEMENT_VARIANT, type SoundElementVariant } from '@yeoksul/knowledge';
import { useState } from 'react';

import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { AppliedSettingsLine } from '@/components/saju/applied-settings-line';
import { BackToForm, NoInput } from '@/components/saju/no-input';
import { SettingChoices } from '@/components/saju/settings-choices';
import {
  nameComparisonOf,
  nameOwnerOf,
  NAMING_CAUTION,
  SOUND_METHODS,
  suggestionOf,
} from '@/features/naming/naming-view';
import type { NameEntry } from '@/features/naming/schema';
import { NAMING_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { NameForm } from './name-form';
import { NamePoints, NameSounds } from './name-reading';
import { SoundSuggestions } from './sound-suggestions';

/** 넣지 않은 것과 그 까닭 (FR-NM-06, 접어 둠) */
function OmittedNote() {
  return (
    <details className="text-sm leading-relaxed">
      <summary className="cursor-pointer text-muted-foreground">획수와 점수는 왜 없나요</summary>
      <div className="space-y-2 pt-2">
        <p>
          획수를 더해 길흉을 정하는 81수리는 1920년대 후반 일본에서 나온 방법이에요. 송나라의 81수와
          견주면 27개의 길흉이 서로 반대라, 어느 쪽이 맞는지 댈 근거가 없어서 넣지 않았어요.
        </p>
        <p>한자의 획수와 뜻으로 보는 풀이는 아직 없어요. 이름에 점수도 매기지 않아요.</p>
      </div>
    </details>
  );
}

/** 읽은 이름의 결과: 소리, 풀이, 참고할 첫소리 */
function NameResult(props: {
  entry: NameEntry;
  result: CalculationResult;
  method: SoundElementVariant;
}) {
  const mode = useViewModeStore((state) => state.mode);
  const owner = nameOwnerOf(props.result);
  const comparison = nameComparisonOf(props.entry, owner, props.method);
  const suggestion = suggestionOf(props.entry, owner, props.method);
  return (
    <div className="space-y-6" aria-live="polite" data-name-result>
      {comparison !== null && (
        <>
          <NameSounds comparison={comparison} />
          <NamePoints comparison={comparison} mode={mode} />
        </>
      )}
      {suggestion !== null && <SoundSuggestions suggestion={suggestion} />}
    </div>
  );
}

/** 이름 입력과 결과. 이름은 이 화면의 상태로만 두어 나가면 사라진다 (FR-NM-07) */
function NamingBody({ result }: { result: CalculationResult }) {
  const mode = useViewModeStore((state) => state.mode);
  const [method, setMethod] = useState<SoundElementVariant>(DEFAULT_SOUND_ELEMENT_VARIANT);
  const [entry, setEntry] = useState<NameEntry | null>(null);
  return (
    <>
      <header className="space-y-2">
        <ScreenHeading>{NAMING_TITLE}</ScreenHeading>
        <p className="text-sm leading-relaxed">{NAMING_CAUTION}</p>
        <p className="text-xs text-muted-foreground">
          이름은 이 기기에서만 읽어요. 서버로 보내거나 저장하지 않고, 화면을 나가면 지워져요.
        </p>
        <AppliedSettingsLine options={result.options} mode={mode} />
      </header>
      <NameForm onSubmit={setEntry} />
      <div className="space-y-1.5">
        <p className="text-xs font-semibold">오행을 보는 방식</p>
        <SettingChoices
          name="naming-method"
          label="오행을 보는 방식"
          choices={SOUND_METHODS}
          value={method}
          onChange={setMethod}
        />
      </div>
      {entry !== null && <NameResult entry={entry} result={result} method={method} />}
      <OmittedNote />
    </>
  );
}

/**
 * 이름 풀이 화면 (T11.4, FR-NM-01~07). 내 사주는 결과 화면에서 계산해 둔 것을 쓴다.
 * 내 입력이 없으면(새로 고침·바로 열기) 첫 화면으로 안내한다
 */
export function NamingScreen() {
  const { entry, calculation } = useBirthInputStore();
  if (entry === null || calculation === null) return <NoInput />;
  const { outcome } = calculation;
  return (
    <div className="space-y-6">
      {outcome.ok ? (
        <NamingBody result={outcome.result} />
      ) : (
        <>
          <ScreenHeading>{NAMING_TITLE}</ScreenHeading>
          <p className="text-sm text-destructive">내 사주를 계산하지 못해 이름을 견줄 수 없어요.</p>
          <BackToForm label="내 입력 고치기" />
        </>
      )}
      <BackToResult />
    </div>
  );
}
