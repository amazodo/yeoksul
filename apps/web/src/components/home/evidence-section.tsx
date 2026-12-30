import { EasyChart } from '@/components/saju/easy-chart';
import { EvidenceOnly } from '@/components/saju/evidence-only';
import { evidenceSample, SAMPLE_CAPTION, SAMPLE_SOURCE } from '@/features/home/evidence-sample';
import { SAMPLE_HEADING } from '@/lib/display-text';

import { ModeHint } from './mode-hint';

/** 예시 사주의 여덟 글자 */
function SampleChart({ pillars }: Pick<ReturnType<typeof evidenceSample>, 'pillars'>) {
  return (
    <div className="space-y-3 self-start">
      <EasyChart pillars={pillars} title="예시 사주의 여덟 글자" />
      <p className="text-sm text-muted-foreground">{SAMPLE_CAPTION}</p>
    </div>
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
  const { pillars, sentences } = evidenceSample();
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
          <SampleChart pillars={pillars} />
          <div className="space-y-6">
            <SampleReading sentences={sentences} />
            <ModeHint />
          </div>
        </div>
      </div>
    </section>
  );
}
