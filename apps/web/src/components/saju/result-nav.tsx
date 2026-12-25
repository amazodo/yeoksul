import type { ResultSectionLink } from '@/features/saju/result-sections';

/**
 * 칸 바로가기 (T6.2): 머리글 아래에 붙어 있고, 좁은 화면에서는 가로로 밀어 본다 (360px 넘침 없음).
 * 칸 제목이 위에 붙은 줄에 가리지 않게 globals.css가 제목에 scroll-margin을 준다.
 */
export function ResultNav({ links }: { links: readonly ResultSectionLink[] }) {
  return (
    <nav
      aria-label="결과 칸 바로가기"
      className="sticky top-14 z-[5] -mx-4 border-b bg-background/95 px-4 py-2 backdrop-blur"
    >
      <ul className="flex gap-1.5 overflow-x-auto">
        {links.map((link) => (
          <li key={link.id} className="shrink-0">
            <a
              href={`#${link.anchor}`}
              className="block rounded-full border px-3 py-1.5 text-xs leading-none whitespace-nowrap hover:bg-muted"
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
