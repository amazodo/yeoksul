import type { NamePeople } from '@yeoksul/engine';
import type { SoundElementVariant } from '@yeoksul/knowledge';
import { useEffect, useRef, useState } from 'react';

import { ReferenceSection } from '@/components/fortune/reference-section';
import { candidatesOf, type CandidateView } from '@/features/naming/name-candidates';
import type { HanjaChoice } from '@/features/naming/name-letters';
import { nameReportOf, namingReferenceOf } from '@/features/naming/name-report';
import { suggestionOf } from '@/features/naming/naming-view';
import { orderTextOf } from '@/features/naming/people';
import { peopleReportOf } from '@/features/naming/people-report';
import type { NameInput } from '@/features/naming/schema';
import { useViewModeStore } from '@/stores/view-mode-store';

import { HanjaPicker } from './hanja-picker';
import { NameCandidates, type CandidateFilter } from './name-candidates';
import { NameReportView } from './name-reading';
import { PeopleReading } from './people-reading';
import { SoundSuggestions } from './sound-suggestions';

/** 화면에서 고른 것. 이름은 이 상태로만 두어 나가면 사라진다 (FR-NM-07) */
export interface NamingState {
  readonly entry: NameInput;
  readonly choice: HanjaChoice;
  /** 이름을 읽거나 후보를 고른 횟수. 바뀔 때마다 결과의 처음으로 옮긴다 */
  readonly turn: number;
}

interface NameResultProps {
  readonly state: NamingState;
  readonly people: NamePeople;
  readonly method: SoundElementVariant;
  readonly onChange: (state: NamingState) => void;
}

/** 후보를 고른 뒤의 상태: 성의 한자와 부모님은 그대로 둔다 */
function pickedState(state: NamingState, { name, hanja }: CandidateView): NamingState {
  const { entry, choice, turn } = state;
  return {
    entry: { ...entry, givenName: name },
    choice: [...choice.slice(0, entry.surname.length), ...Array.from(hanja)],
    turn: turn + 1,
  };
}

/** 이름 후보 칸: 성만 있어도 나온다 */
function CandidateArea({ state, people, method, onChange }: NameResultProps) {
  const [filter, setFilter] = useState<CandidateFilter>({ trait: 'sports', who: 'both' });
  const { surname } = state.entry;
  const surnameHanja = state.choice.slice(0, surname.length);
  const candidates = candidatesOf({ surname, surnameHanja, ...filter }, people, method);
  const hasCarrier = candidates.some((candidate) => candidate.carries !== null);
  return (
    <NameCandidates
      surname={surname}
      filter={filter}
      orderText={orderTextOf(people, hasCarrier)}
      candidates={candidates}
      onFilter={setFilter}
      onPick={(candidate) => {
        onChange(pickedState(state, candidate));
      }}
    />
  );
}

/** 한자와 종합 풀이. 이름을 읽거나 후보를 고르면 여기로 초점을 옮긴다 */
function NameTop({ state, people, method, onChange }: NameResultProps) {
  const topRef = useRef<HTMLDivElement>(null);
  const { entry, choice, turn } = state;
  useEffect(() => {
    topRef.current?.focus();
  }, [turn]);
  const report = nameReportOf(entry, choice, people, method);
  const peopleReport = peopleReportOf(people, report?.evaluation ?? null, entry.givenName);
  return (
    <div ref={topRef} tabIndex={-1} className="space-y-5 outline-none" data-name-top>
      <HanjaPicker
        name={`${entry.surname}${entry.givenName}`}
        choice={choice}
        onChange={(next) => {
          onChange({ ...state, choice: next });
        }}
      />
      {report === null ? (
        <div className="space-y-5 text-sm leading-relaxed" data-name-people-only>
          <PeopleReading report={peopleReport} hasName={false} />
        </div>
      ) : (
        <NameReportView report={report} people={peopleReport} />
      )}
    </div>
  );
}

/** 읽은 이름의 결과: 한자, 종합 풀이, 이름 후보, 어울리는 첫소리, 참고 */
export function NameResult(props: NameResultProps) {
  const { state, people, method } = props;
  const mode = useViewModeStore((store) => store.mode);
  const report = nameReportOf(state.entry, state.choice, people, method);
  const suggestion = suggestionOf(state.entry, people.owner, method);
  return (
    <div className="space-y-7" data-name-result>
      <NameTop {...props} />
      <CandidateArea {...props} />
      {suggestion !== null && <SoundSuggestions suggestion={suggestion} />}
      <ReferenceSection content={namingReferenceOf(report, people)} showIds={mode === 'expert'} />
    </div>
  );
}
