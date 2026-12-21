import type { FourPillars } from '@yeoksul/engine';

import { elementCounts, type ElementCount } from '@/features/saju/chart';
import { cn } from '@/lib/utils';

import { ELEMENT_BAR_CLASS } from './element-style';

const PERCENT = 100;

/** 오행 하나의 막대 */
function ElementBarRow({ item, total }: { item: ElementCount; total: number }) {
  return (
    <li className="grid grid-cols-[4rem_1fr_2.5rem] items-center gap-2 text-sm">
      <span>{item.label}</span>
      <span className="h-3 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <span
          className={cn('block h-full rounded-full', ELEMENT_BAR_CLASS[item.element])}
          style={{ width: `${String((item.count / total) * PERCENT)}%` }}
        />
      </span>
      <span className="text-right tabular-nums">{item.count}글자</span>
    </li>
  );
}

/** 오행 분포 막대 (쉬운 모드의 오행 그래프, PRD 4.8). 글자 수를 숫자로도 쓴다 */
export function ElementBars({ pillars }: { pillars: FourPillars }) {
  const counts = elementCounts(pillars);
  const total = counts.reduce((sum, item) => sum + item.count, 0);
  return (
    <figure className="space-y-2">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-2">
        <span className="font-semibold">오행 분포</span>
        <span className="text-xs text-muted-foreground">
          천간·지지 {total}글자 기준, 지장간 제외
        </span>
      </figcaption>
      <ul className="space-y-1.5">
        {counts.map((item) => (
          <ElementBarRow key={item.element} item={item} total={total} />
        ))}
      </ul>
    </figure>
  );
}
