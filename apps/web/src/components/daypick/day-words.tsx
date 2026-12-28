import type { DaypickPoint, InterpretationMode, PickedDay } from '@yeoksul/engine';
import { DAY_GROUPS } from '@yeoksul/knowledge';

import { EvidenceList } from '@/components/saju/interpretation-topic';
import {
  daypickEvidenceOf,
  groupPoint,
  sonlessPoint,
  wordPoints,
} from '@/features/daypick/daypick-view';

/** 말마다의 뜻 (접어 둠) */
function WordList({ words }: { words: readonly DaypickPoint[] }) {
  return (
    <details className="text-sm leading-relaxed" data-day-words>
      <summary className="cursor-pointer text-muted-foreground">까닭의 뜻</summary>
      <dl className="space-y-2 pt-2">
        {words.map((word) => (
          <div key={word.cardId}>
            <dt className="font-semibold">{word.title}</dt>
            <dd>{word.text}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

/** 그달에 나온 말의 뜻과 근거 */
export function DayWords(props: {
  days: readonly PickedDay[];
  mode: InterpretationMode;
  showSonless: boolean;
}) {
  const { days, mode, showSonless } = props;
  const words = [...(showSonless ? [sonlessPoint(mode)] : []), ...wordPoints(days, mode)];
  const groups = DAY_GROUPS.map((group) => groupPoint(group, mode));
  const evidence = daypickEvidenceOf([...groups, ...words]);
  return (
    <div className="space-y-3">
      <WordList words={words} />
      <details className="text-xs" data-evidence>
        <summary className="cursor-pointer text-muted-foreground">근거 보기</summary>
        <div className="pt-1.5">
          <EvidenceList cards={evidence} showIds={mode === 'expert'} />
        </div>
      </details>
    </div>
  );
}
