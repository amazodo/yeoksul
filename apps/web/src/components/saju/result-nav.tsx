import type { ResultSectionLink } from '@/features/saju/result-sections';

/**
 * 칸 바로가기 (T6.2): 머리글 아래에 붙어 있고, 좁은 화면에서는 가로로 밀어 보고(360px 넘침 없음),
 * 가로로 밀기 어려운 넓은 화면에서는 두 줄로 펼친다 (T18.5).
 * 머리글과 같은 남색이라 화면 머리와 이어져 보인다 (T16.2).
 * 칸 제목이 위에 붙은 줄에 가리지 않게 globals.css가 제목에 scroll-margin을 준다.
 */
export function ResultNav({ links }: { links: readonly ResultSectionLink[] }) {
  return (
    <nav aria-label="결과 칸 바로가기" className="sticky top-14 z-[5] bg-band text-band-foreground">
      <ul className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 pt-1 pb-3 touch:pt-0 touch:pb-1 md:px-8 lg:flex-wrap lg:overflow-visible">
        {links.map((link) => (
          <li key={link.anchor} className="shrink-0">
            <a
              href={`#${link.anchor}`}
              className="group flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset touch:min-h-11"
            >
              <span className="rounded-md bg-band-raised px-3 py-2 text-xs leading-none whitespace-nowrap group-hover:bg-band-foreground group-hover:text-band">
                {link.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
