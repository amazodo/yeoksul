import { lineLabel } from '@/features/iching/iching-view';
import { cn } from '@/lib/utils';

/** 그림에 그릴 효 */
export interface FigureLine {
  readonly yang: boolean;
  readonly changing: boolean;
}

/** 줄의 모양: 변하는 줄은 속을 비운다 (T16.3) */
export function barClassOf(isChanging: boolean): string {
  return isChanging ? 'border-2 border-primary bg-card' : 'bg-primary';
}

/** 효 하나: 양은 이은 줄, 음은 끊은 줄 */
function LineBar({ line }: { line: FigureLine }) {
  const bar = cn('h-3 flex-1 md:h-4', barClassOf(line.changing));
  return (
    <span className="flex w-28 gap-3 md:w-36 md:gap-4">
      <span className={bar} />
      {!line.yang && <span className={bar} />}
    </span>
  );
}

/** 괘 그림. 효는 아래에서 위로 쌓이므로 거꾸로 그린다 */
export function HexagramFigure({ lines, name }: { lines: readonly FigureLine[]; name: string }) {
  const label = `${name}, 아래부터 ${lines.map(lineLabel).join(' / ')}`;
  return (
    <span
      role="img"
      aria-label={label}
      className="flex flex-col-reverse gap-2 md:gap-2.5"
      data-hexagram
    >
      {lines.map((line, index) => (
        // 효는 자리로만 구분한다
        <LineBar key={index} line={line} />
      ))}
    </span>
  );
}
