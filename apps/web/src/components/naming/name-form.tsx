import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import type { PersonRole } from '@/features/naming/people';
import { nameFormSchema, type NameFormValues, type NameInput } from '@/features/naming/schema';

import { PeopleFields } from './people-fields';
import { TextField } from './text-field';

/** 빈 입력 */
const EMPTY_VALUES: NameFormValues = {
  surname: '',
  givenName: '',
  fatherName: '',
  motherName: '',
};
const PARENT_PLACEHOLDER = '성을 빼고 넣어 주세요';

/** 이름 입력 폼 상태. 이름 후보를 고르면 그 이름으로 바뀐다 */
function useNameForm(entry: NameInput | null) {
  return useForm<NameFormValues, unknown, NameInput>({
    resolver: zodResolver(nameFormSchema),
    defaultValues: EMPTY_VALUES,
    ...(entry === null ? {} : { values: entry }),
  });
}

type NameFormState = ReturnType<typeof useNameForm>;

/** 성과 이름 칸 */
function NameFields({ form }: { form: NameFormState }) {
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

/** 부모의 이름 칸 */
function ParentNameField(props: {
  form: NameFormState;
  path: 'fatherName' | 'motherName';
  label: string;
}) {
  const { form, path, label } = props;
  return (
    <TextField
      id={`naming-${path}`}
      label={label}
      placeholder={PARENT_PLACEHOLDER}
      message={form.formState.errors[path]?.message}
      field={form.register(path)}
    />
  );
}

/** 성과 이름, 함께 볼 사람 입력 (FR-NM-01·13·14). 누를 때만 읽는다: 한글은 조합하는 중에 글자가 바뀐다 */
export function NameForm(props: {
  entry: NameInput | null;
  onSubmit: (entry: NameInput) => void;
  onEditPerson: (role: PersonRole) => void;
}) {
  const { entry, onSubmit, onEditPerson } = props;
  const form = useNameForm(entry);
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={(event) => {
        void form.handleSubmit(onSubmit)(event);
      }}
    >
      <NameFields form={form} />
      <PeopleFields
        onEdit={onEditPerson}
        names={{
          father: <ParentNameField form={form} path="fatherName" label="아버지 이름" />,
          mother: <ParentNameField form={form} path="motherName" label="어머니 이름" />,
        }}
      />
      <Button type="submit" size="lg" className="w-full">
        이름 보기
      </Button>
    </form>
  );
}
