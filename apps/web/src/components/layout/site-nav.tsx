'use client';

import type { MouseEvent } from 'react';

import { LINKED_ENTRIES } from '@/components/saju/linked-entry';
import { useScreenPath } from '@/features/navigation/screens';
import { useOpenScreen } from '@/features/navigation/use-open-screen';
import type { LinkedSectionId } from '@/features/saju/result-sections';

/** 사주를 넣지 않아도 바로 여는 화면. 궁합과 자미두수는 첫 화면 메뉴에서 까닭과 함께 보인다 */
const NAV_IDS: readonly LinkedSectionId[] = ['naming', 'iching', 'daypick', 'ways', 'house'];

/** 새 탭으로 여는 누르기인지 (브라우저에 맡긴다) */
function opensNewTab(event: MouseEvent): boolean {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

/** 메뉴 하나. 페이지를 새로 열지 않아 넣어 둔 사주가 남는다 */
function NavLink({ id }: { id: LinkedSectionId }) {
  const { path, title, load } = LINKED_ENTRIES[id];
  const current = useScreenPath('') === path;
  const { state, open } = useOpenScreen(path, load);
  return (
    <li className="relative">
      <a
        href={path}
        aria-current={current ? 'page' : undefined}
        className="rounded-md px-3 py-2 text-sm text-band-muted decoration-gold decoration-2 underline-offset-8 outline-none hover:text-band-foreground focus-visible:ring-2 focus-visible:ring-gold aria-[current]:text-band-foreground aria-[current]:underline"
        onClick={(event) => {
          if (opensNewTab(event)) return;
          event.preventDefault();
          void open();
        }}
      >
        {title}
      </a>
      {state === 'failed' && (
        <p
          role="alert"
          className="absolute top-full left-0 mt-3 w-60 rounded-md bg-card p-3 text-sm text-destructive shadow-lg"
        >
          화면을 불러오지 못했어요. 연결을 확인하고 다시 눌러 주세요.
        </p>
      )}
    </li>
  );
}

/** 머리글 메뉴 (넓은 화면에서만, T16.1). 휴대폰에서는 첫 화면의 메뉴 판이 대신한다 */
export function SiteNav() {
  return (
    <nav aria-label="메뉴" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {NAV_IDS.map((id) => (
          <NavLink key={id} id={id} />
        ))}
      </ul>
    </nav>
  );
}
