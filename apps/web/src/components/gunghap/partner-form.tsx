import { OtherBirthForm } from '@/components/birth-form/other-birth-form';
import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenBand } from '@/components/layout/screen-band';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { usePartnerStore } from '@/stores/partner-store';

/** 상대의 성별을 고르지 않았을 때 (궁합은 대운을 보지 않는다) */
const SEX_REQUIRED = '상대의 성별을 고르세요. 배우자를 나타내는 기운을 읽을 때 씁니다.';

/** 화면 머리 */
function FormBand() {
  return (
    <ScreenBand title={<ScreenHeading>궁합 — 상대의 사주 입력</ScreenHeading>}>
      <p>부부나 연인의 두 사주를 나란히 놓고 잘 맞는 점과 맞춰 갈 점을 봐요.</p>
    </ScreenBand>
  );
}

/** 상대의 개인정보 안내 (FR-GH-09) */
function PrivacyNote() {
  return (
    <p className="rounded-lg border border-notice-border bg-notice p-3 text-sm leading-relaxed">
      <strong>상대에게 알리고 넣어 주세요.</strong> 넣은 값은 이 기기에서만 계산하고, 서버로
      보내거나 저장하지 않아요. 새로 고치면 지워져요.
    </p>
  );
}

/** 상대의 사주 입력 (FR-GH-01). 고치러 돌아오면 앞서 넣은 값으로 채운다 */
export function PartnerForm({ onDone, onCancel }: { onDone: () => void; onCancel?: () => void }) {
  const entry = usePartnerStore((state) => state.entry);
  const setEntry = usePartnerStore((state) => state.setEntry);
  return (
    <OtherBirthForm
      label="상대의 사주 입력"
      submitLabel="두 사주 견주기"
      sexRule={{ requiredMessage: SEX_REQUIRED }}
      entry={entry}
      band={<FormBand />}
      footer={onCancel === undefined && <BackToResult />}
      cancel={onCancel && { label: '고치지 않고 돌아가기', onCancel }}
      onSubmit={(result) => {
        setEntry(result);
        onDone();
      }}
    >
      <PrivacyNote />
    </OtherBirthForm>
  );
}
