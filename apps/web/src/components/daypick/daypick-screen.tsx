'use client';

import type { CalendarDate } from '@yeoksul/engine';
import { DAY_GROUPS, type DayActivity } from '@yeoksul/knowledge';
import { useState } from 'react';

import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { BackToForm } from '@/components/saju/no-input';
import { SettingChoices } from '@/components/saju/settings-choices';
import { Button } from '@/components/ui/button';
import {
  ACTIVITY_CHOICES,
  DAYPICK_CAUTION,
  daysByGroup,
  MAX_MONTHS_AHEAD,
  monthAfter,
  type YearMonth,
} from '@/features/daypick/daypick-view';
import { useKoreaToday } from '@/features/daypick/use-korea-today';
import { DAYPICK_TITLE } from '@/features/navigation/paths';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { DayGroupList } from './day-list';
import { DayWords } from './day-words';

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
  const groups = daysByGroup(activity, month, today);
  const showSonless = activity === 'moving';
  return (
    <>
      {DAY_GROUPS.map((group) => (
        <DayGroupList
          key={group}
          group={group}
          days={groups[group]}
          mode={mode}
          showSonless={showSonless}
        />
      ))}
      <DayWords
        days={DAY_GROUPS.flatMap((group) => groups[group])}
        mode={mode}
        showSonless={showSonless}
      />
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

/** 넣지 않은 것과 근거의 한계 (접어 둠) */
function MethodNote() {
  return (
    <details className="text-sm leading-relaxed">
      <summary className="cursor-pointer text-muted-foreground">어떻게 고르나요</summary>
      <div className="space-y-2 pt-2">
        <p>
          청나라 조정에서 엮은 택일 책 『협기변방서』의 할 일 목록을 따라요. 달은 양력이나 음력이
          아니라 절기로 나누고, 절기가 바뀌는 날은 하루 모두 새 달로 세요.
        </p>
        <p>
          책 안에서 말이 갈리는 네 가지(천원, 천희, 오부, 왕일)는 뺐어요. 좋은 까닭과 꺼리는 까닭이
          겹칠 때 어느 쪽이 먼저인지는 아직 확인하지 못해, 둘 다 보여 드려요.
        </p>
        <p>
          태어난 날과는 견주지 않아요. 이 책은 태어난 해의 띠 하나로 날을 고르는 규칙은 없다고 해요.
          시각과 방향도 보지 않아요.
        </p>
      </div>
    </details>
  );
}

/** 날 고르기 화면 (T13.4, FR-DP-01~07). 생년월일을 쓰지 않아 첫 화면에서도 바로 온다 */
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
      <MethodNote />
      {hasEntry ? <BackToResult /> : <BackToForm label="첫 화면으로" />}
    </div>
  );
}
