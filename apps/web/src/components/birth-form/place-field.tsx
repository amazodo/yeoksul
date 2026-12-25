import { findPlaceByCode } from '@yeoksul/engine';
import dynamic from 'next/dynamic';
import { useController, useFormContext, useWatch } from 'react-hook-form';

import { Label } from '@/components/ui/label';
import type { BirthFormValues } from '@/features/birth-form/form-values';

import { ChoiceGroup } from './choice-group';
import { FIELD_IDS } from './field-ids';
import { FieldError } from './field-error';
import { PlaceCombobox } from './place-combobox';

/** 경도를 보여 줄 소수 자릿수 */
const LONGITUDE_DIGITS = 2;

const REGION_CHOICES = [
  { value: 'KR', label: '국내' },
  { value: 'overseas', label: '해외' },
] as const;

/** 받는 중 안내 */
function LoadingNote() {
  return <p className="text-sm text-muted-foreground">해외 나라 목록을 불러오는 중…</p>;
}

/** 해외 출생지 칸: '해외'를 고를 때 따로 받는다 (첫 화면 묶음 그대로, T6.4) */
const OverseasPlaceFields = dynamic(
  () => import('./overseas-place-fields').then((module) => module.OverseasPlaceFields),
  { loading: LoadingNote },
);

/**
 * 출생지: 국내는 시·군·구 검색, 해외는 나라 → 시간대 + 경도 (FR-IN-04·05).
 * 국내·해외 전환은 검색 칸 옆에 두어 360px 화면 한 장에 폼이 들어가게 한다.
 */
export function PlaceField() {
  const { register, formState } = useFormContext<BirthFormValues>();
  const region = useWatch<BirthFormValues, 'placeRegion'>({ name: 'placeRegion' });
  const overseas = region === 'overseas';
  const message = formState.errors.placeCode?.message;
  return (
    <div className="space-y-2">
      <PlaceHeader overseas={overseas} />
      <div className="flex items-center gap-2">
        <ChoiceGroup
          label="출생지 지역"
          choices={REGION_CHOICES}
          registration={register('placeRegion')}
        />
        {overseas ? null : <DomesticPlaceInput invalid={message !== undefined} />}
      </div>
      {overseas ? (
        <OverseasPlaceFields />
      ) : (
        <FieldError id={FIELD_IDS.placeError} message={message} />
      )}
    </div>
  );
}

/** 출생지 이름표와 도움말 (국내는 고른 곳의 경도) */
function PlaceHeader({ overseas }: { overseas: boolean }) {
  const placeCode = useWatch<BirthFormValues, 'placeCode'>({ name: 'placeCode' });
  const place = overseas ? undefined : findPlaceByCode(placeCode);
  const domesticHint =
    place === undefined
      ? '국내 시·군·구'
      : `동경 ${place.longitude.toFixed(LONGITUDE_DIGITS)}° (진태양시 보정)`;
  return (
    <div className="flex items-baseline justify-between gap-2">
      {overseas ? (
        <span className="text-sm font-medium">출생지</span>
      ) : (
        <Label htmlFor={FIELD_IDS.place}>출생지</Label>
      )}
      <span className="text-xs text-muted-foreground">
        {overseas ? '나라 → 시간대 → 경도' : domesticHint}
      </span>
    </div>
  );
}

/** 국내 출생지 검색: 고르면 경도가 정해진다 (FR-IN-04) */
function DomesticPlaceInput({ invalid }: { invalid: boolean }) {
  const { field } = useController<BirthFormValues, 'placeCode'>({ name: 'placeCode' });
  return (
    <div className="min-w-0 flex-1">
      <PlaceCombobox
        code={field.value}
        onSelect={field.onChange}
        onBlur={field.onBlur}
        inputRef={field.ref}
        invalid={invalid}
        describedBy={invalid ? FIELD_IDS.placeError : undefined}
      />
    </div>
  );
}
