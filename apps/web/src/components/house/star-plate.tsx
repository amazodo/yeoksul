import type { StarCell, StarPlate } from '@/features/house/house-history';
import { cn } from '@/lib/utils';

/** 별의 한 칸: 방위의 이름과 힘 있는 기운. 전문가 모드는 산성과 향성의 수를 붙인다 */
function StarPlateCell({ cell, isExpert }: { cell: StarCell; isExpert: boolean }) {
  const { direction, label, powers, numbers } = cell;
  const isStrong = powers.some((power) => power.isNow);
  return (
    <li
      className={cn(
        'flex min-w-0 flex-col items-center justify-center gap-1 p-1 text-center',
        isStrong ? 'bg-accent' : 'bg-card',
      )}
      data-star-direction={direction}
    >
      <span className="text-sm leading-tight font-bold text-primary sm:text-base">{label}</span>
      {powers.map(({ text, isNow }) => (
        <span
          key={text}
          className={cn('text-xs leading-tight sm:text-sm', isNow && 'font-bold underline')}
        >
          {text}
        </span>
      ))}
      {isExpert && (
        <span className="text-xs leading-tight text-muted-foreground tabular-nums">{numbers}</span>
      )}
    </li>
  );
}

/** 지은 때와 앉은 방향으로 놓은 기운의 판 (T15.4) */
export function StarPlateView({ plate, isExpert }: { plate: StarPlate; isExpert: boolean }) {
  return (
    <figure className="space-y-3" data-star-plate>
      <ul
        aria-label="방위마다 놓인 재물과 사람의 기운"
        className="grid aspect-square w-full max-w-[26rem] grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(3,minmax(0,1fr))] gap-px border border-primary bg-primary/30"
      >
        {plate.cells.map((cell) =>
          cell === null ? (
            <li
              key="home"
              className="flex items-center justify-center bg-primary p-1 text-center text-sm text-primary-foreground"
            >
              {isExpert ? plate.center : '우리 집'}
            </li>
          ) : (
            <StarPlateCell key={cell.direction} cell={cell} isExpert={isExpert} />
          ),
        )}
      </ul>
      <figcaption className="text-sm leading-relaxed text-muted-foreground">
        위쪽이 북쪽이에요. 재물은 드나들고 일하는 자리에, 사람은 자고 쉬는 자리에 대 보세요.
        아무것도 적히지 않은 쪽은 지금 쉬는 쪽이에요.
        {isExpert && ' 숫자는 산성 · 향성이에요.'}
      </figcaption>
    </figure>
  );
}
