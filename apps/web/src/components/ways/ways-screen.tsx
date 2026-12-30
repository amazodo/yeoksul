'use client';

import { useState, type ReactNode } from 'react';

import { ReferenceSection } from '@/components/fortune/reference-section';
import { BackToResult } from '@/components/layout/back-to-result';
import { BookSpread } from '@/components/layout/book-spread';
import { BandStage, ScreenBand, ScreenBody } from '@/components/layout/screen-band';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import { BackToForm } from '@/components/saju/no-input';
import { SettingChoices } from '@/components/saju/settings-choices';
import { Button } from '@/components/ui/button';
import { WAYS_TITLE } from '@/features/navigation/paths';
import { useWaysNow, type WaysNow } from '@/features/ways/ways-now';
import {
  FIRST_WAYS_FORM,
  MAX_DAYS_AHEAD,
  PURPOSE_CHOICES,
  TARGET_CHOICES,
  TARGET_HINT,
  WAYS_CAUTION,
  waysViewOf,
  type WaysForm,
  type WaysView,
} from '@/features/ways/ways-view';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { OtherWays, WayAnswer } from './way-reading';
import { WaySlots } from './way-slots';

/** 고른 것과 고치기 */
interface PickerProps {
  readonly form: WaysForm;
  readonly onChange: (change: Partial<WaysForm>) => void;
}

/** 날 옮기기. 날을 옮기면 고른 때는 비운다 */
function DayPicker({ form, onChange, view }: PickerProps & { view: WaysView }) {
  const { offset } = form;
  const step = (text: string, next: number, disabled: boolean) => (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={disabled}
      onClick={() => {
        onChange({ offset: next, branch: null });
      }}
    >
      {text}
    </Button>
  );
  return (
    <div className="flex items-center justify-between gap-2">
      {step('이전 날', offset - 1, offset === 0)}
      <h2 className="text-center" aria-live="polite" data-way-day>
        <span className={PAGE_TITLE_CLASS}>{view.dayLabel}</span>
        {view.dayName !== null && <span className="block text-sm"> {view.dayName}</span>}
      </h2>
      {step('다음 날', offset + 1, offset === MAX_DAYS_AHEAD)}
    </div>
  );
}

/** 가려는 쪽 고르기 */
function TargetPicker({ form, onChange }: PickerProps) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold">가려는 쪽이 정해져 있나요?</p>
      <SettingChoices
        name="ways-target"
        label="가려는 쪽"
        choices={TARGET_CHOICES}
        fill
        value={form.target}
        onChange={(target) => {
          onChange({ target });
        }}
      />
      <p className="text-xs text-muted-foreground">{TARGET_HINT}</p>
    </div>
  );
}

/** 왼쪽 쪽: 할 일, 가는 쪽, 날, 때 */
function PlannerPage({ form, onChange, view }: PickerProps & { view: WaysView }) {
  return (
    <div className="space-y-5">
      <SettingChoices
        name="ways-purpose"
        label="할 일"
        choices={PURPOSE_CHOICES}
        fill
        value={form.purpose}
        onChange={(purpose) => {
          onChange({ purpose });
        }}
      />
      <TargetPicker form={form} onChange={onChange} />
      <DayPicker form={form} onChange={onChange} view={view} />
      <WaySlots
        slots={view.slots}
        value={view.slot.branch}
        onChange={(branch) => {
          onChange({ branch });
        }}
      />
      <p className="text-sm leading-relaxed" data-way-day-best>
        {view.dayBest}
      </p>
    </div>
  );
}

/** 할 일과 때를 고르고 방향을 본다 */
function WayPicker({ now, back }: { now: WaysNow; back: ReactNode }) {
  const [form, setForm] = useState<WaysForm>(FIRST_WAYS_FORM);
  const mode = useViewModeStore((state) => state.mode);
  const view = waysViewOf(form, now);
  const onChange = (change: Partial<WaysForm>) => {
    setForm((current) => ({ ...current, ...change }));
  };
  return (
    <div data-way-purpose={form.purpose}>
      <BandStage>
        <BookSpread
          even
          left={<PlannerPage form={form} onChange={onChange} view={view} />}
          right={<WayAnswer view={view} />}
        />
      </BandStage>
      <ScreenBody>
        <OtherWays ways={view.others} />
        <ReferenceSection content={view.reference} showIds={mode === 'expert'} />
        {back}
      </ScreenBody>
    </div>
  );
}

/** 방향 고르기 화면 (T19.1, FR-QM-01~06). 생년월일을 쓰지 않아 첫 화면에서도 바로 온다 */
export function WaysScreen() {
  const now = useWaysNow();
  const hasEntry = useBirthInputStore((state) => state.entry !== null);
  const back = hasEntry ? <BackToResult /> : <BackToForm label="첫 화면으로" />;
  return (
    <>
      <ScreenBand title={<ScreenHeading>{WAYS_TITLE}</ScreenHeading>}>
        <p>{WAYS_CAUTION}</p>
        <p className="text-xs">고른 것은 이 기기에서만 쓰고 저장하지 않아요.</p>
      </ScreenBand>
      {now === null ? (
        <ScreenBody>
          <p className="text-muted-foreground">지금 시각을 읽는 중…</p>
          {back}
        </ScreenBody>
      ) : (
        <WayPicker now={now} back={back} />
      )}
    </>
  );
}
