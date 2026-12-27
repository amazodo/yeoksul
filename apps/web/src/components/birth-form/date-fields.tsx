import { useFormContext, type FieldPath } from 'react-hook-form';

import type { BirthFormValues } from '@/features/birth-form/form-values';

import { ChoiceGroup } from './choice-group';
import { FIELD_IDS } from './field-ids';
import { FieldError } from './field-error';
import { NumberField } from './number-field';

const CALENDAR_CHOICES = [
  { value: 'solar', label: '양력' },
  { value: 'lunar', label: '음력' },
] as const;
const YEAR_DIGITS = 4;
const SHORT_DIGITS = 2;
/** 날짜 칸 하나가 바뀌면 함께 다시 확인할 칸 (없는 날짜·윤달 오류는 여러 칸에 걸친다) */
const DATE_DEPS: FieldPath<BirthFormValues>[] = ['year', 'month', 'day', 'isLeapMonth'];

/** 연·월·일 칸 설정 */
const DATE_INPUTS = [
  {
    path: 'year',
    id: FIELD_IDS.year,
    name: '태어난 해',
    unit: '년',
    placeholder: '1990',
    maxLength: YEAR_DIGITS,
    autoComplete: 'bday-year',
  },
  {
    path: 'month',
    id: FIELD_IDS.month,
    name: '태어난 달',
    unit: '월',
    placeholder: '5',
    maxLength: SHORT_DIGITS,
    autoComplete: 'bday-month',
  },
  {
    path: 'day',
    id: FIELD_IDS.day,
    name: '태어난 날',
    unit: '일',
    placeholder: '15',
    maxLength: SHORT_DIGITS,
    autoComplete: 'bday-day',
  },
] as const;

/** 연·월·일 세 칸. 내 생일이 아니면(궁합의 상대) 브라우저가 내 생일을 채우지 않게 끈다 */
function DateInputs({
  describedBy,
  ownBirth,
}: {
  describedBy: string | undefined;
  ownBirth: boolean;
}) {
  const { register, formState } = useFormContext<BirthFormValues>();
  return (
    <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2">
      {DATE_INPUTS.map(({ path, ...field }) => (
        <NumberField
          key={path}
          {...field}
          autoComplete={ownBirth ? field.autoComplete : 'off'}
          registration={register(path, { deps: DATE_DEPS })}
          invalid={formState.errors[path] !== undefined}
          describedBy={describedBy}
        />
      ))}
    </div>
  );
}

/** 음력일 때만 보이는 윤달 표시 (FR-IN-01) */
function LeapMonthCheckbox({ describedBy }: { describedBy: string | undefined }) {
  const { register, formState } = useFormContext<BirthFormValues>();
  return (
    <label className="flex items-center gap-1.5 text-sm">
      <input
        type="checkbox"
        className="size-4 accent-primary"
        aria-invalid={formState.errors.isLeapMonth !== undefined}
        aria-describedby={describedBy}
        {...register('isLeapMonth', { deps: DATE_DEPS })}
      />
      윤달
    </label>
  );
}

/** 생년월일: 양력/음력, 윤달, 연·월·일 (FR-IN-01·06) */
export function DateFields({ ownBirth = true }: { ownBirth?: boolean }) {
  const { register, watch, formState } = useFormContext<BirthFormValues>();
  const { errors } = formState;
  const isLunar = watch('calendar') === 'lunar';
  const message = (errors.year ?? errors.month ?? errors.day ?? errors.isLeapMonth)?.message;
  const describedBy = message === undefined ? undefined : FIELD_IDS.dateError;
  return (
    <div role="group" aria-labelledby={FIELD_IDS.dateLabel} className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span id={FIELD_IDS.dateLabel} className="text-sm font-medium">
          생년월일
        </span>
        <div className="flex items-center gap-3">
          {isLunar && <LeapMonthCheckbox describedBy={describedBy} />}
          <ChoiceGroup
            label="달력"
            choices={CALENDAR_CHOICES}
            registration={register('calendar', { deps: DATE_DEPS })}
          />
        </div>
      </div>
      <DateInputs describedBy={describedBy} ownBirth={ownBirth} />
      <FieldError id={FIELD_IDS.dateError} message={message} />
    </div>
  );
}
