import { GRADE_LABELS } from '@/features/fortune/fortune-view';
import {
  CALENDAR_WEEKDAYS,
  dayItemId,
  type CalendarDay,
  type MonthCalendar as Calendar,
} from '@/features/daypick/month-calendar';
import { cn } from '@/lib/utils';

/** 그날의 풀이로 간다. 접힌 칸 안에 있으면 펴고, 초점도 옮긴다 */
function goToDay(day: number) {
  const item = document.getElementById(dayItemId(day));
  if (item === null) return;
  const group = item.closest('details');
  if (group !== null) group.open = true;
  item.scrollIntoView({ block: 'start' });
  item.focus({ preventScroll: true });
}

/** 하루 칸의 안쪽: 날짜와 등급 */
function DayFace({ day, result, isToday }: CalendarDay) {
  return (
    <>
      <span className="text-base leading-none font-semibold tabular-nums sm:text-lg">{day}</span>
      <span className="text-[11px] leading-none sm:text-xs">
        {result === null ? '' : GRADE_LABELS[result.grade]}
      </span>
      {isToday && (
        <span className="absolute inset-x-0 top-0 h-1 bg-seal">
          <span className="sr-only">오늘</span>
        </span>
      )}
    </>
  );
}

const CELL_CLASS = 'relative flex h-13 flex-col items-center justify-center gap-1.5 sm:h-16';

/** 하루 칸. 점수가 있는 날은 눌러서 풀이로 간다 */
function DayCell({ cell, month }: { cell: CalendarDay; month: number }) {
  const { day, result, isPick } = cell;
  if (result === null) {
    return (
      <span className={cn(CELL_CLASS, 'bg-secondary text-muted-foreground')}>
        <DayFace {...cell} />
      </span>
    );
  }
  const date = `${String(month)}월 ${String(day)}일`;
  return (
    <button
      type="button"
      aria-label={`${date}, ${GRADE_LABELS[result.grade]}${isPick ? ', 권하는 날' : ''}. 풀이 보기`}
      className={cn(
        CELL_CLASS,
        'w-full cursor-pointer transition-colors duration-150 outline-none focus-visible:z-10 focus-visible:ring-[3px] focus-visible:ring-ring',
        isPick ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-accent',
      )}
      data-calendar-pick={isPick ? '' : undefined}
      onClick={() => {
        goToDay(day);
      }}
    >
      <DayFace {...cell} />
    </button>
  );
}

/** 첫 주와 마지막 주의 빈칸 */
function BlankCells({ count }: { count: number }) {
  return Array.from({ length: count }, (_, index) => (
    <li key={index} aria-hidden="true" className="bg-secondary" />
  ));
}

/** 한 달 달력 (T16.4): 권하는 날은 색을 채우고, 오늘은 붉은 띠를 두른다 */
export function MonthCalendar({ calendar, month }: { calendar: Calendar; month: number }) {
  return (
    <div className="space-y-2" data-month-calendar>
      <div aria-hidden="true" className="grid grid-cols-7 text-center text-xs font-semibold">
        {CALENDAR_WEEKDAYS.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </div>
      <ol className="grid grid-cols-7 gap-px border border-primary/40 bg-primary/25">
        <BlankCells count={calendar.leading} />
        {calendar.days.map((cell) => (
          <li key={cell.day}>
            <DayCell cell={cell} month={month} />
          </li>
        ))}
        <BlankCells count={calendar.trailing} />
      </ol>
      <p className="text-xs leading-relaxed text-muted-foreground">
        색을 채운 날이 권하는 날이에요. 날짜를 누르면 그날의 풀이로 가요.
      </p>
    </div>
  );
}
