'use client';

import type { CalculationResult, NameOwner } from '@yeoksul/engine';
import { DEFAULT_SOUND_ELEMENT_VARIANT, type SoundElementVariant } from '@yeoksul/knowledge';
import { useRef, useState } from 'react';

import { ReferenceSection } from '@/components/fortune/reference-section';
import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { AppliedSettingsLine } from '@/components/saju/applied-settings-line';
import { BackToForm } from '@/components/saju/no-input';
import { SettingChoices } from '@/components/saju/settings-choices';
import { candidatesOf, type CandidateView } from '@/features/naming/name-candidates';
import { initialChoiceOf, type HanjaChoice } from '@/features/naming/name-letters';
import { nameReportOf, namingReferenceOf } from '@/features/naming/name-report';
import {
  nameOwnerOf,
  NAMING_CAUTION,
  NO_SAJU_NOTE,
  SOUND_METHODS,
  suggestionOf,
} from '@/features/naming/naming-view';
import type { NameEntry } from '@/features/naming/schema';
import { NAMING_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { HanjaPicker } from './hanja-picker';
import { NameCandidates, type CandidateFilter } from './name-candidates';
import { NameForm } from './name-form';
import { NameReportView } from './name-reading';
import { SoundSuggestions } from './sound-suggestions';

/** 화면에서 고른 것. 이름은 이 상태로만 두어 나가면 사라진다 (FR-NM-07) */
interface NamingState {
  readonly entry: NameEntry;
  readonly choice: HanjaChoice;
}

/** 이름 후보 칸: 성만 있어도 나온다 */
function CandidateArea(props: {
  state: NamingState;
  owner: NameOwner | null;
  method: SoundElementVariant;
  onPick: (candidate: CandidateView) => void;
}) {
  const { state, owner, method, onPick } = props;
  const [filter, setFilter] = useState<CandidateFilter>({ trait: 'sports', who: 'both' });
  const { surname } = state.entry;
  const surnameHanja = state.choice.slice(0, surname.length);
  return (
    <NameCandidates
      surname={surname}
      filter={filter}
      hasOwner={owner !== null}
      candidates={candidatesOf({ surname, surnameHanja, ...filter }, owner, method)}
      onFilter={setFilter}
      onPick={onPick}
    />
  );
}

/** 후보를 고른 뒤의 상태: 성의 한자는 그대로 둔다 */
function pickedState({ entry, choice }: NamingState, { name, hanja }: CandidateView): NamingState {
  const { surname } = entry;
  return {
    entry: { surname, givenName: name },
    choice: [...choice.slice(0, surname.length), ...Array.from(hanja)],
  };
}

interface NameResultProps {
  state: NamingState;
  owner: NameOwner | null;
  method: SoundElementVariant;
  onChange: (state: NamingState) => void;
}

/** 읽은 이름의 결과: 한자, 종합 풀이, 이름 후보, 어울리는 첫소리, 참고 */
function NameResult({ state, owner, method, onChange }: NameResultProps) {
  const mode = useViewModeStore((store) => store.mode);
  const topRef = useRef<HTMLDivElement>(null);
  const { entry, choice } = state;
  const report = nameReportOf(entry, choice, owner, method);
  const suggestion = suggestionOf(entry, owner, method);
  const pick = (candidate: CandidateView) => {
    onChange(pickedState(state, candidate));
    topRef.current?.focus();
  };
  const changeHanja = (next: HanjaChoice) => {
    onChange({ entry, choice: next });
  };
  const name = `${entry.surname}${entry.givenName}`;
  return (
    <div className="space-y-7" data-name-result>
      <div ref={topRef} tabIndex={-1} className="space-y-5 outline-none" data-name-top>
        <HanjaPicker name={name} choice={choice} onChange={changeHanja} />
        {report !== null && <NameReportView report={report} />}
      </div>
      <CandidateArea state={state} owner={owner} method={method} onPick={pick} />
      {suggestion !== null && <SoundSuggestions suggestion={suggestion} />}
      <ReferenceSection content={namingReferenceOf(report)} showIds={mode === 'expert'} />
    </div>
  );
}

/** 화면 머리 */
function NamingHeader({ result }: { result: CalculationResult | null }) {
  const mode = useViewModeStore((state) => state.mode);
  return (
    <header className="space-y-2">
      <ScreenHeading>{NAMING_TITLE}</ScreenHeading>
      <p className="text-sm leading-relaxed">{NAMING_CAUTION}</p>
      <p className="text-xs text-muted-foreground">
        이름은 이 기기에서만 읽어요. 서버로 보내거나 저장하지 않고, 화면을 나가면 지워져요.
      </p>
      {result === null ? (
        <p className="text-xs text-muted-foreground" data-no-saju>
          {NO_SAJU_NOTE}
        </p>
      ) : (
        <AppliedSettingsLine options={result.options} mode={mode} />
      )}
    </header>
  );
}

/** 소리의 오행을 보는 방식 고르기 (FR-NM-02) */
function MethodPicker(props: {
  value: SoundElementVariant;
  onChange: (value: SoundElementVariant) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-semibold">소리의 오행을 보는 방식</p>
      <SettingChoices
        name="naming-method"
        label="소리의 오행을 보는 방식"
        choices={SOUND_METHODS}
        value={props.value}
        onChange={props.onChange}
      />
    </div>
  );
}

/** 이름 입력과 결과. 사주가 없으면(null) 소리와 한자, 획수만 본다 */
function NamingBody({ result }: { result: CalculationResult | null }) {
  const [method, setMethod] = useState<SoundElementVariant>(DEFAULT_SOUND_ELEMENT_VARIANT);
  const [state, setState] = useState<NamingState | null>(null);
  return (
    <>
      <NamingHeader result={result} />
      <NameForm
        entry={state?.entry ?? null}
        onSubmit={(entry) => {
          setState({ entry, choice: initialChoiceOf(entry) });
        }}
      />
      <MethodPicker value={method} onChange={setMethod} />
      {state !== null && (
        <NameResult
          state={state}
          owner={result === null ? null : nameOwnerOf(result)}
          method={method}
          onChange={setState}
        />
      )}
    </>
  );
}

/**
 * 작명·이름 풀이 화면 (T11.4~T11.8, FR-NM-01~12). 내 사주는 결과 화면에서 계산해 둔 것을 쓴다.
 * 첫 화면에서 바로 왔거나 새로 고쳐 사주가 없으면 이름만 본다
 */
export function NamingScreen() {
  const { entry, calculation } = useBirthInputStore();
  const outcome = entry === null ? null : (calculation?.outcome ?? null);
  return (
    <div className="space-y-6">
      {outcome === null || outcome.ok ? (
        <NamingBody result={outcome?.result ?? null} />
      ) : (
        <>
          <ScreenHeading>{NAMING_TITLE}</ScreenHeading>
          <p className="text-sm text-destructive">내 사주를 계산하지 못해 이름을 견줄 수 없어요.</p>
          <BackToForm label="내 입력 고치기" />
        </>
      )}
      {outcome === null ? <BackToForm label="첫 화면으로" /> : <BackToResult />}
    </div>
  );
}
