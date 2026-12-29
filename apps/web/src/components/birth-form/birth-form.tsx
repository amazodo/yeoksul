'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import {
  EMPTY_BIRTH_FORM_VALUES,
  formValuesOf,
  type BirthFormValues,
} from '@/features/birth-form/form-values';
import { birthFormSchema, type BirthFormResult } from '@/features/birth-form/schema';
import { RESULT_PATH } from '@/features/navigation/paths';
import { loadLinkedScreens, loadResultScreen, openScreen } from '@/features/navigation/screens';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useRememberedEntryStore } from '@/stores/remembered-entry-store';

import { DateFields } from './date-fields';
import { PlaceField } from './place-field';
import { RememberField, type RememberFieldProps } from './remember-field';
import { SexField } from './sex-field';
import { TimeFields } from './time-fields';

/** 결과 화면 코드를 못 받았을 때 (연결이 끊겼거나, 첫 화면을 여는 중에 새 배포가 올라옴) */
function LoadFailedNote() {
  return (
    <p role="alert" className="text-sm text-destructive">
      결과 화면을 불러오지 못했어요. 입력은 그대로 있으니 연결을 확인하고 다시 눌러 주세요. 계속 안
      되면 새로 고친 뒤 다시 입력해 주세요.
    </p>
  );
}

/** 폼 상태: 결과 화면에서 돌아오면 이전 입력으로 채우고, 통과하면 결과 화면으로 */
function useBirthForm() {
  const [loadFailed, setLoadFailed] = useState(false);
  const entry = useBirthInputStore((state) => state.entry);
  const setEntry = useBirthInputStore((state) => state.setEntry);
  const keep = useRememberedEntryStore((state) => state.keep);
  const form = useForm<BirthFormValues, unknown, BirthFormResult>({
    resolver: zodResolver(birthFormSchema),
    defaultValues:
      entry === null ? EMPTY_BIRTH_FORM_VALUES : formValuesOf(entry.input, entry.placeCode),
  });
  // 결과 화면 코드(용어집 포함)를 첫 화면이 그려진 뒤 미리 받아 둔다. 입력값은 담기지 않는 GET이다 (T2.7)
  // 못 받아도 여기서는 넘어간다: '사주 보기'를 누를 때 다시 받는다.
  // 궁합·이름 화면도 이어서 받는다: 결과를 보는 사이 새 배포가 올라오면 옛 코드를 못 받는다 (T10.5)
  useEffect(() => {
    loadResultScreen()
      .then(loadLinkedScreens)
      .catch(() => undefined);
  }, []);
  const onSubmit = form.handleSubmit(async (result) => {
    setLoadFailed(false);
    try {
      // 미리 받기가 실패 중이면 그 실패를 같이 받으므로 한 번 더 받는다
      await loadResultScreen().catch(loadResultScreen);
    } catch {
      setLoadFailed(true);
      return;
    }
    setEntry(result);
    keep(result);
    openScreen(RESULT_PATH);
  });
  const unchanged = form.formState.isDirty ? null : entry;
  return { form, onSubmit, loadFailed, unchanged };
}

/** 폼 한 벌: 칸, 사주 보기 단추, 기억하기 */
function BirthFormFields(remember: Pick<RememberFieldProps, 'onForgotten' | 'onClear'>) {
  const { form, onSubmit, loadFailed, unchanged } = useBirthForm();
  return (
    <FormProvider {...form}>
      <form
        noValidate
        aria-label="사주 입력"
        className="space-y-3.5 md:space-y-4"
        onSubmit={(event) => {
          void onSubmit(event);
        }}
      >
        <DateFields />
        <TimeFields />
        <SexField />
        <PlaceField />
        <Button type="submit" size="lg" className="w-full">
          {form.formState.isSubmitting ? '불러오는 중…' : '사주 보기'}
        </Button>
        {loadFailed && <LoadFailedNote />}
        <RememberField unchanged={unchanged} {...remember} />
      </form>
    </FormProvider>
  );
}

/**
 * 사주 입력 폼 (FR-IN-01~04·06~08). 360px 화면 한 장에 들어가도록 칸마다 이름과 고르기를 한 줄에 둔다.
 * 입력값은 서버로 보내지 않고, '이 기기에 기억하기'를 켰을 때만 브라우저에 남긴다 (NFR-PRIV-01·02).
 * 기억한 입력을 채우거나 지우면 폼을 새로 그린다. 지운 뒤의 포커스는 남아 있는 안내로 옮긴다.
 */
export function BirthForm() {
  const revision = useRememberedEntryStore((state) => state.revision);
  const clear = useRememberedEntryStore((state) => state.clear);
  const [forgotten, setForgotten] = useState(false);
  const noticeRef = useRef<HTMLParagraphElement>(null);
  return (
    <>
      <BirthFormFields
        key={revision}
        onForgotten={setForgotten}
        onClear={() => {
          clear();
          setForgotten(true);
          noticeRef.current?.focus();
        }}
      />
      <p ref={noticeRef} role="status" tabIndex={-1} className="text-sm font-medium outline-none">
        {forgotten && '기억한 내용을 지웠어요.'}
      </p>
    </>
  );
}
