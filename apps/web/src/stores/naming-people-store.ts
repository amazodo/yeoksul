/**
 * 이름과 함께 볼 사람들의 사주 (T11.9·T11.10, FR-NM-13·14). 이름 주인은 따로 넣지 않으면 앞에서 본 사주를 쓴다.
 * 개인정보라 메모리에만 두고 persist하지 않는다. 새로 고치면 사라진다.
 * 결과 화면의 시계(viewed-place)는 앞에서 본 사주를 따르므로 여기서 넣어도 바꾸지 않는다.
 */
import { create } from 'zustand';

import type { BirthFormResult } from '@/features/birth-form/schema';
import { PARENT_SEX, PERSON_ROLES, type PersonRole } from '@/features/naming/people';
import type { TimedCalculation } from '@/features/saju/calculation';

import { calculateEntry, useBirthInputStore } from './birth-input-store';
import { onCalculationOptionsChange } from './calc-settings-store';

/** 한 사람의 입력과 계산 결과 */
export interface PersonRecord {
  readonly entry: BirthFormResult;
  readonly calculation: TimedCalculation;
}

type PersonRecords = Readonly<Record<PersonRole, PersonRecord | null>>;

/** 함께 볼 사람들 */
interface NamingPeopleState {
  /** 이 화면에서 따로 넣은 사주 */
  readonly records: PersonRecords;
  /** 이름 주인으로 쓰지 않기로 한 '앞에서 본 사주'. 다른 사주를 새로 보면 다시 이름 주인이 된다 */
  readonly releasedEntry: BirthFormResult | null;
  readonly setPerson: (role: PersonRole, entry: BirthFormResult) => void;
  readonly clearPerson: (role: PersonRole) => void;
  /** 앞에서 본 사주를 이 사람의 것으로 쓴다. 부모로 쓰면 이름 주인에서는 뺀다 */
  readonly assignViewed: (role: PersonRole) => void;
  readonly recalculate: () => void;
}

const NO_RECORDS: PersonRecords = { owner: null, father: null, mother: null };

/** 입력을 지금 계산 설정으로 계산한 기록 */
function recordOf(entry: BirthFormResult): PersonRecord {
  return { entry, calculation: calculateEntry(entry) };
}

/** 앞에서 본 사주 */
function viewedRecordOf({
  entry,
  calculation,
}: {
  entry: BirthFormResult | null;
  calculation: TimedCalculation | null;
}): PersonRecord | null {
  return entry === null || calculation === null ? null : { entry, calculation };
}

/** 이름과 함께 볼 사람들의 상태 */
export const useNamingPeopleStore = create<NamingPeopleState>()((set, get) => ({
  records: NO_RECORDS,
  releasedEntry: null,
  setPerson: (role, entry) => {
    set({ records: { ...get().records, [role]: recordOf(entry) } });
  },
  clearPerson: (role) => {
    const releasedEntry =
      role === 'owner' ? useBirthInputStore.getState().entry : get().releasedEntry;
    set({ records: { ...get().records, [role]: null }, releasedEntry });
  },
  assignViewed: (role) => {
    const { entry } = useBirthInputStore.getState();
    if (entry === null) return;
    const record = role === 'owner' ? null : recordOf(entry);
    set({
      records: { ...get().records, [role]: record },
      releasedEntry: role === 'owner' ? null : entry,
    });
  },
  recalculate: () => {
    const { records } = get();
    const next = PERSON_ROLES.map((role) => {
      const record = records[role];
      return [role, record === null ? null : recordOf(record.entry)] as const;
    });
    set({ records: Object.fromEntries(next) as PersonRecords });
  },
}));

/** 화면에 보일 한 사람 */
export interface NamingPerson {
  readonly record: PersonRecord | null;
  /** 앞에서 본 사주를 그대로 쓰는 중인지 */
  readonly isViewed: boolean;
  /** 비어 있고, 앞에서 본 사주로 채울 수 있는지 (부모는 성별이 맞을 때만) */
  readonly canAssignViewed: boolean;
}

/** 이름과 함께 볼 사람들. 이름 주인은 따로 넣은 것이 먼저다 */
export function useNamingPeople(): Readonly<Record<PersonRole, NamingPerson>> {
  const viewed = viewedRecordOf(useBirthInputStore());
  const { records, releasedEntry } = useNamingPeopleStore();
  const usable = viewed !== null && viewed.entry !== releasedEntry ? viewed : null;
  const parentOf = (role: 'father' | 'mother'): NamingPerson => ({
    record: records[role],
    isViewed: false,
    canAssignViewed: records[role] === null && viewed?.entry.input.sex === PARENT_SEX[role],
  });
  return {
    owner: {
      record: records.owner ?? usable,
      isViewed: records.owner === null && usable !== null,
      canAssignViewed: records.owner === null && usable === null && viewed !== null,
    },
    father: parentOf('father'),
    mother: parentOf('mother'),
  };
}

// 이름 주인과 부모를 같은 설정으로 견주게, 설정이 바뀌면 다시 계산한다
onCalculationOptionsChange(() => {
  useNamingPeopleStore.getState().recalculate();
});
