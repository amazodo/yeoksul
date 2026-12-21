import type { FourPillars } from '@yeoksul/engine';

import { chartColumns, type ChartColumn, type ChartGlyph } from '@/features/saju/chart';
import { YIN_YANG_LABELS, elementLabel } from '@/features/saju/labels';
import { cn } from '@/lib/utils';

import { ELEMENT_CELL_CLASS } from './element-style';

/** 시각을 몰라 비운 시주 칸 (FR-CAL-12) */
function UnknownCell() {
  return (
    <td className="rounded-lg border border-dashed bg-muted py-2 text-muted-foreground">
      <span className="block font-hanja text-3xl leading-tight">?</span>
      <span className="block text-xs">모름</span>
    </td>
  );
}

/** 원국표 글자 칸: 한자, 독음, 음양·오행 (NFR-WEB-06: 색과 글자를 함께) */
function GlyphCell({
  glyph,
  isDayMaster = false,
}: {
  glyph: ChartGlyph | null;
  isDayMaster?: boolean;
}) {
  if (glyph === null) return <UnknownCell />;
  return (
    <td
      className={cn(
        'rounded-lg border py-2',
        ELEMENT_CELL_CLASS[glyph.element],
        isDayMaster && 'border-2 border-foreground',
      )}
    >
      <span className="block font-hanja text-3xl leading-tight">{glyph.char}</span>
      <span className="block text-xs">{glyph.korean}</span>
      <span className="block text-[11px] leading-tight whitespace-nowrap">
        {YIN_YANG_LABELS[glyph.yinYang]} · {elementLabel(glyph.element)}
      </span>
    </td>
  );
}

/** 천간 줄 또는 지지 줄 */
function GlyphRow({
  label,
  columns,
  row,
}: {
  label: string;
  columns: readonly ChartColumn[];
  row: 'stem' | 'branch';
}) {
  return (
    <tr>
      <th scope="row" className="text-xs font-medium text-muted-foreground">
        {label}
      </th>
      {columns.map((column) => (
        <GlyphCell
          key={column.position}
          glyph={column[row]}
          isDayMaster={row === 'stem' && column.position === 'day'}
        />
      ))}
    </tr>
  );
}

/** 원국표: 4주 × 천간·지지 8글자와 음양·오행 (FR-CHART-01). 360px에서 가로 스크롤 없음 (NFR-WEB-02) */
export function PillarChart({ pillars }: { pillars: FourPillars }) {
  const columns = chartColumns(pillars);
  return (
    <table className="w-full table-fixed border-separate border-spacing-1 text-center">
      <caption className="sr-only">사주 원국표: 시주·일주·월주·연주의 천간과 지지</caption>
      <thead>
        <tr>
          <th scope="col" className="w-8">
            <span className="sr-only">구분</span>
          </th>
          {columns.map((column) => (
            <th
              key={column.position}
              scope="col"
              className="text-xs font-medium text-muted-foreground"
            >
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <GlyphRow label="천간" columns={columns} row="stem" />
        <GlyphRow label="지지" columns={columns} row="branch" />
      </tbody>
    </table>
  );
}
