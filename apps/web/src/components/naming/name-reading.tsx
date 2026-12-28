import type { NameComparison, NameSound } from '@yeoksul/engine';
import { Fragment } from 'react';

import { ELEMENT_CELL_CLASS } from '@/components/saju/element-style';
import { EvidenceList } from '@/components/saju/interpretation-topic';
import { namePointsOf, namingEvidenceOf, RELATION_WORDS } from '@/features/naming/naming-view';
import { elementLabel } from '@/features/saju/labels';
import { cn } from '@/lib/utils';
import type { ViewMode } from '@/stores/view-mode-store';

/** 글자 하나의 첫소리와 오행 */
function SoundCell({ sound }: { sound: NameSound }) {
  return (
    <span
      className={cn(
        'flex min-w-14 flex-col items-center rounded-md px-2 py-1.5',
        ELEMENT_CELL_CLASS[sound.element],
      )}
      data-sound={sound.element}
    >
      <span className="text-2xl leading-tight font-semibold">{sound.syllable}</span>
      <span className="text-xs">첫소리 {sound.initial}</span>
      <span className="text-xs">{elementLabel(sound.element)}</span>
    </span>
  );
}

/** 글자마다의 오행과 이웃한 소리의 사이 (FR-NM-01·03) */
export function NameSounds({ comparison }: { comparison: NameComparison }) {
  const { sounds, relations } = comparison;
  return (
    <section aria-labelledby="name-sounds-title" className="space-y-2">
      <h2 id="name-sounds-title" className="font-semibold">
        소리와 오행
      </h2>
      <p className="flex flex-wrap items-center gap-2" data-name-sounds>
        {sounds.map((sound, index) => {
          const relation = relations[index - 1];
          return (
            // 같은 글자가 두 번 나올 수 있어 자리로 구분한다
            <Fragment key={`${String(index)}-${sound.syllable}`}>
              {relation !== undefined && (
                <span className="w-9 text-center text-xs leading-snug break-keep text-muted-foreground">
                  {RELATION_WORDS[relation]}
                </span>
              )}
              <SoundCell sound={sound} />
            </Fragment>
          );
        })}
      </p>
    </section>
  );
}

/** 근거 카드. 쉬운 모드는 접어 둔다 */
function Evidence({ cardIds, mode }: { cardIds: readonly string[]; mode: ViewMode }) {
  const isExpert = mode === 'expert';
  return (
    <details className="text-xs" data-evidence open={isExpert}>
      <summary className="cursor-pointer text-muted-foreground">근거 보기</summary>
      <div className="pt-1.5">
        <EvidenceList cards={namingEvidenceOf(cardIds)} showIds={isExpert} />
      </div>
    </details>
  );
}

/** 이름 풀이 문장 (FR-NM-03·04) */
export function NamePoints(props: { comparison: NameComparison; mode: ViewMode }) {
  const points = namePointsOf(props.comparison, props.mode);
  return (
    <section aria-labelledby="name-reading-title" className="space-y-2">
      <h2 id="name-reading-title" className="font-semibold">
        풀이
      </h2>
      <ul className="space-y-3">
        {points.map((point) => (
          <li
            key={point.cardId}
            className="space-y-1.5 text-sm leading-relaxed"
            data-name-point={point.cardId}
          >
            {point.note !== null && <p className="text-xs font-semibold">{point.note}</p>}
            <p>{point.text}</p>
            {point.remedy !== null && (
              <p className="border-l-2 pl-3" data-remedy>
                <span className="font-semibold">참고할 점</span> {point.remedy}
              </p>
            )}
          </li>
        ))}
      </ul>
      <Evidence key={props.mode} cardIds={points.map((point) => point.cardId)} mode={props.mode} />
    </section>
  );
}
