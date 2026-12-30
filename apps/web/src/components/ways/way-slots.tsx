import type { Branch } from '@yeoksul/knowledge';

import { GRADE_LABELS } from '@/features/fortune/fortune-view';
import type { SlotView } from '@/features/ways/ways-view';
import { cn } from '@/lib/utils';

/** 때 한 칸: 숨긴 라디오를 감싼 이름표 */
const SLOT_CLASS =
  'relative flex min-w-0 cursor-pointer flex-col items-center gap-0.5 bg-card px-1 py-2.5 text-center has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:z-10 has-focus-visible:ring-2 has-focus-visible:ring-ring';

/** 한 줄의 칸 수 */
const COLUMNS = 3;

/** 때 하나: 시작하는 시각, 그때의 방향, 등급 */
function SlotOption(props: { slot: SlotView; checked: boolean; onSelect: () => void }) {
  const { slot, checked, onSelect } = props;
  const mark = slot.isNow ? '지금' : slot.isBest ? '가장 좋은 때' : null;
  return (
    <label className={SLOT_CLASS} data-way-slot={slot.branch}>
      <input
        type="radio"
        name="ways-slot"
        value={slot.branch}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />
      <span className="text-xs leading-tight">{slot.start}</span>
      <span className="leading-tight font-semibold">{slot.direction}</span>
      <span className="text-xs leading-tight">{GRADE_LABELS[slot.result.grade]}</span>
      {mark !== null && (
        <span className={cn('text-[11px] leading-tight font-semibold', !checked && 'text-primary')}>
          {mark}
        </span>
      )}
    </label>
  );
}

/** 마지막 줄의 남은 칸을 종이색으로 채운다 */
function BlankCells({ count }: { count: number }) {
  const last = count % COLUMNS;
  if (last === 0) return null;
  return Array.from({ length: COLUMNS - last }, (_, index) => (
    <span key={index} aria-hidden="true" className="bg-card" />
  ));
}

/** 시간표의 속성 */
interface WaySlotsProps {
  readonly slots: readonly SlotView[];
  readonly value: Branch;
  readonly onChange: (branch: Branch) => void;
}

/** 언제 나서는지 고르는 시간표 (FR-QM-04): 두 시간씩 묶어 그때의 방향과 등급을 함께 보인다 */
export function WaySlots(props: WaySlotsProps) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold" id="way-slots-label">
        언제 나서나요?
      </p>
      <div
        role="radiogroup"
        aria-labelledby="way-slots-label"
        className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-px border border-primary bg-primary/30"
      >
        {props.slots.map((slot) => (
          <SlotOption
            key={slot.branch}
            slot={slot}
            checked={slot.branch === props.value}
            onSelect={() => {
              props.onChange(slot.branch);
            }}
          />
        ))}
        <BlankCells count={props.slots.length} />
      </div>
      <p className="text-xs text-muted-foreground">적힌 시각부터 두 시간 동안이에요.</p>
    </div>
  );
}
