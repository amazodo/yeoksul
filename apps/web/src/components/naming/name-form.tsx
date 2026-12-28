import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type UseFormRegisterReturn } from 'react-hook-form';

import { FieldError } from '@/components/birth-form/field-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { nameFormSchema, type NameEntry, type NameFormValues } from '@/features/naming/schema';

/** 글자 칸 하나. 이름이 브라우저 자동 완성에 남지 않게 끈다 (FR-NM-07) */
function TextField(props: {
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

/** 빈 입력 */
const EMPTY_VALUES: NameFormValues = { surname: '', givenName: '' };

/** 이름 입력 폼 상태. 이름 후보를 고르면 그 이름으로 바뀐다 */
function useNameForm(entry: NameEntry | null) {
  return useForm<NameFormValues, unknown, NameEntry>({
    resolver: zodResolver(nameFormSchema),
    defaultValues: EMPTY_VALUES,
    ...(entry === null ? {} : { values: entry }),
  });
}

/** 성과 이름 칸 */
function NameFields({ form }: { form: ReturnType<typeof useNameForm> }) {
  const { errors } = form.formState;
  return (
    <div className="flex gap-3">
      <TextField
        id="naming-surname"
        label="성"
        placeholder="예: 김"
        message={errors.surname?.message}
        field={form.register('surname')}
      />
      <TextField
        id="naming-given-name"
        label="이름"
        placeholder="없으면 비워 두세요"
        message={errors.givenName?.message}
        field={form.register('givenName')}
      />
    </div>
  );
}

/** 성과 이름 입력 (FR-NM-01). 누를 때만 읽는다: 한글은 조합하는 중에 글자가 바뀐다 */
export function NameForm(props: { entry: NameEntry | null; onSubmit: (entry: NameEntry) => void }) {
  const { entry, onSubmit } = props;
  const form = useNameForm(entry);
  return (
    <form
      noValidate
      className="space-y-3"
      onSubmit={(event) => {
        void form.handleSubmit(onSubmit)(event);
      }}
    >
      <NameFields form={form} />
      <Button type="submit" className="w-full sm:w-auto">
        이름 보기
      </Button>
    </form>
  );
}
