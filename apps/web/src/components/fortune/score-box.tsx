import type { FortuneScore } from '@yeoksul/engine';

import { GRADE_LABELS, GRADE_NOTES, SCORE_CLUE } from '@/features/fortune/fortune-view';

/** 점수 칸에 보일 것 */
interface ScoreBoxProps {
  readonly titleId: string;
  /** '이번 점의 점수' */
  readonly title: string;
  readonly result: FortuneScore;
  /** 등급의 풀이. 없으면 공통 문장 */
  readonly note?: string;
}

/** 점수와 등급. 옛 책에 없는 점수라 단서를 바로 아래에 붙이고, 셈법은 맨 아래 참고에 적는다 (T12.5) */
export function ScoreBox({ titleId, title, result, note }: ScoreBoxProps) {
  const { score, grade } = result;
  return (
    <section
      aria-labelledby={titleId}
      className="space-y-2 rounded-md border p-4 text-sm leading-relaxed"
      data-fortune-score={score}
      data-fortune-grade={grade}
    >
      <h2 id={titleId} className="font-semibold">
        {title}
      </h2>
      <p className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold">{score}점</span>
        <span className="text-lg font-semibold">{GRADE_LABELS[grade]}</span>
      </p>
      <p>{note ?? GRADE_NOTES[grade]}</p>
      <p className="text-xs text-muted-foreground" data-score-clue>
        {SCORE_CLUE}
      </p>
    </section>
  );
}
