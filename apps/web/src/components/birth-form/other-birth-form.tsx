import type { Sex } from '@yeoksul/engine';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ReactNode } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { ScreenBody } from '@/components/layout/screen-band';
import { Button } from '@/components/ui/button';
import {
  EMPTY_BIRTH_FORM_VALUES,
  formValuesOf,
  type BirthFormValues,
} from '@/features/birth-form/form-values';
import { birthFormSchema, type BirthFormResult } from '@/features/birth-form/schema';

import { DateFields } from './date-fields';
import { PlaceField } from './place-field';
import { SexField } from './sex-field';
import { TimeFields } from './time-fields';

/** 성별 칸: 고르게 하거나(고르지 않았을 때의 안내), 정해 두고 묻지 않는다 */
export type SexRule = { readonly requiredMessage: string } | { readonly fixed: Sex };

export interface OtherBirthFormProps {
  /** 폼의 이름 (화면 읽기용) */
  readonly label: string;
  readonly submitLabel: string;
  readonly sexRule: SexRule;
  /** 고치러 돌아왔을 때 앞서 넣은 값 */
  readonly entry: BirthFormResult | null;
  readonly onSubmit: (entry: BirthFormResult) => void;
  /** 넣기를 그만두는 단추 (없으면 보이지 않는다) */
  readonly cancel?: { readonly label: string; readonly onCancel: () => void } | undefined;
  /** 화면 머리 */
  readonly band: ReactNode;
  /** 폼 옆의 안내 */
  readonly children: ReactNode;
  /** 폼 아래의 다른 단추 */
  readonly footer?: ReactNode;
}

/** 처음 값: 고치러 왔으면 앞서 넣은 값, 성별을 정해 두었으면 그 성별 */
function defaultValuesOf(entry: BirthFormResult | null, rule: SexRule): BirthFormValues {
  const values =
    entry === null ? EMPTY_BIRTH_FORM_VALUES : formValuesOf(entry.input, entry.placeCode);
  return 'fixed' in rule ? { ...values, sex: rule.fixed } : values;
}

/** 단추 옆의 알림: 고칠 칸이 화면 밖에 있어도 눌린 것을 알 수 있게 (T9.2와 같은 까닭) */
function InvalidNote() {
  return (
    <p role="alert" className="text-sm text-destructive">
      아직 넣지 않았거나 고칠 칸이 있어요. 빨간 글이 있는 칸을 확인해 주세요.
    </p>
  );
}

/** 넣기를 그만두는 단추 */
function CancelButton({ label, onCancel }: { label: string; onCancel: () => void }) {
  return (
    <Button type="button" variant="outline" className="w-full" onClick={onCancel}>
      {label}
    </Button>
  );
}

/** 입력 칸. 첫 화면의 칸을 그대로 쓴다 */
function OtherBirthFields({ sexRule }: { sexRule: SexRule }) {
  return (
    <>
      <DateFields ownBirth={false} />
      <TimeFields />
      {'requiredMessage' in sexRule && <SexField requiredMessage={sexRule.requiredMessage} />}
      <PlaceField />
    </>
  );
}

/** 화면 머리 아래에 안내와 폼을 놓는다. 넓은 화면은 안내를 왼쪽에 둔다 (T16.5) */
function OtherFormFrame(props: { band: ReactNode; note: ReactNode; children: ReactNode }) {
  return (
    <>
      {props.band}
      <ScreenBody className="gap-12 space-y-4 md:grid md:grid-cols-[minmax(0,1fr)_26rem] md:space-y-0">
        <div className="self-start">{props.note}</div>
        <div className="space-y-4">{props.children}</div>
      </ScreenBody>
    </>
  );
}

/**
 * 내가 아닌 사람의 사주 입력 (궁합의 상대 T10.5, 이름 풀이의 사람들 T11.9). 시각을 몰라도 된다.
 * 칸의 id가 정해져 있어 한 화면에 폼은 하나만 둔다.
 */
export function OtherBirthForm(props: OtherBirthFormProps) {
  const { label, submitLabel, sexRule, entry, onSubmit, cancel } = props;
  const form = useForm<BirthFormValues, unknown, BirthFormResult>({
    resolver: zodResolver(birthFormSchema),
    defaultValues: defaultValuesOf(entry, sexRule),
  });
  const { isSubmitted, errors } = form.formState;
  const submit = form.handleSubmit(onSubmit);
  return (
    <OtherFormFrame band={props.band} note={props.children}>
      <FormProvider {...form}>
        <form
          noValidate
          aria-label={label}
          className="space-y-4"
          onSubmit={(event) => void submit(event)}
        >
          <OtherBirthFields sexRule={sexRule} />
          <Button type="submit" size="lg" className="w-full">
            {submitLabel}
          </Button>
          {isSubmitted && Object.keys(errors).length > 0 && <InvalidNote />}
        </form>
      </FormProvider>
      {cancel !== undefined && <CancelButton {...cancel} />}
      {props.footer}
    </OtherFormFrame>
  );
}
