import type { InterpretationMode, PickedDay } from '@yeoksul/engine';
import type { DayGroup, DayItem } from '@yeoksul/knowledge';

import {
  calendarLabel,
  dateLabel,
  groupPoint,
  itemName,
  NO_GOOD_DAY_NOTE,
} from '@/features/daypick/daypick-view';

/** 까닭 한 줄: '좋은 까닭 천덕 · 월덕' */
function Reasons(props: { label: string; items: readonly DayItem[]; mode: InterpretationMode }) {
  if (props.items.length === 0) return null;
  return (
    <p className="text-sm">
      <span className="text-muted-foreground">{props.label}</span>{' '}
      {props.items.map((item) => itemName(item, props.mode)).join(' · ')}
    </p>
  );
}

/** 하루 */
function DayItemRow(props: { day: PickedDay; mode: InterpretationMode; showSonless: boolean }) {
  const { day, mode, showSonless } = props;
  return (
    <li className="space-y-0.5 py-2.5" data-day={day.date.day}>
      <p className="flex flex-wrap items-center gap-x-2">
        <span className="font-semibold">{dateLabel(day)}</span>
        {showSonless && day.sonless && (
          <span className="rounded border px-1.5 text-xs" data-sonless>
            손 없는 날
          </span>
        )}
      </p>
      <p className="text-xs text-muted-foreground">{calendarLabel(day)}</p>
      <Reasons label="좋은 까닭" items={day.good} mode={mode} />
      <Reasons label="꺼리는 까닭" items={day.avoid} mode={mode} />
    </li>
  );
}

/** 갈래 하나의 날들. 골라 볼 만한 날만 펼쳐 둔다 */
export function DayGroupList(props: {
  group: DayGroup;
  days: readonly PickedDay[];
  mode: InterpretationMode;
  showSonless: boolean;
}) {
  const { group, days, mode, showSonless } = props;
  const point = groupPoint(group, mode);
  if (days.length === 0 && group !== 'good') return null;
  return (
    <details open={group === 'good'} data-day-group={group}>
      <summary className="cursor-pointer font-semibold">
        {point.title} {days.length}일
      </summary>
      <p className="pt-1.5 text-sm leading-relaxed text-muted-foreground">
        {days.length === 0 ? NO_GOOD_DAY_NOTE : point.text}
      </p>
      <ul className="divide-y">
        {days.map((day) => (
          <DayItemRow key={day.date.day} day={day} mode={mode} showSonless={showSonless} />
        ))}
      </ul>
    </details>
  );
}
