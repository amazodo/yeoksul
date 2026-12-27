import { useFormContext } from 'react-hook-form';

import type { BirthFormValues } from '@/features/birth-form/form-values';

import { ChoiceGroup } from './choice-group';
import { FIELD_IDS } from './field-ids';
import { FieldError } from './field-error';

const SEX_CHOICES = [
  { value: 'male', label: '남' },
  { value: 'female', label: '여' },
] as const;

/**
 * 성별: 대운 순행·역행에 쓴다 (FR-IN-03). 궁합의 상대는 쓰는 곳이 달라 안내를 바꿔 넣는다 (T10.5).
 * 이 칸의 오류는 고르지 않은 것 하나뿐이다
 */
export function SexField({ requiredMessage }: { requiredMessage?: string }) {
  const { register, formState } = useFormContext<BirthFormValues>();
  const error = formState.errors.sex;
  const message = error === undefined ? undefined : (requiredMessage ?? error.message);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span id={FIELD_IDS.sexLabel} className="text-sm font-medium">
          성별
        </span>
        <ChoiceGroup
          label="성별"
          choices={SEX_CHOICES}
          registration={register('sex')}
          invalid={message !== undefined}
          describedBy={message === undefined ? undefined : FIELD_IDS.sexError}
        />
      </div>
      <FieldError id={FIELD_IDS.sexError} message={message} />
    </div>
  );
}
