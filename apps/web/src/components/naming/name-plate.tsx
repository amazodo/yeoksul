import type { NameComparison, NameSound } from '@yeoksul/engine';
import { Fragment } from 'react';

import { BookFrame } from '@/components/layout/book-spread';
import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import { ELEMENT_CELL_CLASS } from '@/components/saju/element-style';
import type { HanjaChoice } from '@/features/naming/name-letters';
import { RELATION_WORDS } from '@/features/naming/naming-view';
import { elementNameIn } from '@/features/saju/labels';
import { webfontText } from '@/lib/hanja-forms';
import { cn } from '@/lib/utils';
import { useViewModeStore } from '@/stores/view-mode-store';

/** 이름 글자의 크기: 여섯 글자까지 있어 길면 작게 쓴다 */
const LONG_NAME = 4;

/** 글자 하나: 고른 한자, 크게 쓴 글자, 첫소리와 오행 */
function LetterCell({ sound, hanja, isLong }: LetterProps) {
  const mode = useViewModeStore((state) => state.mode);
  return (
    <span
      className={cn(
        'flex min-w-16 flex-1 flex-col items-center justify-end border border-primary/25 px-1 py-4 md:py-7',
        ELEMENT_CELL_CLASS[sound.element],
      )}
      data-sound={sound.element}
    >
      {hanja !== '' && (
        <span className="font-hanja text-xl leading-tight md:text-3xl">{webfontText(hanja)}</span>
      )}
      <span
        className={cn(
          'font-hanja leading-tight text-primary',
          isLong ? 'text-4xl md:text-6xl' : 'text-6xl md:text-8xl',
        )}
      >
        {sound.syllable}
      </span>
      <span className="mt-2 text-xs md:text-sm">첫소리 {sound.initial}</span>
      <span className="text-xs md:text-sm">{elementNameIn(mode, sound.element)}</span>
    </span>
  );
}

interface LetterProps {
  readonly sound: NameSound;
  readonly hanja: string;
  readonly isLong: boolean;
}

/** 이웃한 두 소리의 사이 */
function RelationWord({ children }: { children: string }) {
  return (
    <span className="flex w-10 shrink-0 items-center justify-center text-center text-xs leading-snug break-keep text-muted-foreground md:w-28 md:text-sm">
      {children}
    </span>
  );
}

/**
 * 이름 판 (T16.3, FR-NM-01·03): 이름을 크게 쓰고 글자마다의 오행과 이웃한 소리의 사이를 함께 보인다.
 * 이름은 화면마다 다른 글자라 제목 글꼴 대신 본문 명조로 쓴다
 */
export function NamePlate(props: { comparison: NameComparison; choice: HanjaChoice }) {
  const { sounds, relations } = props.comparison;
  const mode = useViewModeStore((state) => state.mode);
  return (
    <section aria-labelledby="name-sounds-title" className="space-y-3">
      <h2 id="name-sounds-title" className={PAGE_TITLE_CLASS}>
        {mode === 'easy' ? '소리와 기운' : '소리와 오행'}
      </h2>
      <BookFrame className="p-2 md:p-5">
        <p className="flex flex-wrap items-stretch gap-y-2" data-name-sounds>
          {sounds.map((sound, index) => {
            const relation = relations[index - 1];
            return (
              // 같은 글자가 두 번 나올 수 있어 자리로 구분한다
              <Fragment key={`${String(index)}-${sound.syllable}`}>
                {relation !== undefined && <RelationWord>{RELATION_WORDS[relation]}</RelationWord>}
                <LetterCell
                  sound={sound}
                  hanja={props.choice[index] ?? ''}
                  isLong={sounds.length >= LONG_NAME}
                />
              </Fragment>
            );
          })}
        </p>
      </BookFrame>
    </section>
  );
}
