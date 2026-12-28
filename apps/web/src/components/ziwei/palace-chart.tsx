import type { PlacedPalace, PlacedStar, ZiweiChart } from '@yeoksul/engine';

import {
  BRANCH_CELLS,
  bureauLabel,
  ganjiReading,
  TRANSFORM_MARKS,
  ziweiBirthLabel,
} from '@/features/ziwei/ziwei-view';
import { cn } from '@/lib/utils';
import type { ViewMode } from '@/stores/view-mode-store';

/** 별 이름 하나. 사화가 붙으면 한 글자로 표시한다 */
function StarName({ item }: { item: PlacedStar }) {
  const { star, transform } = item;
  return (
    <li
      className={star.kind === 'major' ? 'text-sm font-semibold' : 'text-xs text-muted-foreground'}
      data-star={star.id}
      data-transform={transform ?? undefined}
    >
      {star.korean}
      {transform !== null && (
        <span className="ml-0.5 rounded-sm border px-0.5 text-xs font-normal text-foreground">
          {TRANSFORM_MARKS[transform]}
        </span>
      )}
    </li>
  );
}

/** 궁 하나의 칸 */
function PalaceCell({ item, mode }: { item: PlacedPalace; mode: ViewMode }) {
  const { palace, stem, branch, isBody, stars } = item;
  const isLife = palace.id === 'ming';
  return (
    <li
      className={cn(
        'flex min-w-0 flex-col gap-1 border p-1.5',
        BRANCH_CELLS[branch],
        isLife && 'bg-muted',
      )}
      data-palace={palace.id}
      data-branch={branch}
    >
      <p className="text-xs font-semibold">
        {palace.korean}
        {isBody && <span className="inline-block font-normal">&nbsp;· 신궁</span>}
      </p>
      <ul className="flex flex-wrap gap-x-1.5 leading-snug">
        {stars.map((star) => (
          <StarName key={star.star.id} item={star} />
        ))}
      </ul>
      <p className="mt-auto text-xs text-muted-foreground">
        {mode === 'expert' ? `${stem}${branch}` : ganjiReading(branch)}
      </p>
    </li>
  );
}

/** 열두 자리 그림 (FR-ZW-03). 읽는 차례는 명궁부터이고, 자리는 지지로 정한다 */
export function PalaceChart({ chart, mode }: { chart: ZiweiChart; mode: ViewMode }) {
  return (
    <section aria-labelledby="ziwei-chart-title" className="space-y-2">
      <h2 id="ziwei-chart-title" className="font-semibold">
        열두 자리
      </h2>
      <div className="relative" data-ziwei-chart>
        <ol className="grid grid-cols-4 grid-rows-4">
          {chart.palaces.map((item) => (
            <PalaceCell key={item.palace.id} item={item} mode={mode} />
          ))}
        </ol>
        <div className="absolute inset-1/4 flex flex-col items-center justify-center gap-1 p-2 text-center text-xs">
          <p data-ziwei-birth>{ziweiBirthLabel(chart)}</p>
          <p className="text-sm font-semibold" data-ziwei-bureau>
            {bureauLabel(chart.bureau, mode)}
          </p>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        록·권·과·기는 태어난 해가 별에 붙인 네 가지 변화예요. 가운데의 이름은 별을 놓는 틀이에요.
      </p>
    </section>
  );
}
