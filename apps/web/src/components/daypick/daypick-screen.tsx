'use client';

import type { CalendarDate } from '@yeoksul/engine';
import type { DayActivity } from '@yeoksul/knowledge';
import { useState } from 'react';

import { ReferenceSection } from '@/components/fortune/reference-section';
import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { BackToForm } from '@/components/saju/no-input';
import { SettingChoices } from '@/components/saju/settings-choices';
import { Button } from '@/components/ui/button';
import {
  ACTIVITY_CHOICES,
  BIRTH_NOTE,
  DAYPICK_CAUTION,
  daypickReferenceOf,
  MAX_MONTHS_AHEAD,
  monthAfter,
  monthViewOf,
  type YearMonth,
} from '@/features/daypick/daypick-view';
import { useKoreaToday } from '@/features/daypick/use-korea-today';
import { DAYPICK_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { DayPicks, OtherDays } from './day-list';

/** 달 옮기기 */
function MonthPicker(props: {
  month: YearMonth;
  offset: number;
  onChange: (offset: number) => void;
}) {
  const { month, offset, onChange } = props;
  const step = (label: string, next: number, disabled: boolean) => (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={disabled}
      onClick={() => {
        onChange(next);
      }}
    >
      {label}
    </Button>
  );
  return (
    <div className="flex items-center justify-between gap-2">
      {step('이전 달', offset - 1, offset === 0)}
      <h2 className="font-semibold" aria-live="polite">
        {month.year}년 {month.month}월
      </h2>
      {step('다음 달', offset + 1, offset === MAX_MONTHS_AHEAD)}
    </div>
  );
}

/** 고른 할 일과 달의 날들 */
function MonthDays(props: { activity: DayActivity; month: YearMonth; today: CalendarDate }) {
  const { activity, month, today } = props;
  const mode = useViewModeStore((state) => state.mode);
  const view = monthViewOf(activity, month, today);
  return (
    <>
      {activity === 'birth' && (
        <p className="rounded-md border p-4 text-sm leading-relaxed" data-birth-note>
          {BIRTH_NOTE}
        </p>
      )}
      <DayPicks picks={view.picks} />
      <OtherDays groups={view.others} />
      <ReferenceSection content={daypickReferenceOf(activity, view)} showIds={mode === 'expert'} />
    </>
  );
}

/** 할 일과 달을 고르고 날을 본다 */
function DayPicker({ today }: { today: CalendarDate }) {
  const [activity, setActivity] = useState<DayActivity>('marriage');
  const [offset, setOffset] = useState(0);
  const month = monthAfter(today, offset);
  return (
    <div className="space-y-5" data-activity={activity}>
      <SettingChoices
        name="daypick-activity"
        label="할 일"
        choices={ACTIVITY_CHOICES}
        value={activity}
        onChange={setActivity}
      />
      <MonthPicker month={month} offset={offset} onChange={setOffset} />
      <MonthDays
        key={`${activity}-${String(offset)}`}
        activity={activity}
        month={month}
        today={today}
      />
    </div>
  );
}

/** 날 고르기 화면 (T13.4·T13.5, FR-DP-01~10). 생년월일을 쓰지 않아 첫 화면에서도 바로 온다 */
export function DaypickScreen() {
  const today = useKoreaToday();
  const hasEntry = useBirthInputStore((state) => state.entry !== null);
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <ScreenHeading>{DAYPICK_TITLE}</ScreenHeading>
        <p className="text-sm leading-relaxed">{DAYPICK_CAUTION}</p>
        <p className="text-xs text-muted-foreground">
          고른 것은 이 기기에서만 쓰고 저장하지 않아요.
        </p>
      </header>
      {today === null ? (
        <p className="text-sm text-muted-foreground">오늘 날짜를 읽는 중…</p>
      ) : (
        <DayPicker today={today} />
      )}
      {hasEntry ? <BackToResult /> : <BackToForm label="첫 화면으로" />}
    </div>
  );
}
