import { lineLabel } from '@/features/iching/iching-view';
import { cn } from '@/lib/utils';

/** 그림에 그릴 효 */
export interface FigureLine {
  readonly yang: boolean;
  readonly changing: boolean;
}

/** 효 하나: 양은 이은 줄, 음은 끊은 줄. 변하는 효는 옆에 점을 찍는다 */
function LineBar({ line }: { line: FigureLine }) {
  const bar = cn('h-2.5 rounded-sm', line.changing ? 'bg-primary' : 'bg-foreground/70');
  return (
    <span className="flex items-center gap-2">
      <span className="flex w-24 gap-2">
        <span className={cn(bar, 'flex-1')} />
        {!line.yang && <span className={cn(bar, 'flex-1')} />}
      </span>
      <span className="w-2 text-xs leading-none">{line.changing ? '•' : ''}</span>
    </span>
  );
}

/** 괘 그림. 효는 아래에서 위로 쌓이므로 거꾸로 그린다 */
export function HexagramFigure({ lines, name }: { lines: readonly FigureLine[]; name: string }) {
  const label = `${name}, 아래부터 ${lines.map(lineLabel).join(' / ')}`;
  return (
    <span role="img" aria-label={label} className="flex flex-col-reverse gap-1.5" data-hexagram>
      {lines.map((line, index) => (
        // 효는 자리로만 구분한다
        <LineBar key={index} line={line} />
      ))}
    </span>
  );
}
