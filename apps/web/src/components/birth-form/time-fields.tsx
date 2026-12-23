import { useFormContext } from 'react-hook-form';

import type { BirthFormValues } from '@/features/birth-form/form-values';

import { FIELD_IDS } from './field-ids';
import { FieldError } from './field-error';
import { NumberField } from './number-field';

const SHORT_DIGITS = 2;

/** 시·분 두 칸 (24시간제) */
function TimeInputs({ describedBy }: { describedBy: string | undefined }) {
  const { register, formState } = useFormContext<BirthFormValues>();
  const { errors } = formState;
  return (
    <div className="grid grid-cols-2 gap-2">
      <NumberField
        id={FIELD_IDS.hour}
        name="태어난 시 (0~23시)"
        unit="시"
        placeholder="0~23"
        maxLength={SHORT_DIGITS}
        registration={register('hour')}
        invalid={errors.hour !== undefined}
        describedBy={describedBy}
      />
      <NumberField
        id={FIELD_IDS.minute}
        name="태어난 분"
        unit="분"
        placeholder="00"
        maxLength={SHORT_DIGITS}
        registration={register('minute')}
        invalid={errors.minute !== undefined}
        describedBy={describedBy}
      />
    </div>
  );
}

/** '대략(±10분)'(T2.5)과 '모름' 체크. 모름이면 대략은 숨긴다 */
function TimeChecks({ unknown }: { unknown: boolean }) {
  const { register } = useFormContext<BirthFormValues>();
  return (
    <span className="flex items-center gap-3">
      {!unknown && (
        <label className="flex items-center gap-1.5 text-sm">
          <input
            type="checkbox"
            className="size-4 accent-primary"
            {...register('timeApproximate')}
          />
          대략(±10분)
        </label>
      )}
      <label className="flex items-center gap-1.5 text-sm">
        <input type="checkbox" className="size-4 accent-primary" {...register('timeUnknown')} />
        모름
      </label>
    </span>
  );
}

/** 태어난 시각, 또는 '모름' (FR-IN-02). 시각이 대략이면 '대략'을 고른다 (T2.5) */
export function TimeFields() {
  const { watch, formState } = useFormContext<BirthFormValues>();
  const { errors } = formState;
  const unknown = watch('timeUnknown');
  const message = unknown ? undefined : (errors.hour ?? errors.minute)?.message;
  const describedBy = message === undefined ? undefined : FIELD_IDS.timeError;
  return (
    <div role="group" aria-labelledby={FIELD_IDS.timeLabel} className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span id={FIELD_IDS.timeLabel} className="text-sm font-medium">
          태어난 시각
        </span>
        <TimeChecks unknown={unknown} />
      </div>
      {unknown ? (
        <p className="flex h-10 items-center text-sm text-muted-foreground">
          시주 없이 연·월·일 세 기둥으로 봅니다.
        </p>
      ) : (
        <TimeInputs describedBy={describedBy} />
      )}
      <FieldError id={FIELD_IDS.timeError} message={message} />
    </div>
  );
}
