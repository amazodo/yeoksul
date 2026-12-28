import type { UseFormRegisterReturn } from 'react-hook-form';

import { FieldError } from '@/components/birth-form/field-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

/** 글자 칸 하나. 이름이 브라우저 자동 완성에 남지 않게 끈다 (FR-NM-07) */
export function TextField(props: {
  id: string;
  label: string;
  placeholder: string;
  message: string | undefined;
  field: UseFormRegisterReturn;
}) {
  const { id, label, placeholder, message, field } = props;
  const errorId = `${id}-error`;
  return (
    <div className="min-w-0 flex-1 space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        placeholder={placeholder}
        autoComplete="off"
        aria-invalid={message !== undefined}
        aria-describedby={message === undefined ? undefined : errorId}
        {...field}
      />
      <FieldError id={errorId} message={message} />
    </div>
  );
}
