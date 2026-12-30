import type { PlacedPalace, PlacedStar, ZiweiChart } from '@yeoksul/engine';

import { BandStage } from '@/components/layout/screen-band';
import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import {
  BRANCH_CELLS,
  bureauLabel,
  palaceLabelOf,
  TRANSFORM_MARKS,
  ziweiBirthLabel,
} from '@/features/ziwei/ziwei-view';
import type { DecadeLine } from '@/features/ziwei/ziwei-limits-view';
import { cn } from '@/lib/utils';
import type { ViewMode } from '@/stores/view-mode-store';

/** 별 이름 하나. 전문가 모드는 사화가 붙으면 한 글자로 표시하고, 쉬운 모드는 별의 성격을 적는다 */
function StarName({ item, mode }: { item: PlacedStar; mode: ViewMode }) {
  const { star, transform } = item;
  return (
    <li
      className={
        star.kind === 'major'
          ? cn('text-base font-bold md:text-xl', mode === 'expert' && 'font-display')
          : 'text-xs md:text-sm'
      }
      data-star={star.id}
      data-transform={transform ?? undefined}
    >
      {mode === 'expert' ? star.korean : star.plain}
      {mode === 'expert' && transform !== null && (
        <span className="ml-0.5 border border-current px-0.5 align-[0.1em] font-sans text-xs font-normal">
          {TRANSFORM_MARKS[transform]}
        </span>
      )}
    </li>
  );
}

/** 그 자리에 머무는 열 해의 나이 (T14.6) */
function CellAges({ decade: { ages, isNow } }: { decade: DecadeLine }) {
  return (
    <span
      className={cn('inline-block pl-1 tabular-nums', isNow && 'font-bold underline')}
      data-cell-ages
    >
      {ages}
    </span>
  );
}

/** 자리의 이름. 전문가 모드는 신궁을 함께 적는다 */
function PalaceName({ item: { palace, isBody }, mode }: { item: PlacedPalace; mode: ViewMode }) {
  return (
    <p className="text-xs font-semibold md:text-sm">
      {palaceLabelOf(palace, mode)}
      {mode === 'expert' && isBody && (
        <span className="inline-block font-normal">&nbsp;· 신궁</span>
      )}
    </p>
  );
}

/** 궁 하나의 칸 */
function PalaceCell(props: { item: PlacedPalace; mode: ViewMode; decade: DecadeLine | undefined }) {
  const { item, mode, decade } = props;
  const { palace, stem, branch, stars } = item;
  const isLife = palace.id === 'ming';
  return (
    <li
      className={cn(
        'flex min-w-0 flex-col gap-1 border border-gold/40 p-1.5 md:gap-2 md:p-3.5',
        BRANCH_CELLS[branch],
        isLife && 'bg-gold text-band',
      )}
      data-palace={palace.id}
      data-branch={branch}
    >
      <PalaceName item={item} mode={mode} />
      <ul className="flex flex-wrap items-baseline gap-x-1.5 leading-snug md:gap-x-2.5">
        {stars.map((star) => (
          <StarName key={star.star.id} item={star} mode={mode} />
        ))}
      </ul>
      <p className="mt-auto text-xs md:text-sm">
        {mode === 'expert' && `${stem}${branch}`}
        {decade !== undefined && <CellAges decade={decade} />}
      </p>
    </li>
  );
}

/** 가운데에 놓은 북두칠성 ('두수'가 북두의 별이다) */
const DIPPER = '4,14 14,7 23,10 32,17 33,30 48,35 53,22';
const DIPPER_BOX = '0 0 57 40';

/** 북두칠성 그림. 장식이라 화면 읽기에서는 뺀다 */
function Dipper() {
  return (
    <svg viewBox={DIPPER_BOX} aria-hidden="true" className="w-16 md:mb-3 md:w-44">
      <polyline points={DIPPER} className="fill-none stroke-gold/60" strokeWidth="0.5" />
      {DIPPER.split(' ').map((point) => {
        const [x, y] = point.split(',');
        return <circle key={point} cx={x} cy={y} r="1.4" className="fill-gold" />;
      })}
    </svg>
  );
}

/** 명반의 가운데: 태어난 때와 별을 놓는 틀 */
function ChartCenter({ chart, mode }: { chart: ZiweiChart; mode: ViewMode }) {
  return (
    <div className="absolute inset-1/4 flex flex-col items-center justify-center gap-1 p-2 text-center text-xs md:text-base">
      <Dipper />
      <p data-ziwei-birth>{ziweiBirthLabel(chart, mode)}</p>
      {mode === 'expert' && (
        <p className="text-sm font-semibold text-gold md:text-lg" data-ziwei-bureau>
          {bureauLabel(chart.bureau, mode)}
        </p>
      )}
    </div>
  );
}

/** 그림 읽는 법 */
const CHART_GUIDES: Readonly<Record<ViewMode, string>> = {
  easy: '금색으로 채운 자리가 나예요. 자리마다 적힌 말은 그 자리에 놓인 별의 성격이고, 큰 글자일수록 힘이 큰 별이에요. 아래의 나이는 그 자리가 이끄는 열 해예요.',
  expert:
    '금색으로 채운 자리가 나를 보는 명궁이에요. 록·권·과·기는 태어난 해가 별에 붙인 네 가지 변화예요. 가운데의 이름은 별을 놓는 틀이고, 칸 아래의 나이는 그 자리에 머무는 열 해예요.',
};

/** 열두 자리 그림의 속성 */
interface PalaceChartProps {
  readonly chart: ZiweiChart;
  readonly mode: ViewMode;
  /** 열 해마다의 차례. 오늘을 모르면 비어 있다 */
  readonly decades: readonly DecadeLine[];
}

/**
 * 열두 자리 그림 (FR-ZW-03). 읽는 차례는 명궁부터이고, 자리는 지지로 정한다.
 * 밤하늘처럼 남색 판에 금색 줄로 긋고, 나를 보는 명궁만 금색으로 채운다 (T16.5)
 */
export function PalaceChart({ chart, mode, decades }: PalaceChartProps) {
  return (
    <section aria-labelledby="ziwei-chart-title" className="text-band-foreground">
      <BandStage className="space-y-3">
        <h2 id="ziwei-chart-title" className={cn(PAGE_TITLE_CLASS, 'text-band-foreground')}>
          열두 자리
        </h2>
        <div className="border-[3px] border-gold/70 p-[3px]">
          <div className="relative border border-gold/70" data-ziwei-chart>
            <ol className="grid grid-cols-4 grid-rows-4 md:min-h-[36rem]">
              {chart.palaces.map((item) => (
                <PalaceCell
                  key={item.palace.id}
                  item={item}
                  mode={mode}
                  decade={decades.find(({ palace }) => palace === item.palace.id)}
                />
              ))}
            </ol>
            <ChartCenter chart={chart} mode={mode} />
          </div>
        </div>
        <p className="text-sm leading-relaxed text-band-muted">{CHART_GUIDES[mode]}</p>
      </BandStage>
    </section>
  );
}
