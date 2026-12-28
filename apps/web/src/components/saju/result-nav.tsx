import type { ResultSectionLink } from '@/features/saju/result-sections';

/**
 * 칸 바로가기 (T6.2): 머리글 아래에 붙어 있고, 좁은 화면에서는 가로로 밀어 본다 (360px 넘침 없음).
 * 머리글과 같은 남색이라 화면 머리와 이어져 보인다 (T16.2).
 * 칸 제목이 위에 붙은 줄에 가리지 않게 globals.css가 제목에 scroll-margin을 준다.
 */
export function ResultNav({ links }: { links: readonly ResultSectionLink[] }) {
  return (
    <nav aria-label="결과 칸 바로가기" className="sticky top-14 z-[5] bg-band text-band-foreground">
      <ul className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 pt-1 pb-3 md:px-8">
        {links.map((link) => (
          <li key={link.id} className="shrink-0">
            <a
              href={`#${link.anchor}`}
              className="block rounded-md bg-band-raised px-3 py-2 text-xs leading-none whitespace-nowrap outline-none hover:bg-band-foreground hover:text-band focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
              data-section-link={link.id}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
