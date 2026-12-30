import { Remedy } from '@/components/fortune/remedy';
import { PAGE_TITLE_CLASS, ScreenSection } from '@/components/layout/screen-section';
import { GRADE_LABELS, SCORE_CLUE } from '@/features/fortune/fortune-view';
import { waySummaryOf, type WayReading } from '@/features/ways/ways-reading';
import type { WaysView } from '@/features/ways/ways-view';

import { WayPlate } from './way-plate';

/** 이름표를 붙인 글들 */
function LabeledTexts({ label, texts }: { label: string; texts: readonly string[] }) {
  if (texts.length === 0) return null;
  return (
    <div>
      <p className="font-semibold text-primary">{label}</p>
      <ul className="list-disc space-y-1 pl-5">
        {texts.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    </div>
  );
}

/** 때와 큰 제목, 점수 */
function AnswerHeading({ view }: { view: WaysView }) {
  const { slot, headline, main } = view;
  return (
    <div className="space-y-1" aria-live="polite">
      <p className="text-sm text-muted-foreground">
        {slot.range}
        {slot.isNow && ' (지금)'}
      </p>
      <h2 id="way-answer-title" className={PAGE_TITLE_CLASS}>
        {headline}
      </h2>
      <p className="font-semibold" data-way-score={main.result.score}>
        {main.result.score}점 {GRADE_LABELS[main.result.grade]} · {main.door}
      </p>
    </div>
  );
}

/** 오른쪽 쪽: 그때 나설 방향과 판 (FR-QM-03) */
export function WayAnswer({ view }: { view: WaysView }) {
  const { main, hourNotes, tips } = view;
  const cares = [...main.cares, ...hourNotes.map(({ title, text }) => `${title}. ${text}`)];
  return (
    <section
      aria-labelledby="way-answer-title"
      className="space-y-4 text-sm leading-relaxed md:text-base"
      data-way-answer={main.direction}
    >
      <AnswerHeading view={view} />
      <p>{main.lead}</p>
      <LabeledTexts label="좋은 점" texts={main.goods} />
      <LabeledTexts label="살필 점" texts={cares} />
      {tips.map(({ label, text }) => (
        <Remedy key={label} label={label} text={text} />
      ))}
      <WayPlate cells={view.plate} />
      <p className="text-xs text-muted-foreground">{SCORE_CLUE}</p>
    </section>
  );
}

/** 다른 쪽 하나 */
function OtherWay({ way }: { way: WayReading }) {
  return (
    <li className="space-y-1 py-4" data-other-way={way.direction}>
      <p className="flex flex-wrap items-baseline justify-between gap-x-2 text-lg font-semibold">
        <span>{way.name}</span>
        <span>
          {way.result.score}점 {GRADE_LABELS[way.result.grade]}
        </span>
      </p>
      <p>{waySummaryOf(way)}</p>
    </li>
  );
}

/** 그때의 나머지 일곱 쪽 */
export function OtherWays({ ways }: { ways: readonly WayReading[] }) {
  return (
    <ScreenSection titleId="other-ways-title" title="다른 쪽">
      <ul className="divide-y border-b leading-relaxed">
        {ways.map((way) => (
          <OtherWay key={way.direction} way={way} />
        ))}
      </ul>
    </ScreenSection>
  );
}
