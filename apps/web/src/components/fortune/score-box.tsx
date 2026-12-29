import type { FortuneGrade, FortuneScore } from '@yeoksul/engine';
import type { ReactNode } from 'react';

import { SECTION_TITLE_CLASS } from '@/components/layout/screen-section';
import { GRADE_LABELS, GRADE_NOTES, SCORE_CLUE } from '@/features/fortune/fortune-view';
import { GRADE_SEGMENTS } from '@/features/fortune/grade-scale';
import { cn } from '@/lib/utils';

/** 점수 칸에 보일 것 */
interface ScoreBoxProps {
  readonly titleId: string;
  /** '이번 점의 점수' */
  readonly title: string;
  /** 점수를 매긴 것의 이름 (작명의 이름처럼 화면마다 다른 글). 제목 글꼴에 없는 글자라 제목 아래에 따로 적는다 */
  readonly subject?: string;
  readonly result: FortuneScore;
  /** 등급의 풀이. 없으면 공통 문장 */
  readonly note?: string;
  /** 등급의 풀이 아래에 더 적을 것 (이름의 좋은 점과 아쉬운 점, T18.8) */
  readonly children?: ReactNode;
}

/** 0점부터 100점까지의 눈금과 이번 점수의 자리. 숫자와 등급은 위에 글로 있어 화면 읽기에서는 뺀다 */
function GradeScale({ score, current }: { score: number; current: FortuneGrade }) {
  return (
    <div aria-hidden="true" className="relative pt-2.5">
      <span
        className="absolute top-0 size-0 -translate-x-1/2 border-x-[6px] border-t-[8px] border-x-transparent border-t-primary"
        style={{ left: `${String(score)}%` }}
      />
      <div className="flex gap-px">
        {GRADE_SEGMENTS.map(({ grade, width }) => (
          <span
            key={grade}
            className={cn(
              'min-w-0 py-1 text-center text-[11px] leading-tight whitespace-nowrap',
              grade === current
                ? 'bg-primary font-semibold text-primary-foreground'
                : 'bg-secondary text-muted-foreground',
            )}
            style={{ flex: `${String(width)} 1 0%` }}
          >
            {GRADE_LABELS[grade]}
          </span>
        ))}
      </div>
    </div>
  );
}

/** 크게 쓴 점수와 등급 */
function BigScore({ score, grade }: FortuneScore) {
  return (
    <p className="flex items-baseline gap-3 font-display font-bold text-primary">
      <span className="text-2xl">
        <span className="text-6xl leading-none md:text-7xl">{score}</span>점
      </span>
      <span className="text-2xl md:text-3xl">{GRADE_LABELS[grade]}</span>
    </p>
  );
}

/** 점수와 등급. 옛 책에 없는 점수라 단서를 바로 아래에 붙이고, 셈법은 맨 아래 참고에 적는다 (T12.5) */
export function ScoreBox(props: ScoreBoxProps) {
  const { titleId, title, subject, result, note, children } = props;
  const { score, grade } = result;
  return (
    <section
      aria-labelledby={titleId}
      className="border-t-2 border-primary pt-5 md:grid md:grid-cols-[13rem_minmax(0,1fr)] md:gap-x-12 md:pt-8"
      data-fortune-score={score}
      data-fortune-grade={grade}
    >
      <div className="space-y-1">
        <h2 id={titleId} className={SECTION_TITLE_CLASS}>
          {title}
        </h2>
        {subject !== undefined && <p className="font-hanja text-lg">{subject}</p>}
      </div>
      <div className="mt-3 grid gap-4 md:mt-0 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-x-12">
        <BigScore score={score} grade={grade} />
        <div className="max-w-xl space-y-3 leading-relaxed">
          <GradeScale score={score} current={grade} />
          <p>{note ?? GRADE_NOTES[grade]}</p>
          {children}
          <p className="text-xs text-muted-foreground" data-score-clue>
            {SCORE_CLUE}
          </p>
        </div>
      </div>
    </section>
  );
}
