import { getTableRows, type FiveElement } from '@yeoksul/knowledge';

/** 오행 → '목(木)' 표기: 색만으로 구분하지 않고 글자를 함께 쓴다 (NFR-WEB-06) */
const ELEMENT_LABELS = new Map(
  getTableRows('five-elements').map((row) => [row.element, `${row.korean}(${row.hanja})`]),
);

/** 간지 한 글자 칸 */
interface GlyphCell {
  readonly hanja: string;
  readonly korean: string;
  readonly element: FiveElement;
}

/** 간지 글자 칸 목록 */
function GlyphGrid({
  title,
  cells,
}: {
  readonly title: string;
  readonly cells: readonly GlyphCell[];
}) {
  return (
    <section aria-label={title} className="space-y-2">
      <h3 className="text-sm font-medium">{title}</h3>
      <ul className="grid grid-cols-5 gap-1.5 sm:grid-cols-6 md:grid-cols-12">
        {cells.map((cell) => (
          <li key={cell.hanja} className="rounded-md border bg-card px-1 py-2 text-center">
            <span className="block font-hanja text-2xl leading-tight">{cell.hanja}</span>
            <span className="block text-xs text-muted-foreground">
              {cell.korean} · {ELEMENT_LABELS.get(cell.element)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 천간 10자·지지 12자 미리 보기 (간지 웹폰트 확인용, NFR-WEB-03) */
export function GanjiPreview() {
  const stems = getTableRows('heavenly-stems').map((row) => ({ ...row, hanja: row.stem }));
  const branches = getTableRows('earthly-branches').map((row) => ({ ...row, hanja: row.branch }));
  return (
    <div className="space-y-4">
      <GlyphGrid title="천간" cells={stems} />
      <GlyphGrid title="지지" cells={branches} />
    </div>
  );
}
