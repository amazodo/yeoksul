import type { UseFormRegisterReturn } from 'react-hook-form';

import { cn } from '@/lib/utils';

/** 고를 수 있는 값 하나 */
export interface Choice {
  readonly value: string;
  readonly label: string;
}

/** 라디오 묶음 속성 */
interface ChoiceGroupProps {
  /** 묶음 이름 (화면 읽기용) */
  readonly label: string;
  readonly choices: readonly Choice[];
  readonly registration: UseFormRegisterReturn;
  readonly invalid?: boolean;
  readonly describedBy?: string | undefined;
}

/** 단추 하나: 숨긴 라디오를 감싼 이름표. 고르면 색이 채워진다 */
const CHOICE_CLASS =
  'tap-area cursor-pointer rounded-[5px] px-3 py-1 text-sm text-secondary-foreground has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring';

/** 나란히 놓인 단추 모양의 라디오 묶음 (양력/음력, 남/여) */
export function ChoiceGroup({
  label,
  choices,
  registration,
  invalid = false,
  describedBy,
}: ChoiceGroupProps) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-invalid={invalid}
      aria-describedby={describedBy}
      className={cn(
        'inline-flex rounded-md border bg-secondary p-0.5',
        invalid && 'border-destructive',
      )}
    >
      {choices.map((choice) => (
        <label key={choice.value} className={CHOICE_CLASS}>
          <input type="radio" value={choice.value} className="sr-only" {...registration} />
          {choice.label}
        </label>
      ))}
    </div>
  );
}
