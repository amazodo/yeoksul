import type { ComponentProps } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';

import { Input } from '@/components/ui/input';

/** 숫자 칸 속성: id·placeholder·maxLength·autoComplete는 입력 칸에 그대로 넘긴다 */
interface NumberFieldProps extends Pick<
  ComponentProps<'input'>,
  'id' | 'placeholder' | 'maxLength' | 'autoComplete'
> {
  /** 화면 읽기 프로그램이 읽을 이름 (예: 태어난 해) */
  readonly name: string;
  readonly unit: string;
  readonly registration: UseFormRegisterReturn;
  readonly invalid: boolean;
  readonly describedBy: string | undefined;
}

/**
 * 단위가 붙은 숫자 칸 (예: 1990 년). 휴대폰에서 숫자 자판이 뜬다.
 * 위아래 단추의 넓힌 누르는 자리가 칸을 덮지 않게 칸을 위에 둔다 (T18.9)
 */
export function NumberField({
  name,
  unit,
  registration,
  invalid,
  describedBy,
  ...inputProps
}: NumberFieldProps) {
  return (
    <div className="relative z-1">
      <Input
        autoComplete="off"
        {...inputProps}
        inputMode="numeric"
        aria-label={name}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className="pr-8"
        {...registration}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground"
      >
        {unit}
      </span>
    </div>
  );
}
