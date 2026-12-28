import type { ReactNode } from 'react';

import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import { Button } from '@/components/ui/button';
import { PERSON_LABELS, PERSON_ROLES, type PersonRole } from '@/features/naming/people';
import { describeInput } from '@/features/saju/input-summary';
import {
  useNamingPeople,
  useNamingPeopleStore,
  type NamingPerson,
} from '@/stores/naming-people-store';

/** 사주를 넣는 단추의 id. 입력을 마치면 초점이 이 단추로 돌아온다 */
export function personButtonId(role: PersonRole): string {
  return `naming-${role}-saju`;
}

interface PersonProps {
  readonly role: PersonRole;
  readonly person: NamingPerson;
}

/** 넣은 사주 한 줄 */
function PersonSummary({ person }: { person: NamingPerson }) {
  const { record, isViewed } = person;
  if (record === null) return null;
  return (
    <p className="text-xs leading-relaxed text-muted-foreground" data-person-summary>
      {describeInput(record.entry.input)}
      {isViewed && ' (앞에서 본 사주)'}
      {!record.calculation.outcome.ok && (
        <span className="block text-destructive">
          이 사주는 계산하지 못했어요. 날짜를 다시 확인해 주세요.
        </span>
      )}
    </p>
  );
}

/** 이 사람의 작은 단추 하나 */
function PersonButton(props: { role: PersonRole; text: string; onClick: () => void; id?: string }) {
  const { role, text, onClick, id } = props;
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      id={id}
      aria-label={`${PERSON_LABELS[role]}: ${text}`}
      onClick={onClick}
    >
      {text}
    </Button>
  );
}

/** 사주 넣기·바꾸기·빼기, 앞에서 본 사주 쓰기 */
function PersonButtons({ role, person, onEdit }: PersonProps & { onEdit: () => void }) {
  const { clearPerson, assignViewed } = useNamingPeopleStore();
  const hasSaju = person.record !== null;
  const clear = () => {
    clearPerson(role);
  };
  const assign = () => {
    assignViewed(role);
  };
  return (
    <div className="flex flex-wrap gap-2">
      <PersonButton
        role={role}
        text={hasSaju ? '사주 바꾸기' : '사주 넣기'}
        onClick={onEdit}
        id={personButtonId(role)}
      />
      {hasSaju && <PersonButton role={role} text="사주 빼기" onClick={clear} />}
      {person.canAssignViewed && (
        <PersonButton role={role} text="앞에서 본 사주 쓰기" onClick={assign} />
      )}
    </div>
  );
}

/** 한 사람의 줄 */
function PersonRow(props: PersonProps & { onEdit: () => void; children?: ReactNode }) {
  const { role, person, onEdit, children } = props;
  return (
    <li className="space-y-2 py-3 first:pt-0 last:pb-0" data-name-person={role}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold">{PERSON_LABELS[role]}</p>
        <PersonButtons role={role} person={person} onEdit={onEdit} />
      </div>
      <PersonSummary person={person} />
      {children}
    </li>
  );
}

/** 이름 주인, 아버지, 어머니의 줄 */
function PeopleRows({ onEdit, names }: PeopleFieldsProps) {
  const people = useNamingPeople();
  return (
    <ul className="divide-y">
      {PERSON_ROLES.map((role) => (
        <PersonRow
          key={role}
          role={role}
          person={people[role]}
          onEdit={() => {
            onEdit(role);
          }}
        >
          {role === 'owner' ? null : names[role]}
        </PersonRow>
      ))}
    </ul>
  );
}

interface PeopleFieldsProps {
  readonly onEdit: (role: PersonRole) => void;
  /** 부모의 이름 칸 */
  readonly names: Readonly<Record<'father' | 'mother', ReactNode>>;
}

/** 사주와 부모님도 함께 보기: 이름 주인·아버지·어머니의 사주와 부모의 이름. 모두 넣지 않아도 된다 */
export function PeopleFields(props: PeopleFieldsProps) {
  return (
    <fieldset className="min-w-0 space-y-3" data-name-people>
      <legend className={PAGE_TITLE_CLASS}>사주와 부모님도 함께 보기 (선택)</legend>
      <p className="text-xs leading-relaxed text-muted-foreground">
        아는 것만 넣으세요. 아기가 아직 태어나지 않았다면 이름 주인은 비워 두고 부모님만 넣어도
        돼요.
      </p>
      <PeopleRows {...props} />
    </fieldset>
  );
}
