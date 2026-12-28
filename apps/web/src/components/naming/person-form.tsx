import { OtherBirthForm, type SexRule } from '@/components/birth-form/other-birth-form';
import { ScreenBand } from '@/components/layout/screen-band';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { PARENT_SEX, PERSON_LABELS, type PersonRole } from '@/features/naming/people';
import { useNamingPeople, useNamingPeopleStore } from '@/stores/naming-people-store';

/** 이름 주인의 성별을 고르지 않았을 때 */
const SEX_REQUIRED = '이름 주인의 성별을 고르세요. 아직 모르면 아무 쪽이나 골라도 풀이는 같아요.';

/** 사람마다의 안내 */
const PERSON_GUIDES: Readonly<Record<PersonRole, string>> = {
  owner:
    '태어난 시각을 몰라도 돼요. 아기가 아직 태어나지 않았다면 비워 두거나, 정해 둔 예정일을 넣어 미리 볼 수 있어요.',
  father: '태어난 시각을 몰라도 돼요. 아버지의 기운이 아이와 이름을 어떻게 돕는지 봐요.',
  mother: '태어난 시각을 몰라도 돼요. 어머니의 기운이 아이와 이름을 어떻게 돕는지 봐요.',
};

/** 성별: 부모는 정해져 있어 묻지 않는다 */
function sexRuleOf(role: PersonRole): SexRule {
  return role === 'owner' ? { requiredMessage: SEX_REQUIRED } : { fixed: PARENT_SEX[role] };
}

/** 화면 머리 */
function PersonBand({ role }: { role: PersonRole }) {
  return (
    <ScreenBand title={<ScreenHeading>{PERSON_LABELS[role]}의 사주 넣기</ScreenHeading>}>
      <p>{PERSON_GUIDES[role]}</p>
    </ScreenBand>
  );
}

/** 개인정보 안내 */
function PrivacyNote() {
  return (
    <p className="rounded-lg border border-notice-border bg-notice p-3 text-sm leading-relaxed">
      넣은 값은 이 기기에서만 계산하고, 서버로 보내거나 저장하지 않아요. 새로 고치면 지워져요.
    </p>
  );
}

/** 이름 주인이나 부모의 사주 입력 (T11.9·T11.10, FR-NM-13·14) */
export function PersonForm({ role, onDone }: { role: PersonRole; onDone: () => void }) {
  const { record } = useNamingPeople()[role];
  const setPerson = useNamingPeopleStore((state) => state.setPerson);
  const cancelLabel = record === null ? '넣지 않고 돌아가기' : '고치지 않고 돌아가기';
  return (
    <OtherBirthForm
      label={`${PERSON_LABELS[role]}의 사주 입력`}
      submitLabel="이 사주로 함께 보기"
      sexRule={sexRuleOf(role)}
      entry={record?.entry ?? null}
      band={<PersonBand role={role} />}
      cancel={{ label: cancelLabel, onCancel: onDone }}
      onSubmit={(entry) => {
        setPerson(role, entry);
        onDone();
      }}
    >
      <PrivacyNote />
    </OtherBirthForm>
  );
}
