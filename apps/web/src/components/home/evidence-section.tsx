import { ELEMENT_CELL_CLASS } from '@/components/saju/element-style';
import { EvidenceOnly } from '@/components/saju/evidence-only';
import { evidenceSample, SAMPLE_CAPTION, SAMPLE_SOURCE } from '@/features/home/evidence-sample';
import type { ChartGlyph } from '@/features/saju/chart';
import { elementLabel } from '@/features/saju/labels';
import { SAMPLE_HEADING } from '@/lib/display-text';
import { cn } from '@/lib/utils';

import { ModeHint } from './mode-hint';

/** 여덟 글자 가운데 한 칸. 나를 나타내는 글자(일간)는 붉은 테두리로 두른다 */
function GlyphCell({ glyph, self = false }: { glyph: ChartGlyph | null; self?: boolean }) {
  if (glyph === null) return null;
  return (
    <td className="p-0.5">
      <span
        className={cn(
          'flex flex-col items-center border border-primary/25 py-2.5',
          ELEMENT_CELL_CLASS[glyph.element],
          self && 'outline-3 -outline-offset-1 outline-seal',
        )}
      >
        <span className="font-display text-3xl leading-tight font-bold sm:text-4xl">
          {glyph.char}
        </span>
        <span className="text-xs">
          {glyph.korean} {elementLabel(glyph.element)}
        </span>
      </span>
    </td>
  );
}

/** 예시 사주의 여덟 글자 */
function SampleChart({ columns }: Pick<ReturnType<typeof evidenceSample>, 'columns'>) {
  return (
    <table className="w-full table-fixed self-start text-center">
      <caption className="caption-bottom pt-3 text-left text-sm text-muted-foreground">
        {SAMPLE_CAPTION}
      </caption>
      <thead>
        <tr className="text-sm">
          {columns.map((column) => (
            <th key={column.position} scope="col" className="pb-1 font-medium">
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          {columns.map((column) => (
            <GlyphCell key={column.position} glyph={column.stem} self={column.position === 'day'} />
          ))}
        </tr>
        <tr>
          {columns.map((column) => (
            <GlyphCell key={column.position} glyph={column.branch} />
          ))}
        </tr>
      </tbody>
    </table>
  );
}

/** 풀이 한 대목. 책 이름과 원문은 숨겨 둔다 (T17.1) */
function SampleReading({ sentences }: Pick<ReturnType<typeof evidenceSample>, 'sentences'>) {
  return (
    <figure className="space-y-5">
      <blockquote className="space-y-1 text-lg leading-relaxed font-medium text-pretty md:text-2xl md:leading-relaxed">
        {sentences.map((sentence) => (
          <p key={sentence}>{sentence}</p>
        ))}
      </blockquote>
      <EvidenceOnly>
        <figcaption className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-primary py-3 text-sm">
          <span className="font-semibold">{SAMPLE_SOURCE.book}</span>
          <span lang="zh-Hant" className="font-hanja text-base">
            {SAMPLE_SOURCE.original}
          </span>
          <span className="text-muted-foreground">{SAMPLE_SOURCE.meaning}</span>
        </figcaption>
      </EvidenceOnly>
    </figure>
  );
}

/** 첫 화면의 풀이 예시 (T16.1, T17.1): 예시 사주의 여덟 글자와 실제 풀이 한 대목 */
export function EvidenceSection() {
  const { columns, sentences } = evidenceSample();
  return (
    <section aria-labelledby="evidence-title" className="bg-secondary break-keep">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-16">
        <h2
          id="evidence-title"
          className="font-display text-2xl font-bold text-primary md:text-4xl"
        >
          {SAMPLE_HEADING}
        </h2>
        <div className="mt-6 grid gap-8 md:mt-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-14">
          <SampleChart columns={columns} />
          <div className="space-y-6">
            <SampleReading sentences={sentences} />
            <ModeHint />
          </div>
        </div>
      </div>
    </section>
  );
}
