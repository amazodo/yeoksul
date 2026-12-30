import type { ChartAnalysis, FourPillars, PillarPosition } from '@yeoksul/engine';

import { chartColumns, type ChartColumn, type ChartGlyph } from '@/features/saju/chart';
import {
  branchDetailRows,
  stemDetailRows,
  type ChartDetailRow,
} from '@/features/saju/chart-details';
import { YIN_YANG_LABELS, elementLabel } from '@/features/saju/labels';
import { cn } from '@/lib/utils';

import { ELEMENT_CELL_CLASS } from './element-style';

/** 시각을 몰라 비운 시주 칸 (FR-CAL-12) */
function UnknownCell({ position }: { position: PillarPosition }) {
  return (
    <td
      data-pillar={position}
      data-char="?"
      className="border border-dashed border-primary/40 bg-muted py-2.5 text-muted-foreground md:py-4"
    >
      <span className="block text-4xl leading-tight md:text-5xl">?</span>
      <span className="block text-xs">모름</span>
    </td>
  );
}

/** 원국표 글자 칸: 한자, 독음, 음양·오행 (NFR-WEB-06: 색과 글자를 함께). 나를 나타내는 일간은 붉은 테두리 */
function GlyphCell({
  glyph,
  position,
  isDayMaster = false,
}: {
  glyph: ChartGlyph | null;
  position: PillarPosition;
  isDayMaster?: boolean;
}) {
  if (glyph === null) return <UnknownCell position={position} />;
  return (
    <td
      data-pillar={position}
      data-char={glyph.char}
      className={cn(
        'border border-primary/25 py-2.5 md:py-4',
        ELEMENT_CELL_CLASS[glyph.element],
        isDayMaster && 'relative outline-3 -outline-offset-2 outline-seal',
      )}
    >
      <span className="block font-display text-4xl leading-tight font-bold md:text-5xl">
        {glyph.char}
      </span>
      <span className="block text-xs md:text-sm">{glyph.korean}</span>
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
          position={column.position}
          glyph={column[row]}
          isDayMaster={row === 'stem' && column.position === 'day'}
        />
      ))}
    </tr>
  );
}

/** 전문가 덧붙임 줄 (십신·지장간·12운성). 모르는 시주 칸은 비운다 */
function DetailRow({ row, columns }: { row: ChartDetailRow; columns: readonly ChartColumn[] }) {
  return (
    <tr data-detail={row.id}>
      <th scope="row" className="text-[11px] leading-tight font-medium text-muted-foreground">
        {row.label}
      </th>
      {columns.map((column) => {
        const value = row.cells.get(column.position);
        return (
          <td
            key={column.position}
            className={cn('py-1 text-xs leading-tight', row.hanja && 'font-hanja text-sm')}
          >
            {value ?? <span className="text-muted-foreground">모름</span>}
          </td>
        );
      })}
    </tr>
  );
}

/** 머리줄: 시주·일주·월주·연주 */
function ChartHead({ columns }: { columns: readonly ChartColumn[] }) {
  return (
    <thead>
      <tr>
        <th scope="col" className="w-10">
          <span className="sr-only">구분</span>
        </th>
        {columns.map((column) => (
          <th
            key={column.position}
            scope="col"
            className="pb-1.5 text-xs font-medium text-muted-foreground md:text-sm"
          >
            {column.label}
          </th>
        ))}
      </tr>
    </thead>
  );
}

/**
 * 전문가 모드의 원국표: 4주 × 천간·지지 8글자와 음양·오행, 십신·지장간·12운성 줄 (FR-CHART-01, 03~05).
 * 360px에서 가로 스크롤 없음 (NFR-WEB-02). 쉬운 모드는 easy-chart.tsx가 읽는 말로 적는다 (T20.1).
 * 궁합은 표가 둘이라 이름(title)을 나눈다 (T10.5)
 */
export function PillarChart(props: {
  pillars: FourPillars;
  analysis: ChartAnalysis;
  title?: string;
}) {
  const { pillars, analysis, title = '사주 원국표' } = props;
  const columns = chartColumns(pillars);
  return (
    <table className="w-full table-fixed border-collapse text-center" data-chart>
      <caption className="sr-only">{title}: 시주·일주·월주·연주의 천간과 지지</caption>
      <ChartHead columns={columns} />
      <tbody>
        {stemDetailRows(analysis).map((row) => (
          <DetailRow key={row.id} row={row} columns={columns} />
        ))}
        <GlyphRow label="천간" columns={columns} row="stem" />
        <GlyphRow label="지지" columns={columns} row="branch" />
        {branchDetailRows(analysis).map((row) => (
          <DetailRow key={row.id} row={row} columns={columns} />
        ))}
      </tbody>
    </table>
  );
}
