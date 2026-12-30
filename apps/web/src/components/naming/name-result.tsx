import type { NamePeople, Sex } from '@yeoksul/engine';
import type { SoundElementVariant } from '@yeoksul/knowledge';
import { useEffect, useRef, useState } from 'react';

import { ReferenceSection } from '@/components/fortune/reference-section';
import { candidatesOf, whoOf, type CandidateView } from '@/features/naming/name-candidates';
import type { HanjaChoice } from '@/features/naming/name-letters';
import type { KeptName } from '@/features/naming/name-shortlist';
import { nameReportOf, namingReferenceOf } from '@/features/naming/name-report';
import { suggestionOf } from '@/features/naming/naming-view';
import { NO_PARENT_NAMES, orderTextOf } from '@/features/naming/people';
import { peopleReportOf, type PeopleReport } from '@/features/naming/people-report';
import type { NameInput } from '@/features/naming/schema';
import { useViewModeStore } from '@/stores/view-mode-store';

import { HanjaPicker } from './hanja-picker';
import { KeepButton } from './keep-button';
import { CANDIDATES_TITLE_ID, NameCandidates, type CandidateFilter } from './name-candidates';
import { NamePlate } from './name-plate';
import { NameReportView } from './name-reading';
import { NameShortlist } from './name-shortlist';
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
  /** 이름 주인의 성별. 사주를 넣지 않았으면 null */
  readonly ownerSex: Sex | null;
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

/** 담아 둔 이름을 연 상태: 부모님은 그대로 둔다. 아직 읽은 이름이 없으면 부모님의 이름을 비운다 */
export function openedState(state: NamingState | null, { entry, choice }: KeptName): NamingState {
  const parents = state?.entry ?? NO_PARENT_NAMES;
  return { entry: { ...parents, ...entry }, choice, turn: (state?.turn ?? 0) + 1 };
}

/** 이름 후보 칸: 성만 있어도 나온다. 누구의 이름인지는 고르기 전까지 이름 주인의 성별을 따른다 */
function CandidateArea({ state, people, ownerSex, method, onChange }: NameResultProps) {
  const [picked, setPicked] = useState<CandidateFilter | null>(null);
  const filter = picked ?? { trait: 'all', who: whoOf(ownerSex) };
  const { surname } = state.entry;
  const surnameHanja = state.choice.slice(0, surname.length);
  const candidates = candidatesOf({ surname, surnameHanja, ...filter }, people, method);
  const hasCarrier = candidates.some((candidate) => candidate.carries !== null);
  return (
    <NameCandidates
      surname={surname}
      surnameHanja={surnameHanja}
      filter={filter}
      orderText={orderTextOf(people, hasCarrier)}
      candidates={candidates}
      onFilter={setPicked}
      onPick={(candidate) => {
        onChange(pickedState(state, candidate));
      }}
    />
  );
}

/** 이름이 아직 없을 때: 함께 볼 사람만의 풀이 */
function PeopleOnly({ report }: { report: PeopleReport }) {
  return (
    <div className="space-y-9 leading-relaxed md:space-y-14" data-name-people-only>
      <PeopleReading report={report} hasName={false} />
    </div>
  );
}

/** 이름을 읽을 때마다 결과의 맨 위로 초점을 옮긴다 */
function useFocusOnTurn(turn: number) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, [turn]);
  return ref;
}

/** 이름 판 아래: 이 이름을 담아 두거나 추천으로 간다 (T18.8) */
function NameActions({ entry, choice }: Pick<NamingState, 'entry' | 'choice'>) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2" data-name-actions>
      <KeepButton kept={{ entry, choice }} />
      <a
        href={`#${CANDIDATES_TITLE_ID}`}
        className="py-2 text-primary underline underline-offset-4"
      >
        이름 추천으로
      </a>
    </div>
  );
}

/** 이름 판, 한자, 종합 풀이. 이름을 읽거나 후보를 고르면 여기로 초점을 옮긴다 */
function NameTop({ state, people, method, onChange }: NameResultProps) {
  const { entry, choice, turn } = state;
  const topRef = useFocusOnTurn(turn);
  const onChoice = (next: HanjaChoice) => {
    onChange({ ...state, choice: next });
  };
  const report = nameReportOf(entry, choice, people, method);
  const peopleReport = peopleReportOf(people, report?.evaluation ?? null, entry.givenName);
  return (
    <div
      ref={topRef}
      tabIndex={-1}
      className="scroll-mt-20 space-y-8 outline-none md:space-y-12"
      data-name-top
    >
      {report !== null && <NamePlate comparison={report.evaluation.comparison} choice={choice} />}
      <HanjaPicker
        name={`${entry.surname}${entry.givenName}`}
        choice={choice}
        onChange={onChoice}
      />
      {report !== null && <NameActions entry={entry} choice={choice} />}
      {report === null ? (
        <PeopleOnly report={peopleReport} />
      ) : (
        <NameReportView report={report} people={peopleReport} />
      )}
    </div>
  );
}

/** 읽은 이름의 결과: 한자, 종합 풀이, 이름 후보, 담아 둔 이름, 어울리는 첫소리, 참고 */
export function NameResult(props: NameResultProps) {
  const { state, people, method, onChange } = props;
  const mode = useViewModeStore((store) => store.mode);
  const report = nameReportOf(state.entry, state.choice, people, method);
  const suggestion = suggestionOf(state.entry, people.owner, { method, mode });
  return (
    <div className="space-y-9 md:space-y-14" data-name-result>
      <NameTop {...props} />
      <CandidateArea {...props} />
      <NameShortlist
        people={people}
        method={method}
        onOpen={(kept) => {
          onChange(openedState(state, kept));
        }}
      />
      {suggestion !== null && <SoundSuggestions suggestion={suggestion} />}
      <ReferenceSection content={namingReferenceOf(report, people)} showIds={mode === 'expert'} />
    </div>
  );
}
