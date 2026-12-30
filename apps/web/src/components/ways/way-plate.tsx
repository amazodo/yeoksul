import { GRADE_LABELS } from '@/features/fortune/fortune-view';
import type { WayCell } from '@/features/ways/ways-view';
import { cn } from '@/lib/utils';

/** 한쪽: 방향, 등급, 그쪽에 놓인 문 */
function PlateCell({ cell }: { cell: WayCell }) {
  const { direction, label, grade, door, isMain } = cell;
  return (
    <li
      className={cn(
        'flex min-w-0 flex-col items-center justify-center gap-0.5 p-1 text-center',
        isMain ? 'bg-primary text-primary-foreground' : 'bg-card',
      )}
      data-way-cell={direction}
      data-way-main={isMain ? '' : undefined}
    >
      <span className="text-sm leading-tight font-bold sm:text-base">{label}</span>
      <span className="text-sm leading-tight">{GRADE_LABELS[grade]}</span>
      <span className="text-xs leading-tight">{door}</span>
    </li>
  );
}

/** 여덟 쪽의 판 (FR-QM-02). 위쪽이 북쪽이다 */
export function WayPlate({ cells }: { cells: readonly (WayCell | null)[] }) {
  return (
    <figure className="space-y-2">
      <ul
        aria-label="여덟 쪽의 등급"
        className="mx-auto grid aspect-square w-full max-w-[22rem] grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(3,minmax(0,1fr))] gap-px border border-primary bg-primary/30"
      >
        {cells.map((cell) =>
          cell === null ? (
            <li
              key="here"
              className="flex items-center justify-center bg-secondary p-1 text-center text-sm"
            >
              지금 있는 곳
            </li>
          ) : (
            <PlateCell key={cell.direction} cell={cell} />
          ),
        )}
      </ul>
      <figcaption className="text-center text-xs text-muted-foreground">
        위쪽이 북쪽이에요.
      </figcaption>
    </figure>
  );
}
