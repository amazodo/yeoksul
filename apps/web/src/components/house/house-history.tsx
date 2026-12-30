'use client';

import { HOUSE_DIRECTIONS } from '@yeoksul/knowledge';

import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { builtChoicesOf, degreeFrom, facingNoteOf } from '@/features/house/house-history';
import { DIRECTION_LABELS } from '@/features/house/house-questions';
import type { HouseForm } from '@/features/house/house-view';

import { SelectRow } from './house-questions';

interface HistoryProps {
  form: HouseForm;
  onChange: (form: HouseForm) => void;
}

/** 전에 살던 집이 있는 쪽 */
function FromSelect({ form, onChange }: HistoryProps) {
  return (
    <SelectRow
      id="house-from"
      label="전에 살던 집이 있는 쪽"
      value={form.from ?? ''}
      onChange={(event) => {
        const from = HOUSE_DIRECTIONS.find((item) => item === event.target.value) ?? null;
        onChange({ ...form, from });
      }}
    >
      <option value="">몰라요</option>
      {HOUSE_DIRECTIONS.map((direction) => (
        <option key={direction} value={direction}>
          {DIRECTION_LABELS[direction]}
        </option>
      ))}
    </SelectRow>
  );
}

/** 집을 지은 때 */
function BuiltSelect({ form, thisYear, onChange }: HistoryProps & { thisYear: number }) {
  return (
    <SelectRow
      id="house-built"
      label="집을 지은 때"
      value={form.builtFrom ?? ''}
      onChange={(event) => {
        const { value } = event.target;
        onChange({ ...form, builtFrom: value === '' ? null : Number(value) });
      }}
    >
      <option value="">몰라요</option>
      {builtChoicesOf(thisYear).map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </SelectRow>
  );
}

/** 집 앞이 보는 나침반 숫자 */
function DegreeInput({ form, onChange }: HistoryProps) {
  const isWrong = form.degree.trim() !== '' && degreeFrom(form.degree) === null;
  return (
    <div className="space-y-1.5">
      <div className="grid grid-cols-[1fr_8rem] items-center gap-2">
        <Label htmlFor="house-degree">거실 창을 바라볼 때의 나침반 숫자</Label>
        <Input
          id="house-degree"
          inputMode="numeric"
          autoComplete="off"
          placeholder="0~360"
          value={form.degree}
          aria-invalid={isWrong}
          aria-describedby="house-degree-note"
          onChange={(event) => {
            onChange({ ...form, degree: event.target.value });
          }}
        />
      </div>
      <p
        id="house-degree-note"
        aria-live="polite"
        className="text-xs leading-relaxed text-muted-foreground"
      >
        {facingNoteOf(form)}
      </p>
    </div>
  );
}

/** 집의 내력을 묻는 셋 (T15.4, FR-HS-10) */
export function HistoryQuestions(props: HistoryProps & { thisYear: number }) {
  return (
    <section aria-labelledby="house-history-title" className="space-y-3 border-t pt-5">
      <h2 id="house-history-title" className={PAGE_TITLE_CLASS}>
        집의 내력
      </h2>
      <FromSelect {...props} />
      <BuiltSelect {...props} />
      <DegreeInput {...props} />
      <p className="text-xs leading-relaxed text-muted-foreground">
        지금 집에서 보아 전에 살던 집이 어느 쪽인지 골라 주세요. 크게 고친 집은 고친 때를 고르면
        돼요.
      </p>
    </section>
  );
}
