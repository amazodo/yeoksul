import type { FourPillars, PillarPosition } from '@yeoksul/engine';

import { easyColumnsOf, type EasyColumn, type EasyGlyph } from '@/features/saju/easy-chart';
import { webfontText } from '@/lib/hanja-forms';
import { cn } from '@/lib/utils';

import { ELEMENT_CELL_CLASS } from './element-style';

/** 한자는 글로 읽히지 않게 칸 바탕의 무늬로만 둔다 (globals.css의 glyph-mark) */
const CELL_CLASS = 'relative h-20 overflow-hidden border border-primary/25 px-0.5 md:h-28';

/** 시각을 몰라 비운 칸 (FR-CAL-12) */
function EmptyCell({ position }: { position: PillarPosition }) {
  return (
    <td
      className={cn(CELL_CLASS, 'border-dashed bg-muted text-muted-foreground')}
      data-pillar={position}
      data-char="?"
    >
      모름
    </td>
  );
}

/** 글자 한 칸: 읽는 말을 크게, 기운을 작게. 사주의 주인을 나타내는 칸은 붉은 테두리와 이름표(tag) */
function GlyphCell(props: { glyph: EasyGlyph; position: PillarPosition; tag: string | null }) {
  const { glyph, position, tag } = props;
  return (
    <td
      className={cn(
        CELL_CLASS,
        'glyph-mark',
        ELEMENT_CELL_CLASS[glyph.element],
        tag !== null && 'outline-3 -outline-offset-2 outline-seal',
      )}
      data-pillar={position}
      data-char={glyph.char}
      data-mark={webfontText(glyph.char)}
    >
      {tag !== null && (
        <span className="absolute top-0 left-0 bg-seal px-1.5 py-0.5 text-xs leading-none font-semibold text-primary-foreground">
          {tag}
        </span>
      )}
      <span className="relative block font-display text-lg leading-tight font-bold break-keep md:text-2xl">
        {glyph.word}
      </span>
      <span className="relative block text-xs md:text-sm">{glyph.elementName}</span>
    </td>
  );
}

/** 한 줄: 위는 자연, 아래는 띠 동물 */
function GlyphRow(props: {
  label: string;
  columns: readonly EasyColumn[];
  row: 'stem' | 'branch';
  owner: string;
}) {
  const { label, columns, row, owner } = props;
  return (
    <tr>
      <th scope="row" className="text-xs font-medium text-muted-foreground">
        {label}
      </th>
      {columns.map(({ position, [row]: glyph }) =>
        glyph === null ? (
          <EmptyCell key={position} position={position} />
        ) : (
          <GlyphCell
            key={position}
            glyph={glyph}
            position={position}
            tag={row === 'stem' && position === 'day' ? owner : null}
          />
        ),
      )}
    </tr>
  );
}

/** 머리줄: 해·달·날·시와 맡는 자리 */
function ChartHead({ columns }: { columns: readonly EasyColumn[] }) {
  return (
    <thead>
      <tr>
        <th scope="col" className="w-9">
          <span className="sr-only">구분</span>
        </th>
        {columns.map(({ position, label, area }) => (
          <th key={position} scope="col" className="pb-1.5 font-medium">
            <span className="block text-base font-semibold text-primary">{label}</span>
            <span className="block text-xs text-muted-foreground">{area}</span>
          </th>
        ))}
      </tr>
    </thead>
  );
}

/**
 * 쉬운 모드의 여덟 글자 표 (T20.1): 해·달·날·시의 차례로, 위는 자연에 빗댄 모습, 아래는 띠 동물.
 * 궁합은 표가 둘이라 이름(title)과 주인(owner)을 나눈다
 */
export function EasyChart(props: { pillars: FourPillars; title?: string; owner?: string }) {
  const { pillars, title = '내 여덟 글자', owner = '나' } = props;
  const columns = easyColumnsOf(pillars, owner);
  return (
    <table className="w-full table-fixed border-collapse text-center" data-chart>
      <caption className="sr-only">{title}: 태어난 해, 달, 날, 시</caption>
      <ChartHead columns={columns} />
      <tbody>
        <GlyphRow label="자연" columns={columns} row="stem" owner={owner} />
        <GlyphRow label="동물" columns={columns} row="branch" owner={owner} />
      </tbody>
    </table>
  );
}
