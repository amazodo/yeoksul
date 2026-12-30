import type { FortuneScore } from '@yeoksul/engine';

import { PAGE_TITLE_CLASS, ScreenSection } from '@/components/layout/screen-section';
import { NO_HOUR_NOTE, type DayPlan } from '@/features/daypick/day-plan';
import { dayItemId } from '@/features/daypick/month-calendar';
import { cn } from '@/lib/utils';
import {
  calendarLabel,
  dateLabel,
  NO_GOOD_DAY_NOTE,
  type DayGradeGroup,
  type DayView,
} from '@/features/daypick/daypick-view';
import { GRADE_LABELS, SCORE_CLUE } from '@/features/fortune/fortune-view';
import { useViewModeStore } from '@/stores/view-mode-store';

/** 점수와 등급 한 줄 */
function DayScoreLabel({ result }: { result: FortuneScore }) {
  return (
    <span data-day-score={result.score}>
      {result.score}점 {GRADE_LABELS[result.grade]}
    </span>
  );
}

/** 시각의 이름표 */
const HOUR_KIND_LABELS = { best: '좋은 때', avoid: '비울 때' } as const;

/** 하루의 시각과 방향 (T13.6) */
function DayPlanLines({ plan }: { plan: DayPlan }) {
  const { label, hours, way } = plan;
  if (label === null && way === null) return null;
  return (
    <div className="space-y-1.5 border-l pl-3" data-day-plan>
      {label !== null && <p className="font-semibold">{label}</p>}
      {label !== null && !hours.some(({ kind }) => kind === 'best') && <p>{NO_HOUR_NOTE}</p>}
      {hours.map(({ kind, range, text }) => (
        <p key={range} data-hour={kind}>
          <span className={cn('mr-2 text-xs', kind === 'best' && 'font-semibold text-primary')}>
            {HOUR_KIND_LABELS[kind]}
          </span>
          <span className="font-semibold">{range}</span> <span>{text}</span>
        </p>
      ))}
      {way !== null && <p data-day-way>{way}</p>}
    </div>
  );
}

/** 하루: 날짜, 점수, 한마디, 풀이, 시각과 방향 */
function DayRow({ view, isPick }: { view: DayView; isPick: boolean }) {
  const mode = useViewModeStore((state) => state.mode);
  const { day, result, headline, text, plan } = view;
  return (
    <li
      id={dayItemId(day.date.day)}
      tabIndex={-1}
      className="scroll-mt-20 space-y-1.5 py-4 outline-none focus:bg-secondary"
      data-day={day.date.day}
    >
      <p
        className={cn(
          'flex flex-wrap items-baseline justify-between gap-x-2',
          isPick ? 'font-display text-xl font-bold text-primary' : 'text-lg font-semibold',
        )}
      >
        <span>{dateLabel(day)}</span>
        <DayScoreLabel result={result} />
      </p>
      <p className="text-xs text-muted-foreground">{calendarLabel(day, mode)}</p>
      <p className="font-semibold">{headline}</p>
      <p>{text}</p>
      <DayPlanLines plan={plan} />
    </li>
  );
}

/** 이달에 권하는 날 (FR-DP-09) */
export function DayPicks({ picks }: { picks: readonly DayView[] }) {
  return (
    <section aria-labelledby="day-picks-title" className="text-sm leading-relaxed" data-day-picks>
      <h2 id="day-picks-title" className={PAGE_TITLE_CLASS}>
        이달에 권하는 날
      </h2>
      {picks.length === 0 ? (
        <p className="py-3 text-base">{NO_GOOD_DAY_NOTE}</p>
      ) : (
        <ul className="divide-y">
          {picks.map((view) => (
            <DayRow key={view.day.date.day} view={view} isPick />
          ))}
        </ul>
      )}
      <p className="text-xs text-muted-foreground">{SCORE_CLUE}</p>
    </section>
  );
}

/** 나머지 날을 등급마다 접어 둔다 */
export function OtherDays({ groups }: { groups: readonly DayGradeGroup[] }) {
  if (groups.length === 0) return null;
  return (
    <ScreenSection titleId="day-others-title" title="다른 날" data-day-others>
      <div className="divide-y border-b">
        {groups.map(({ grade, days }) => (
          <details key={grade} className="py-3.5 first:pt-0" data-day-grade={grade}>
            <summary className="cursor-pointer text-lg font-semibold">
              {GRADE_LABELS[grade]} {days.length}일
            </summary>
            <ul className="divide-y pt-1">
              {days.map((view) => (
                <DayRow key={view.day.date.day} view={view} isPick={false} />
              ))}
            </ul>
          </details>
        ))}
      </div>
    </ScreenSection>
  );
}
