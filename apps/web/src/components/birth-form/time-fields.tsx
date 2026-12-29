import { useFormContext } from 'react-hook-form';

import { DAY_PERIOD_CHOICES, dayPeriodNote } from '@/features/birth-form/day-periods';
import type { BirthFormValues } from '@/features/birth-form/form-values';
import { timeEchoOf } from '@/features/birth-form/time-echo';

import { ChoiceGroup } from './choice-group';
import { FIELD_IDS } from './field-ids';
import { FieldError } from './field-error';
import { NumberField } from './number-field';

const SHORT_DIGITS = 2;

/** 오전·오후를 바꾸는 단추. 글줄 안에 있어 누르는 넓이를 위아래로 넓힌다 */
const SWAP_CLASS =
  'tap-area shrink-0 rounded-sm font-medium text-primary underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring';

/** 시·분 두 칸 (24시간제) */
function TimeInputs({ describedBy }: { describedBy: string }) {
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
        <label className="flex tap-area items-center gap-1.5 text-sm">
          <input
            type="checkbox"
            className="size-4 accent-primary"
            {...register('timeApproximate')}
          />
          대략(±10분)
        </label>
      )}
      <label className="flex tap-area items-center gap-1.5 text-sm">
        <input type="checkbox" className="size-4 accent-primary" {...register('timeUnknown')} />
        모름
      </label>
    </span>
  );
}

/** 넣은 시각을 되짚는 말과, 오전·오후를 바꾸는 단추 (FR-IN-10). 읽을 수 없는 값이면 없다 */
function TimeEchoLine() {
  const { watch, setValue, formState } = useFormContext<BirthFormValues>();
  const echo = timeEchoOf(watch('hour'), watch('minute'));
  if (echo === null) return null;
  const swap = () => {
    setValue('hour', echo.swapHour, { shouldDirty: true, shouldValidate: formState.isSubmitted });
  };
  return (
    <p className="flex items-center justify-between gap-2 text-sm">
      <span id={FIELD_IDS.timeEcho}>{echo.text}</span>
      <button type="button" className={SWAP_CLASS} onClick={swap}>
        {echo.swapLabel}
      </button>
    </p>
  );
}

/** '모름'일 때: 새벽·아침 같은 때라도 고르게 한다 (FR-IN-09) */
function PeriodField() {
  const { register, watch } = useFormContext<BirthFormValues>();
  return (
    <>
      <ChoiceGroup
        label="태어난 때"
        choices={DAY_PERIOD_CHOICES}
        registration={register('timePeriod')}
        describedBy={FIELD_IDS.periodNote}
      />
      <p id={FIELD_IDS.periodNote} className="text-sm text-muted-foreground">
        {dayPeriodNote(watch('timePeriod'))}
      </p>
    </>
  );
}

/** 태어난 시각, 또는 '모름' (FR-IN-02). 시각이 대략이면 '대략'을 고른다 (T2.5) */
export function TimeFields() {
  const { watch, formState } = useFormContext<BirthFormValues>();
  const { errors } = formState;
  const unknown = watch('timeUnknown');
  const message = unknown ? undefined : (errors.hour ?? errors.minute)?.message;
  const describedBy = message === undefined ? FIELD_IDS.timeEcho : FIELD_IDS.timeError;
  return (
    <div role="group" aria-labelledby={FIELD_IDS.timeLabel} className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span id={FIELD_IDS.timeLabel} className="text-sm font-medium">
          태어난 시각
        </span>
        <TimeChecks unknown={unknown} />
      </div>
      {unknown ? <PeriodField /> : <TimeInputs describedBy={describedBy} />}
      {!unknown && message === undefined && <TimeEchoLine />}
      <FieldError id={FIELD_IDS.timeError} message={message} />
    </div>
  );
}
