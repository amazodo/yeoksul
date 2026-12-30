'use client';

import { BRANCHES, STEMS } from '@yeoksul/knowledge';
import type { ReactNode } from 'react';

import { DIAL_CENTER, DIAL_SIZE, marksOf, ringTurn } from '@/features/home/ganji-dial';
import { useToday } from '@/features/home/use-today';
import { cn } from '@/lib/utils';
import { useViewModeStore } from '@/stores/view-mode-store';

const STEM_MARKS = marksOf(STEMS);
const BRANCH_MARKS = marksOf(BRANCHES);

/** 글자 고리 하나의 속성 */
interface RingProps {
  readonly marks: typeof STEM_MARKS;
  /** 오늘의 글자 차례 (아직 모르면 null) */
  readonly today: number | null;
  /** 글자의 밑줄 높이와 크기 (그림 좌표) */
  readonly baseline: number;
  readonly size: number;
}

/** 글자 고리. 오늘의 글자가 맨 위 창에 오도록 돈다 */
function Ring({ marks, today, baseline, size }: RingProps) {
  const turn = today === null ? 0 : ringTurn(today, marks.length);
  return (
    <svg
      viewBox={`0 0 ${String(DIAL_SIZE)} ${String(DIAL_SIZE)}`}
      style={{ transform: `rotate(${String(turn)}deg)` }}
      className="absolute inset-0 size-full font-display font-bold transition-transform duration-[1800ms] ease-settle motion-reduce:transition-none"
    >
      {marks.map(({ char, angle }, index) => (
        <text
          key={char}
          x={DIAL_CENTER}
          y={baseline}
          fontSize={size}
          textAnchor="middle"
          transform={`rotate(${String(angle)} ${String(DIAL_CENTER)} ${String(DIAL_CENTER)})`}
          className={cn(
            'transition-[fill] duration-1000',
            index === today ? 'fill-band-foreground' : 'fill-gold',
          )}
        >
          {char}
        </text>
      ))}
    </svg>
  );
}

/** 고리마다 글자 자리 */
const BRANCH_RING = { baseline: 73, size: 42 } as const;
const STEM_RING = { baseline: 131, size: 36 } as const;

/**
 * 첫 화면의 윤도 (T16.1): 화면을 열면 천간과 지지 고리가 한 번 돌아 오늘의 일진에 멈춘다.
 * 그림은 장식이라 화면 읽기에서 빼고, 오늘의 일진은 글로 따로 적는다 (휴대폰에서는 화면 읽기에만).
 */
export function GanjiDial({ plate, className }: { plate: ReactNode; className?: string }) {
  const today = useToday();
  const isEasy = useViewModeStore((state) => state.mode) === 'easy';
  return (
    <div className={cn('pointer-events-none aspect-square', className)}>
      <div aria-hidden="true" data-testid="ganji-dial" className="absolute inset-0">
        {plate}
        <Ring marks={BRANCH_MARKS} today={today?.branchIndex ?? null} {...BRANCH_RING} />
        <Ring marks={STEM_MARKS} today={today?.stemIndex ?? null} {...STEM_RING} />
      </div>
      {today !== null && (
        <p className="sr-only md:not-sr-only md:absolute md:inset-x-0 md:top-[35.5%] md:text-center md:text-sm md:text-band-muted">
          오늘 {today.dateLabel}은{' '}
          <span className="md:mt-0.5 md:block md:font-display md:text-3xl md:font-bold md:text-band-foreground">
            {isEasy ? `${today.animal}의 날` : `${today.korean}일`}
          </span>
        </p>
      )}
    </div>
  );
}
