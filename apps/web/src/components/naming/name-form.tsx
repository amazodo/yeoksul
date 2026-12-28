import { zodResolver } from '@hookform/resolvers/zod';
import type { ReactNode } from 'react';
import { useForm } from 'react-hook-form';

import { BookSpread } from '@/components/layout/book-spread';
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

/** 왼쪽 쪽: 성과 이름 칸, 그 아래에 소리의 오행을 보는 방식 */
function NameFields({ form, children }: { form: NameFormState; children: ReactNode }) {
  const { errors } = form.formState;
  return (
    <div className="space-y-6">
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
      {children}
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

/** 두 쪽 아래에 걸치는 단추 */
function SubmitButton() {
  return (
    <Button type="submit" size="lg" className="w-full text-base">
      이름 보기
    </Button>
  );
}

/**
 * 성과 이름, 함께 볼 사람 입력 (FR-NM-01·13·14)을 두 쪽에 놓는다 (T16.3).
 * 누를 때만 읽는다: 한글은 조합하는 중에 글자가 바뀐다
 */
export function NameForm(props: {
  entry: NameInput | null;
  onSubmit: (entry: NameInput) => void;
  onEditPerson: (role: PersonRole) => void;
  /** 이름 칸 아래에 놓는 것 (소리의 오행을 보는 방식) */
  children: ReactNode;
}) {
  const { entry, onSubmit, onEditPerson } = props;
  const form = useNameForm(entry);
  const parentNames = {
    father: <ParentNameField form={form} path="fatherName" label="아버지 이름" />,
    mother: <ParentNameField form={form} path="motherName" label="어머니 이름" />,
  };
  return (
    <form
      noValidate
      onSubmit={(event) => {
        void form.handleSubmit(onSubmit)(event);
      }}
    >
      <BookSpread
        even
        left={<NameFields form={form}>{props.children}</NameFields>}
        right={<PeopleFields onEdit={onEditPerson} names={parentNames} />}
        footer={<SubmitButton />}
      />
    </form>
  );
}
