import { findPlaceByCode } from '@yeoksul/engine';
import { useController } from 'react-hook-form';

import { Label } from '@/components/ui/label';
import type { BirthFormValues } from '@/features/birth-form/form-values';

import { FIELD_IDS } from './field-ids';
import { FieldError } from './field-error';
import { PlaceCombobox } from './place-combobox';

/** 경도를 보여 줄 소수 자릿수 */
const LONGITUDE_DIGITS = 2;

/** 출생지: 검색해서 고르면 경도가 정해진다 (FR-IN-04) */
export function PlaceField() {
  const { field, fieldState } = useController<BirthFormValues, 'placeCode'>({ name: 'placeCode' });
  const message = fieldState.error?.message;
  const place = findPlaceByCode(field.value);
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <Label htmlFor={FIELD_IDS.place}>출생지</Label>
        <span className="text-xs text-muted-foreground">
          {place === undefined
            ? '국내 시·군·구'
            : `동경 ${place.longitude.toFixed(LONGITUDE_DIGITS)}° (진태양시 보정)`}
        </span>
      </div>
      <PlaceCombobox
        code={field.value}
        onSelect={field.onChange}
        onBlur={field.onBlur}
        inputRef={field.ref}
        invalid={message !== undefined}
        describedBy={message === undefined ? undefined : FIELD_IDS.placeError}
      />
      <FieldError id={FIELD_IDS.placeError} message={message} />
    </div>
  );
}
