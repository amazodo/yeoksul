import type { FortuneScore } from '@yeoksul/engine';

import {
  calendarLabel,
  dateLabel,
  NO_GOOD_DAY_NOTE,
  type DayGradeGroup,
  type DayView,
} from '@/features/daypick/daypick-view';
import { GRADE_LABELS, SCORE_CLUE } from '@/features/fortune/fortune-view';

/** 점수와 등급 한 줄 */
function DayScoreLabel({ result }: { result: FortuneScore }) {
  return (
    <span className="font-semibold" data-day-score={result.score}>
      {result.score}점 {GRADE_LABELS[result.grade]}
    </span>
  );
}

/** 하루: 날짜, 점수, 한마디, 풀이 */
function DayRow({ view, isPick }: { view: DayView; isPick: boolean }) {
  const { day, result, headline, text } = view;
  return (
    <li
      className={isPick ? 'space-y-1.5 rounded-md border p-4' : 'space-y-1.5 py-3'}
      data-day={day.date.day}
    >
      <p className="flex flex-wrap items-baseline justify-between gap-x-2">
        <span className="text-base font-semibold">{dateLabel(day)}</span>
        <DayScoreLabel result={result} />
      </p>
      <p className="text-xs text-muted-foreground">{calendarLabel(day)}</p>
      <p className="font-semibold">{headline}</p>
      <p>{text}</p>
    </li>
  );
}

/** 이달에 권하는 날 (FR-DP-09) */
export function DayPicks({ picks }: { picks: readonly DayView[] }) {
  return (
    <section
      aria-labelledby="day-picks-title"
      className="space-y-3 text-sm leading-relaxed"
      data-day-picks
    >
      <h2 id="day-picks-title" className="text-base font-semibold">
        이달에 권하는 날
      </h2>
      {picks.length === 0 ? (
        <p>{NO_GOOD_DAY_NOTE}</p>
      ) : (
        <ul className="space-y-3">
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
    <section
      aria-labelledby="day-others-title"
      className="space-y-3 text-sm leading-relaxed"
      data-day-others
    >
      <h2 id="day-others-title" className="text-base font-semibold">
        다른 날
      </h2>
      {groups.map(({ grade, days }) => (
        <details key={grade} className="rounded-md border px-4 py-3" data-day-grade={grade}>
          <summary className="cursor-pointer font-semibold">
            {GRADE_LABELS[grade]} {days.length}일
          </summary>
          <ul className="divide-y">
            {days.map((view) => (
              <DayRow key={view.day.date.day} view={view} isPick={false} />
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
