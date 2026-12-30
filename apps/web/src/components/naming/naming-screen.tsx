'use client';

import type { CalculationResult } from '@yeoksul/engine';
import { DEFAULT_SOUND_ELEMENT_VARIANT, type SoundElementVariant } from '@yeoksul/knowledge';
import { useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';

import { SoundPlate } from '@/components/home/service-plates';
import { BandStage, ScreenBand, ScreenBody } from '@/components/layout/screen-band';
import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { AppliedSettingsLine } from '@/components/saju/applied-settings-line';
import { BackToForm } from '@/components/saju/no-input';
import { SettingChoices } from '@/components/saju/settings-choices';
import { initialChoiceOf } from '@/features/naming/name-letters';
import { NAMING_CAUTION, NO_SAJU_NOTE, SOUND_METHODS } from '@/features/naming/naming-view';
import {
  namePeopleOf,
  NO_PARENT_NAMES,
  type PersonResults,
  type PersonRole,
} from '@/features/naming/people';
import type { NameInput } from '@/features/naming/schema';
import { NAMING_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useNameShortlistStore } from '@/stores/name-shortlist-store';
import { useNamingPeople, type NamingPerson } from '@/stores/naming-people-store';
import { useViewModeStore, type ViewMode } from '@/stores/view-mode-store';

import { NameForm } from './name-form';
import { NameResult, openedState, type NamingState } from './name-result';
import { NameShortlist } from './name-shortlist';
import { personButtonId } from './people-fields';
import { PersonForm } from './person-form';

/** 계산을 마친 결과. 넣지 않았거나 계산하지 못했으면 null */
function resultOf({ record }: NamingPerson): CalculationResult | null {
  const outcome = record?.calculation.outcome;
  return outcome?.ok === true ? outcome.result : null;
}

/** 이름과 함께 볼 사람들의 계산 결과 */
function usePersonResults(): PersonResults {
  const { owner, father, mother } = useNamingPeople();
  return { owner: resultOf(owner), father: resultOf(father), mother: resultOf(mother) };
}

/** 화면 머리 */
function NamingHeader({ results }: { results: PersonResults }) {
  const mode = useViewModeStore((state) => state.mode);
  const result = results.owner ?? results.father ?? results.mother;
  return (
    <ScreenBand title={<ScreenHeading>{NAMING_TITLE}</ScreenHeading>}>
      <p>{NAMING_CAUTION}</p>
      <p className="text-xs">
        이름과 사주는 이 기기에서만 보고 서버로 보내지 않아요. 이름은 화면을 나가면 지워지고, 담아
        둔 이름만 남아요. 내 사주는 첫 화면에서 '이 기기에 기억하기'를 켰을 때만 남아요.
      </p>
      {result === null ? (
        <p className="text-xs" data-no-saju>
          {NO_SAJU_NOTE}
        </p>
      ) : (
        <AppliedSettingsLine options={result.options} mode={mode} />
      )}
    </ScreenBand>
  );
}

/** 방식 고르기의 이름 */
const METHOD_LABELS: Readonly<Record<ViewMode, string>> = {
  easy: '소리를 다섯 기운으로 나누는 방식',
  expert: '소리의 오행을 보는 방식',
};
/** 쉬운 모드에서 무엇을 고르는지 알려 주는 말 */
const METHOD_HINT =
  '첫소리마다 나무, 불, 흙, 쇠, 물 가운데 하나로 봐요. 나누는 방식이 두 가지인데, 잘 모르면 그대로 두세요.';

/** 소리의 오행을 보는 방식 고르기 (FR-NM-02). 고른 방식으로 다섯 소리의 오행을 바로 보인다 (T16.3) */
function MethodPicker(props: {
  value: SoundElementVariant;
  onChange: (value: SoundElementVariant) => void;
}) {
  const mode = useViewModeStore((state) => state.mode);
  const label = METHOD_LABELS[mode];
  return (
    <div className="space-y-2.5">
      <p className="text-sm font-semibold">{label}</p>
      {mode === 'easy' && <p className="text-sm text-muted-foreground">{METHOD_HINT}</p>}
      <SettingChoices
        name="naming-method"
        label={label}
        choices={SOUND_METHODS}
        value={props.value}
        onChange={props.onChange}
      />
      <SoundPlate variant={props.value} mode={mode} compact />
    </div>
  );
}

/** 이 기기에 담아 둔 이름을 화면이 열린 뒤에 읽는다 */
function useKeptNames() {
  useEffect(() => {
    void useNameShortlistStore.persist.rehydrate();
  }, []);
}

interface NamingResultProps {
  readonly state: NamingState | null;
  readonly method: SoundElementVariant;
  readonly onChange: (state: NamingState) => void;
}

/** 읽은 이름의 결과. 아직 읽지 않았으면 전에 담아 둔 이름만 보인다 */
function NamingResult({ state, method, onChange }: NamingResultProps) {
  const results = usePersonResults();
  const { owner } = useNamingPeople();
  const people = namePeopleOf(results, state?.entry ?? NO_PARENT_NAMES, method);
  if (state === null) {
    return (
      <NameShortlist
        people={people}
        method={method}
        onOpen={(kept) => {
          onChange(openedState(null, kept));
        }}
      />
    );
  }
  const ownerSex = owner.record?.entry.input.sex ?? null;
  return <NameResult {...{ state, people, ownerSex, method, onChange }} />;
}

/** 이름 입력과 결과. 넣은 사람의 사주와 이름만 함께 본다 */
function NamingBody(props: { onEditPerson: (role: PersonRole) => void; back: ReactNode }) {
  const { onEditPerson, back } = props;
  const [method, setMethod] = useState<SoundElementVariant>(DEFAULT_SOUND_ELEMENT_VARIANT);
  const [state, setState] = useState<NamingState | null>(null);
  useKeptNames();
  const read = (entry: NameInput) => {
    setState({ entry, choice: initialChoiceOf(entry), turn: (state?.turn ?? 0) + 1 });
  };
  return (
    <>
      <NamingHeader results={usePersonResults()} />
      <BandStage>
        <NameForm entry={state?.entry ?? null} onSubmit={read} onEditPerson={onEditPerson}>
          <MethodPicker value={method} onChange={setMethod} />
        </NameForm>
      </BandStage>
      <ScreenBody>
        <NamingResult state={state} method={method} onChange={setState} />
        {back}
      </ScreenBody>
    </>
  );
}

/**
 * 작명·이름 풀이 화면 (T11.4~T11.10, FR-NM-01~14). 이름만 넣어도 되고, 이름 주인과 부모님의 사주를 더할 수 있다.
 * 사주를 넣는 동안 이름 칸은 숨기기만 해서 적어 둔 이름이 남는다
 */
export function NamingScreen() {
  const viewedEntry = useBirthInputStore((state) => state.entry);
  const [editing, setEditing] = useState<PersonRole | null>(null);
  /** 입력을 마치면 눌렀던 단추로 초점을 돌려준다 */
  const finishEditing = () => {
    flushSync(() => {
      setEditing(null);
    });
    if (editing !== null) document.getElementById(personButtonId(editing))?.focus();
  };
  return (
    <>
      {editing !== null && <PersonForm role={editing} onDone={finishEditing} />}
      <div hidden={editing !== null}>
        <NamingBody
          onEditPerson={setEditing}
          back={viewedEntry === null ? <BackToForm label="첫 화면으로" /> : <BackToResult />}
        />
      </div>
    </>
  );
}
