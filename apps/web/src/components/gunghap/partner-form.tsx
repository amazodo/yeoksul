import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';

import { ScreenHeading } from '@/components/layout/screen-heading';
import { DateFields } from '@/components/birth-form/date-fields';
import { PlaceField } from '@/components/birth-form/place-field';
import { SexField } from '@/components/birth-form/sex-field';
import { TimeFields } from '@/components/birth-form/time-fields';
import { Button } from '@/components/ui/button';
import {
  EMPTY_BIRTH_FORM_VALUES,
  formValuesOf,
  type BirthFormValues,
} from '@/features/birth-form/form-values';
import { birthFormSchema, type BirthFormResult } from '@/features/birth-form/schema';
import { usePartnerStore } from '@/stores/partner-store';

/** 상대의 성별을 고르지 않았을 때 (궁합은 대운을 보지 않는다) */
const SEX_REQUIRED = '상대의 성별을 고르세요. 배우자를 나타내는 기운을 읽을 때 씁니다.';

/** 머리말과 상대의 개인정보 안내 (FR-GH-09) */
function FormHeader() {
  return (
    <header className="space-y-3">
      <div className="space-y-1">
        <ScreenHeading>궁합 — 상대의 사주 입력</ScreenHeading>
        <p className="text-sm leading-relaxed text-muted-foreground">
          부부나 연인의 두 사주를 나란히 놓고 잘 맞는 점과 맞춰 갈 점을 봐요.
        </p>
      </div>
      <p className="rounded-lg border border-notice-border bg-notice p-3 text-sm leading-relaxed">
        <strong>상대에게 알리고 넣어 주세요.</strong> 넣은 값은 이 기기에서만 계산하고, 서버로
        보내거나 저장하지 않아요. 새로 고치면 지워져요.
      </p>
    </header>
  );
}

/** 폼 상태: 고치러 돌아오면 앞서 넣은 값으로 채운다 */
function usePartnerForm(onDone: () => void) {
  const entry = usePartnerStore((state) => state.entry);
  const setEntry = usePartnerStore((state) => state.setEntry);
  const form = useForm<BirthFormValues, unknown, BirthFormResult>({
    resolver: zodResolver(birthFormSchema),
    defaultValues:
      entry === null ? EMPTY_BIRTH_FORM_VALUES : formValuesOf(entry.input, entry.placeCode),
  });
  const onSubmit = form.handleSubmit((result) => {
    setEntry(result);
    onDone();
  });
  return { form, onSubmit };
}

/** 단추 옆의 알림: 고칠 칸이 화면 밖에 있어도 눌린 것을 알 수 있게 (T9.2와 같은 까닭) */
function InvalidNote() {
  return (
    <p role="alert" className="text-sm text-destructive">
      아직 넣지 않았거나 고칠 칸이 있어요. 빨간 글이 있는 칸을 확인해 주세요.
    </p>
  );
}

/** 입력 칸. 첫 화면의 칸을 그대로 쓴다 */
function PartnerFields() {
  return (
    <>
      <DateFields ownBirth={false} />
      <TimeFields />
      <SexField requiredMessage={SEX_REQUIRED} />
      <PlaceField />
    </>
  );
}

/** 고치기를 그만두는 단추 (처음 넣을 때는 없다) */
function CancelButton({ onCancel }: { onCancel: () => void }) {
  return (
    <Button type="button" variant="outline" className="w-full" onClick={onCancel}>
      고치지 않고 돌아가기
    </Button>
  );
}

/**
 * 상대의 사주 입력 (FR-GH-01). 시각을 몰라도 된다.
 * 칸의 id가 정해져 있어 한 화면에 폼은 하나만 둔다.
 */
export function PartnerForm({ onDone, onCancel }: { onDone: () => void; onCancel?: () => void }) {
  const { form, onSubmit } = usePartnerForm(onDone);
  const { isSubmitted, errors } = form.formState;
  return (
    <div className="space-y-4">
      <FormHeader />
      <FormProvider {...form}>
        <form
          noValidate
          aria-label="상대의 사주 입력"
          className="space-y-4"
          onSubmit={(event) => {
            void onSubmit(event);
          }}
        >
          <PartnerFields />
          <Button type="submit" size="lg" className="w-full">
            두 사주 견주기
          </Button>
          {isSubmitted && Object.keys(errors).length > 0 && <InvalidNote />}
        </form>
      </FormProvider>
      {onCancel !== undefined && <CancelButton onCancel={onCancel} />}
    </div>
  );
}
