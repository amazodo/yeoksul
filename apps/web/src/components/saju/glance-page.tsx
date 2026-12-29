import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import type { GlanceRow } from '@/features/saju/glance';

/** 한 줄: 이름과 작은 안내, 한마디, 이어지는 문장. 이름 옆의 링크로 자세한 풀이에 간다 */
function GlanceItem({ row }: { row: GlanceRow }) {
  const { id, label, note, headline, text, link } = row;
  return (
    <li
      className="space-y-1 py-2.5 break-keep first:pt-0 last:pb-0 md:space-y-1.5 md:py-5"
      data-glance={id}
    >
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <p>
          <span className="font-semibold">{label}</span>{' '}
          <span className="text-xs text-muted-foreground">{note}</span>
        </p>
        <a href={`#${link.anchor}`} className="tap-area shrink-0 py-1 underline underline-offset-2">
          {link.label}
        </a>
      </div>
      <p className="text-lg leading-snug font-semibold text-pretty text-primary md:text-xl">
        {headline}
      </p>
      <p className="leading-normal text-pretty md:leading-relaxed">{text}</p>
    </li>
  );
}

/** 펼친 책의 왼쪽 쪽: 한눈에 보기 세 줄 (T18.5, 쉬운 모드) */
export function GlancePage({ rows }: { rows: readonly GlanceRow[] }) {
  return (
    <section aria-labelledby="glance-title" className="space-y-2 md:space-y-5">
      <h2 id="glance-title" className={PAGE_TITLE_CLASS}>
        한눈에 보기
      </h2>
      <ul className="divide-y divide-primary/25">
        {rows.map((row) => (
          <GlanceItem key={row.id} row={row} />
        ))}
      </ul>
    </section>
  );
}
