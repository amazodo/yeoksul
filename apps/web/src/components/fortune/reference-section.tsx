import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import type {
  ReferenceCard,
  ReferenceContent,
  ReferenceNote,
} from '@/features/fortune/reference-view';
import { GRADE_SCALE_NOTE } from '@/features/fortune/fortune-view';
import { FEATURES } from '@/lib/feature-flags';
import { cn } from '@/lib/utils';

/** 점수의 단서와 셈한 내역 */
function ScoreBasis({ basis, parts }: { basis: string; parts: readonly string[] }) {
  return (
    <div className="space-y-1" data-score-basis>
      <h3 className="font-semibold">점수는 이렇게 셈했어요</h3>
      <p>{basis}</p>
      <ul className="list-disc space-y-1 pl-5" data-score-parts>
        {[...parts, GRADE_SCALE_NOTE].map((part) => (
          <li key={part}>{part}</li>
        ))}
      </ul>
    </div>
  );
}

/** 설명 하나 */
function NoteItem({ note }: { note: ReferenceNote }) {
  return (
    <div className="space-y-1">
      <h3 className="font-semibold">{note.title}</h3>
      <p>{note.text}</p>
    </div>
  );
}

/** 근거 목록 */
function CardList({ cards, showIds }: { cards: readonly ReferenceCard[]; showIds: boolean }) {
  return (
    <ul className="space-y-2" aria-label="근거 카드">
      {cards.map((card) => (
        <li key={card.id} className="break-words" data-evidence-card={card.id}>
          <span className="font-semibold">{card.title}</span>
          {showIds && <span className="ml-1 font-mono text-muted-foreground">{card.id}</span>}
          <span className="block">{card.statement}</span>
          <span className="block text-muted-foreground">근거: {card.citations}</span>
        </li>
      ))}
    </ul>
  );
}

/** 맨 아래 '참고' 칸: 근거·출처·셈법을 여기에만 적는다 (접어 둠, T15.5). 지금은 통째로 숨겨 둔다 (T17.1) */
export function ReferenceSection(props: { content: ReferenceContent; showIds: boolean }) {
  const { basis, parts, notes, cards } = props.content;
  if (!FEATURES.evidence) return null;
  return (
    <details
      className="border-t border-primary/30 pt-5 text-xs leading-relaxed md:text-sm"
      data-reference
    >
      <summary className="cursor-pointer">
        <h2 className={cn(PAGE_TITLE_CLASS, 'inline')}>참고 (근거와 셈법)</h2>
      </summary>
      <div className="max-w-3xl space-y-4 pt-4">
        {basis !== null && <ScoreBasis basis={basis} parts={parts} />}
        {notes.map((note) => (
          <NoteItem key={note.title} note={note} />
        ))}
        {cards.length > 0 && (
          <div className="space-y-1">
            <h3 className="font-semibold">풀이마다의 근거</h3>
            <CardList cards={cards} showIds={props.showIds} />
          </div>
        )}
      </div>
    </details>
  );
}
