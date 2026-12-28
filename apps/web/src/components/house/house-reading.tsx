import type { HousePoint } from '@yeoksul/engine';

import { EvidenceList } from '@/components/saju/interpretation-topic';
import {
  houseEvidenceOf,
  houseNotesOf,
  houseReadingOf,
  type HouseAnswers,
} from '@/features/house/house-view';
import type { ViewMode } from '@/stores/view-mode-store';

/** 점 하나의 풀이와 해 볼 일 */
function PointItem({ point }: { point: HousePoint }) {
  return (
    <li className="space-y-1.5" data-house-point={point.cardId}>
      <h3 className="font-semibold">{point.title}</h3>
      <p>{point.text}</p>
      {point.remedy !== null && (
        <p className="border-l-2 pl-3" data-remedy>
          <span className="font-semibold">해 볼 일</span> {point.remedy}
        </p>
      )}
    </li>
  );
}

/** 점 묶음. 없으면 그리지 않는다 */
function PointList(props: { titleId: string; title: string; points: readonly HousePoint[] }) {
  if (props.points.length === 0) return null;
  return (
    <section aria-labelledby={props.titleId} className="space-y-3">
      <h2 id={props.titleId} className="text-base font-semibold">
        {props.title}
      </h2>
      <ul className="space-y-4">
        {props.points.map((point) => (
          <PointItem key={point.cardId} point={point} />
        ))}
      </ul>
    </section>
  );
}

/** 고른 답의 풀이와 근거 (FR-HS-02~04) */
export function HouseReadingView({ answers, mode }: { answers: HouseAnswers; mode: ViewMode }) {
  const { empty, full } = houseReadingOf(answers, mode);
  const notes = houseNotesOf(mode);
  const found = empty.length + full.length > 0;
  return (
    <div className="space-y-6 text-sm leading-relaxed" aria-live="polite" data-house-reading>
      {!found && (
        <p className="rounded-md border p-4">
          아직 꼽을 점이 없어요. 위에서 우리 집에 맞는 답을 골라 보세요.
        </p>
      )}
      <PointList titleId="house-empty-title" title="손볼 곳 (빈 점)" points={empty} />
      <PointList titleId="house-full-title" title="찬 점" points={full} />
      {notes.map((note) => (
        <p key={note.cardId} data-house-point={note.cardId}>
          {note.text}
        </p>
      ))}
      <details>
        <summary className="cursor-pointer text-muted-foreground">근거 보기</summary>
        <div className="pt-2">
          <EvidenceList
            cards={houseEvidenceOf([...empty, ...full, ...notes])}
            showIds={mode === 'expert'}
          />
        </div>
      </details>
    </div>
  );
}
