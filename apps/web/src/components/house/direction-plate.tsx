import { HousePlate } from '@/components/home/service-plates';
import { directionPlateOf, type DirectionCell } from '@/features/house/direction-plate';
import type { HouseForm } from '@/features/house/house-view';
import { cn } from '@/lib/utils';

/** 방위 한 칸: 방위의 이름, 이쪽에 있는 자리, 나와 맞는지 */
function PlateCell({ cell }: { cell: DirectionCell }) {
  const { direction, label, places, fitsPerson } = cell;
  return (
    <li
      className={cn(
        'flex min-w-0 flex-col items-center justify-center gap-1.5 p-1.5 text-center',
        fitsPerson ? 'bg-accent' : 'bg-card',
      )}
      data-plate-direction={direction}
    >
      <span className="font-display text-base leading-tight font-bold text-primary sm:text-xl">
        {label}
      </span>
      {places.map((place) => (
        <span
          key={place}
          className="bg-primary px-1.5 py-0.5 text-xs leading-tight text-primary-foreground sm:text-sm"
        >
          {place}
        </span>
      ))}
      {fitsPerson && <span className="text-xs leading-tight">나와 맞아요</span>}
    </li>
  );
}

/** 여덟 방위판 (T16.4): 방향을 고르면 그 자리에 바로 놓인다 */
export function DirectionPlate({ form }: { form: HouseForm }) {
  return (
    <figure className="space-y-3">
      <ul
        aria-label="방위마다 놓인 자리"
        className="mx-auto grid aspect-square w-full max-w-[30rem] grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(3,minmax(0,1fr))] gap-px border border-primary bg-primary/30"
      >
        {directionPlateOf(form).map((cell) =>
          cell === null ? (
            <li key="home" className="flex items-center justify-center bg-card p-1">
              <span className="sr-only">가운데는 우리 집</span>
              <HousePlate />
            </li>
          ) : (
            <PlateCell key={cell.direction} cell={cell} />
          ),
        )}
      </ul>
      <figcaption className="text-center text-xs leading-relaxed text-muted-foreground">
        위쪽이 북쪽이에요. 방향을 고르면 그 자리에 놓여요.
      </figcaption>
    </figure>
  );
}
