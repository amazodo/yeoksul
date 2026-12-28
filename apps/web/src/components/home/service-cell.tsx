'use client';

import type { ReactNode } from 'react';

import { LINKED_ENTRIES, OpenFailedNote } from '@/components/saju/linked-entry';
import { Button } from '@/components/ui/button';
import { useOpenScreen } from '@/features/navigation/use-open-screen';
import type { LinkedSectionId } from '@/features/saju/result-sections';
import { cn } from '@/lib/utils';
import { useBirthInputStore } from '@/stores/birth-input-store';

/** 칸 어디를 눌러도 단추가 눌리게 단추의 누르는 자리를 칸 전체로 넓힌다 */
const WHOLE_CELL = 'after:absolute after:inset-0';

/** 입력 폼의 첫 칸(태어난 해)으로 옮긴다 */
function focusBirthForm() {
  document.getElementsByName('year')[0]?.focus();
  window.scrollTo(0, 0);
}

/** 화면을 여는 단추 */
function OpenButton({ id }: { id: LinkedSectionId }) {
  const { title, buttonLabel, path, load } = LINKED_ENTRIES[id];
  const { state, open } = useOpenScreen(path, load);
  return (
    <>
      <Button
        type="button"
        variant="outline"
        disabled={state === 'loading'}
        className={WHOLE_CELL}
        onClick={() => {
          void open();
        }}
      >
        {state === 'loading' ? '불러오는 중…' : buttonLabel}
      </Button>
      {state === 'failed' && <OpenFailedNote title={title} />}
    </>
  );
}

/** 사주가 있어야 여는 화면의 단추. 아직 없으면 입력 칸으로 데려간다 */
function LinkedButton({ id }: { id: LinkedSectionId }) {
  const hasEntry = useBirthInputStore((state) => state.entry !== null);
  if (hasEntry) return <OpenButton id={id} />;
  return (
    <Button type="button" variant="outline" className={WHOLE_CELL} onClick={focusBirthForm}>
      생년월일 먼저 넣기<span className="sr-only"> ({LINKED_ENTRIES[id].title})</span>
    </Button>
  );
}

/** 메뉴 칸 속성 */
export interface ServiceCellProps {
  readonly id: LinkedSectionId;
  readonly description: string;
  /** 칸의 그림 */
  readonly plate: ReactNode;
  /** 사주를 먼저 넣어야 하는지 */
  readonly linked?: boolean;
  /** 넓은 칸: 휴대폰에서 그림을 글 아래에 둔다 */
  readonly wide?: boolean;
  readonly className?: string;
  /** 제목에 결과 화면의 칸 id를 붙일지 (칸 바로가기가 찾아간다) */
  readonly anchored?: boolean;
}

/** 메뉴 한 칸: 이름, 한두 문장, 단추, 그림 */
export function ServiceCell(props: ServiceCellProps) {
  const { id, description, plate, linked = false, wide = false, className, anchored } = props;
  return (
    <li
      className={cn(
        'relative flex gap-4 bg-card p-5 transition-colors duration-150 has-[button:hover]:bg-secondary md:gap-6 md:p-7',
        wide && 'flex-col lg:flex-row lg:items-center',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2 self-stretch">
        <h3
          id={anchored === true ? LINKED_ENTRIES[id].titleId : undefined}
          className="font-display text-xl font-bold text-primary md:text-2xl"
        >
          {LINKED_ENTRIES[id].title}
        </h3>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{description}</p>
        <div className="mt-auto space-y-2 pt-2">
          {linked ? <LinkedButton id={id} /> : <OpenButton id={id} />}
        </div>
      </div>
      {plate}
    </li>
  );
}
