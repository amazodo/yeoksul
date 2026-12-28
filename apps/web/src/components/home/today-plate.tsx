'use client';

import { useToday } from '@/features/home/use-today';

/** 날 고르기 그림: 오늘의 일력 한 장 (날짜와 일진). 이어받기 전에는 빈 종이로 자리만 잡는다 */
export function TodayPlate() {
  const today = useToday();
  return (
    <p className="flex size-24 shrink-0 flex-col items-center border-2 border-primary bg-card text-center text-primary sm:size-28">
      <span className="w-full bg-seal py-0.5 text-xs text-primary-foreground sm:py-1">
        오늘<span className="sr-only">은 </span>
      </span>
      {today !== null && (
        <>
          <span className="mt-1.5 text-xs">{today.dateLabel}</span>
          <span className="font-display text-2xl leading-tight font-bold sm:text-3xl">
            {today.korean}일
          </span>
          <span className="font-display text-sm font-bold">
            {today.ganji.stem}
            {today.ganji.branch}
          </span>
        </>
      )}
    </p>
  );
}
