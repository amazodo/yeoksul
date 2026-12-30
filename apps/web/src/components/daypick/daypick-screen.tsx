'use client';

import type { CalendarDate } from '@yeoksul/engine';
import type { DayActivity } from '@yeoksul/knowledge';
import { useState, type ReactNode } from 'react';

import { BookSpread } from '@/components/layout/book-spread';
import { BandStage, ScreenBand, ScreenBody } from '@/components/layout/screen-band';
import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import { monthCalendarOf, type MonthCalendar as Calendar } from '@/features/daypick/month-calendar';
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
import type { MovingWay } from '@/features/daypick/day-plan';
import { useKoreaToday } from '@/features/daypick/use-korea-today';
import { DAYPICK_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { DayPicks, OtherDays } from './day-list';
import { MonthCalendar } from './month-calendar';
import { MovingWayPicker, type MovingWayProps } from './moving-way';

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
      <h2 className={PAGE_TITLE_CLASS} aria-live="polite">
        {month.year}년 {month.month}월
      </h2>
      {step('다음 달', offset + 1, offset === MAX_MONTHS_AHEAD)}
    </div>
  );
}

/** 출산은 의사와 먼저 정하라는 안내 */
function BirthNote() {
  return (
    <p
      className="rounded-lg border border-notice-border bg-notice p-3 text-sm leading-relaxed"
      data-birth-note
    >
      {BIRTH_NOTE}
    </p>
  );
}

/** 왼쪽 쪽: 할 일, 달, 달력 */
function PlannerPage(props: {
  activity: DayActivity;
  onActivity: (activity: DayActivity) => void;
  offset: number;
  onOffset: (offset: number) => void;
  month: YearMonth;
  calendar: Calendar;
  moving: MovingWayProps;
}) {
  const { activity, month } = props;
  return (
    <div className="space-y-5">
      <SettingChoices
        name="daypick-activity"
        label="할 일"
        choices={ACTIVITY_CHOICES}
        fill
        value={activity}
        onChange={props.onActivity}
      />
      {activity === 'birth' && <BirthNote />}
      {activity === 'moving' && <MovingWayPicker {...props.moving} />}
      <MonthPicker month={month} offset={props.offset} onChange={props.onOffset} />
      <MonthCalendar calendar={props.calendar} month={month.month} />
    </div>
  );
}

/** 할 일과 달을 고르고 날을 본다: 왼쪽은 달력, 오른쪽은 권하는 날 (T16.4) */
function DayPicker({ today, back }: { today: CalendarDate; back: ReactNode }) {
  const [activity, setActivity] = useState<DayActivity>('marriage');
  const [offset, setOffset] = useState(0);
  const [way, setWay] = useState<MovingWay>('unknown');
  const mode = useViewModeStore((state) => state.mode);
  const month = monthAfter(today, offset);
  const view = monthViewOf(activity, month, today, way === 'unknown' ? null : way);
  const calendar = monthCalendarOf(month, view, today);
  const planner = { activity, onActivity: setActivity, offset, onOffset: setOffset };
  const moving = { way, onWay: setWay, ways: view.ways };
  return (
    <div data-activity={activity}>
      <BandStage>
        <BookSpread
          even
          left={<PlannerPage {...planner} moving={moving} month={month} calendar={calendar} />}
          right={<DayPicks picks={view.picks} />}
        />
      </BandStage>
      <ScreenBody>
        <OtherDays key={`${activity}-${String(offset)}`} groups={view.others} />
        <ReferenceSection
          content={daypickReferenceOf(activity, view)}
          showIds={mode === 'expert'}
        />
        {back}
      </ScreenBody>
    </div>
  );
}

/** 날 고르기 화면 (T13.4·T13.5, FR-DP-01~10). 생년월일을 쓰지 않아 첫 화면에서도 바로 온다 */
export function DaypickScreen() {
  const today = useKoreaToday();
  const hasEntry = useBirthInputStore((state) => state.entry !== null);
  const back = hasEntry ? <BackToResult /> : <BackToForm label="첫 화면으로" />;
  return (
    <>
      <ScreenBand title={<ScreenHeading>{DAYPICK_TITLE}</ScreenHeading>}>
        <p>{DAYPICK_CAUTION}</p>
        <p className="text-xs">고른 것은 이 기기에서만 쓰고 저장하지 않아요.</p>
      </ScreenBand>
      {today === null ? (
        <ScreenBody>
          <p className="text-muted-foreground">오늘 날짜를 읽는 중…</p>
          {back}
        </ScreenBody>
      ) : (
        <DayPicker today={today} back={back} />
      )}
    </>
  );
}
