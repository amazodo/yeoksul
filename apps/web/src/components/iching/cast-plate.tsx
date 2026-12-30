import { castLineOf, COIN_COUNT, type Cast } from '@yeoksul/engine';
import { LINE_COUNT } from '@yeoksul/knowledge';

import { hexagramTitle, lineLabel } from '@/features/iching/iching-view';
import { cn } from '@/lib/utils';
import type { ViewMode } from '@/stores/view-mode-store';

import type { Throws } from './coin-throws';
import { barClassOf } from './hexagram-figure';

/** 아래에서부터 센 줄의 이름 */
const LINE_NAMES = ['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째'] as const;

/** 동전의 앞뒤. 아직 던지지 않았으면 blank */
type CoinSide = 'front' | 'back' | 'blank';
const SIDE_LABELS: Readonly<Record<CoinSide, string>> = { front: '앞', back: '뒤', blank: '' };

/** 엽전의 안쪽: 테두리 줄, 네모난 구멍, 앞면이면 글자 자리 넷 */
function CoinFace({ isFront }: { isFront: boolean }) {
  return (
    <g className={isFront ? 'stroke-card' : undefined}>
      <circle cx="24" cy="24" r="18.5" strokeWidth="1" />
      <rect x="18" y="18" width="12" height="12" strokeWidth="1.5" className="fill-card" />
      {isFront && <path d="M24 8.5V15M24 33V39.5M8.5 24H15M33 24H39.5" strokeWidth="3" />}
    </g>
  );
}

/** 엽전 한 닢. 앞면은 색을 채우고, 던지기 전에는 흐린 점선으로 둔다 */
function Coin({ side }: { side: CoinSide }) {
  const isBlank = side === 'blank';
  const isFront = side === 'front';
  return (
    <span className="flex flex-col items-center gap-1">
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        className={cn(
          'size-14 text-primary sm:size-16',
          isBlank ? 'opacity-35' : 'animate-coin motion-reduce:animate-none',
        )}
        stroke="currentColor"
        fill="none"
      >
        <circle
          {...{ cx: 24, cy: 24, r: 22 }}
          strokeWidth="2"
          strokeDasharray={isBlank ? '3 3' : undefined}
          className={isFront ? 'fill-primary' : 'fill-card'}
        />
        <CoinFace isFront={isFront} />
      </svg>
      <span className="h-4 text-xs text-muted-foreground">{SIDE_LABELS[side]}</span>
    </span>
  );
}

/** 마지막으로 던진 동전 세 닢 */
export function CoinTray({ throws }: { throws: Throws }) {
  const done = throws.filter((heads) => heads !== null);
  const last = done.at(-1);
  const sideOf = (index: number): CoinSide => {
    if (last === undefined) return 'blank';
    return index < last ? 'front' : 'back';
  };
  return (
    <div className="flex justify-center gap-4 py-2 sm:gap-6">
      {Array.from({ length: COIN_COUNT }, (_, index) => (
        // 던질 때마다 새로 그려 다시 돌게 한다
        <Coin key={`${String(done.length)}-${String(index)}`} side={sideOf(index)} />
      ))}
    </div>
  );
}

/** 괘의 한 줄 자리. 아직 던지지 않았으면 점선 */
function LineSlot({ heads, name }: { heads: number | null; name: string }) {
  const line = heads === null ? null : castLineOf(heads);
  const bar = cn('h-full flex-1', barClassOf(line?.changing === true));
  return (
    <span className="flex items-center gap-3">
      <span className="w-10 shrink-0 text-right text-xs text-muted-foreground">{name}</span>
      <span className="flex h-4 flex-1 items-center sm:h-6">
        {line === null ? (
          <span className="w-full border-t border-dashed border-primary/50" />
        ) : (
          <span className="flex h-full w-full origin-left animate-line gap-[12%] motion-reduce:animate-none">
            <span className={bar} />
            {!line.yang && <span className={bar} />}
          </span>
        )}
      </span>
      <span className="w-7 shrink-0 text-xs text-muted-foreground">
        {line?.changing === true ? '변함' : ''}
      </span>
    </span>
  );
}

/** 화면 읽기에 들려줄 지금까지의 괘 */
function castLabelOf(throws: Throws): string {
  const lines = throws
    .filter((heads) => heads !== null)
    .map((heads) => lineLabel(castLineOf(heads)));
  return lines.length === 0 ? '아직 비어 있는 여섯 줄' : `아래부터 쌓인 줄: ${lines.join(' / ')}`;
}

/** 괘의 이름과 변한 괘. 아직이면 몇 줄이 쌓였는지 */
function CastCaption(props: { count: number; cast: Cast | null; mode: ViewMode }) {
  const { count, cast, mode } = props;
  if (cast === null) {
    return (
      <span className="text-muted-foreground">
        {LINE_COUNT}줄 가운데 {count}줄이 쌓였어요
      </span>
    );
  }
  return (
    <>
      <span className="block text-lg font-semibold">{hexagramTitle(cast.original, mode)}</span>
      <span className="text-muted-foreground">
        {cast.changed === null
          ? '변하는 줄이 없어요'
          : `변하면 ${hexagramTitle(cast.changed, mode)}`}
      </span>
    </>
  );
}

/** 던질 때마다 아래에서부터 한 줄씩 쌓이는 괘 (T16.3). 다 쌓이면 괘의 이름이 나온다 */
export function CastPlate(props: { throws: Throws; cast: Cast | null; mode: ViewMode }) {
  const { throws, cast, mode } = props;
  const count = throws.filter((heads) => heads !== null).length;
  return (
    <div className="flex h-full flex-col justify-center gap-6 md:gap-9">
      <span
        role="img"
        aria-label={castLabelOf(throws)}
        className="mx-auto flex w-full max-w-sm flex-col-reverse gap-3 sm:gap-4"
      >
        {LINE_NAMES.map((name, index) => (
          <LineSlot key={name} name={name} heads={throws[index] ?? null} />
        ))}
      </span>
      <p className="text-center text-sm leading-relaxed" data-cast-progress={count}>
        <CastCaption count={count} cast={cast} mode={mode} />
      </p>
    </div>
  );
}
