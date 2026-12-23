'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import {
  EMPTY_BIRTH_FORM_VALUES,
  formValuesOf,
  type BirthFormValues,
} from '@/features/birth-form/form-values';
import { birthFormSchema, type BirthFormResult } from '@/features/birth-form/schema';
import { useBirthInputStore } from '@/stores/birth-input-store';

import { DateFields } from './date-fields';
import { PlaceField } from './place-field';
import { SexField } from './sex-field';
import { TimeFields } from './time-fields';

/** 결과 화면 주소 */
const RESULT_PATH = '/saju';

/** 폼 상태: 결과 화면에서 돌아오면 이전 입력으로 채우고, 통과하면 결과 화면으로 */
function useBirthForm() {
  const router = useRouter();
  const entry = useBirthInputStore((state) => state.entry);
  const setEntry = useBirthInputStore((state) => state.setEntry);
  const form = useForm<BirthFormValues, unknown, BirthFormResult>({
    resolver: zodResolver(birthFormSchema),
    defaultValues:
      entry === null ? EMPTY_BIRTH_FORM_VALUES : formValuesOf(entry.input, entry.placeCode),
  });
  // 결과 화면 코드(용어집 포함)를 첫 화면이 그려진 뒤 미리 받아 둔다. 입력값은 담기지 않는 GET이다 (T2.7)
  useEffect(() => {
    router.prefetch(RESULT_PATH);
  }, [router]);
  const onSubmit = form.handleSubmit((result) => {
    setEntry(result);
    router.push(RESULT_PATH);
  });
  return { form, onSubmit };
}

/**
 * 사주 입력 폼 (FR-IN-01~04·06·07). 360px 화면 한 장에 들어가도록 칸마다 이름과 고르기를 한 줄에 둔다.
 * 입력값은 메모리에만 두고 서버로 보내거나 브라우저에 저장하지 않는다 (NFR-PRIV-01·02).
 */
export function BirthForm() {
  const { form, onSubmit } = useBirthForm();
  return (
    <FormProvider {...form}>
      <form
        noValidate
        aria-label="사주 입력"
        className="space-y-4"
        onSubmit={(event) => {
          void onSubmit(event);
        }}
      >
        <DateFields />
        <TimeFields />
        <SexField />
        <PlaceField />
        <Button type="submit" size="lg" className="w-full">
          사주 보기
        </Button>
      </form>
    </FormProvider>
  );
}
