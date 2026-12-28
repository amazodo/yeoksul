import type { NameComparison, NameSound } from '@yeoksul/engine';
import { Fragment, type ReactNode } from 'react';

import { ScoreBox } from '@/components/fortune/score-box';
import { ELEMENT_CELL_CLASS } from '@/components/saju/element-style';
import { HANJA_HINT, NAME_SUMMARIES, type NameReport } from '@/features/naming/name-report';
import { RELATION_WORDS } from '@/features/naming/naming-view';
import { elementLabel } from '@/features/saju/labels';
import { cn } from '@/lib/utils';

/** 글자 하나의 첫소리와 오행 */
function SoundCell({ sound }: { sound: NameSound }) {
  return (
    <span
      className={cn(
        'flex min-w-14 flex-col items-center rounded-md px-2 py-1.5',
        ELEMENT_CELL_CLASS[sound.element],
      )}
      data-sound={sound.element}
    >
      <span className="text-2xl leading-tight font-semibold">{sound.syllable}</span>
      <span className="text-xs">첫소리 {sound.initial}</span>
      <span className="text-xs">{elementLabel(sound.element)}</span>
    </span>
  );
}

/** 글자마다의 오행과 이웃한 소리의 사이 (FR-NM-01·03) */
function NameSounds({ comparison }: { comparison: NameComparison }) {
  const { sounds, relations } = comparison;
  return (
    <section aria-labelledby="name-sounds-title" className="space-y-2">
      <h2 id="name-sounds-title" className="text-base font-semibold">
        소리와 오행
      </h2>
      <p className="flex flex-wrap items-center gap-2" data-name-sounds>
        {sounds.map((sound, index) => {
          const relation = relations[index - 1];
          return (
            // 같은 글자가 두 번 나올 수 있어 자리로 구분한다
            <Fragment key={`${String(index)}-${sound.syllable}`}>
              {relation !== undefined && (
                <span className="w-9 text-center text-xs leading-snug break-keep text-muted-foreground">
                  {RELATION_WORDS[relation]}
                </span>
              )}
              <SoundCell sound={sound} />
            </Fragment>
          );
        })}
      </p>
    </section>
  );
}

/** 제목이 붙은 풀이 한 칸 */
function ReportBlock(props: { id: string; title: string; children: ReactNode }) {
  const titleId = `name-${props.id}-title`;
  return (
    <section aria-labelledby={titleId} className="space-y-2" data-name-block={props.id}>
      <h2 id={titleId} className="text-base font-semibold">
        {props.title}
      </h2>
      {props.children}
    </section>
  );
}

/** 이웃한 글자마다의 울림 */
function FlowBlock({ report }: { report: NameReport }) {
  return (
    <ReportBlock id="flow" title="소리의 흐름">
      <ul className="space-y-2">
        {report.flows.map((flow, index) => (
          <li key={`${String(index)}-${flow.letters}`}>
            <span className="font-semibold">
              {flow.letters} — {flow.title}.
            </span>{' '}
            {flow.text}
          </li>
        ))}
      </ul>
      {report.flowTip !== null && (
        <p className="border-l-2 pl-3" data-remedy>
          <span className="font-semibold">해 볼 일</span> {report.flowTip}
        </p>
      )}
    </ReportBlock>
  );
}

/** 네 시기의 수 (FR-NM-09) */
function PeriodBlock({ report }: { report: NameReport }) {
  return (
    <ReportBlock id="numbers" title="이름으로 본 네 시기">
      <ul className="space-y-2">
        {report.periods.map((period) => (
          <li key={period.label} data-name-number={period.number}>
            <span className="font-semibold">
              {period.label} — {period.title}
            </span>{' '}
            <span className="text-xs text-muted-foreground">
              ({period.number}수, {period.kind})
            </span>
            <span className="block">{period.text}</span>
          </li>
        ))}
      </ul>
      {report.balance !== null && <p>{report.balance}</p>}
    </ReportBlock>
  );
}

/** 내게 필요한 기운과 이름. 사주 없이 열었으면 보이지 않는다 */
function NeedBlock({ need }: { need: string | null }) {
  if (need === null) return null;
  return (
    <ReportBlock id="need" title="나와 이름">
      <p>{need}</p>
    </ReportBlock>
  );
}

/** 이름의 종합 풀이 (FR-NM-08~10) */
export function NameReportView({ report }: { report: NameReport }) {
  const { result } = report.evaluation;
  return (
    <div className="space-y-5 text-sm leading-relaxed" data-name-report>
      <ScoreBox
        titleId="name-score-title"
        title={report.title}
        result={result}
        note={NAME_SUMMARIES[result.grade]}
      />
      <NameSounds comparison={report.evaluation.comparison} />
      <ReportBlock id="impression" title="첫인상">
        <p>{report.impression}</p>
      </ReportBlock>
      {report.meaning === null ? (
        <p className="rounded-md border p-4">{HANJA_HINT}</p>
      ) : (
        <ReportBlock id="meaning" title="이름의 뜻">
          <p>{report.meaning}</p>
        </ReportBlock>
      )}
      <FlowBlock report={report} />
      <NeedBlock need={report.need} />
      {report.periods.length > 0 && <PeriodBlock report={report} />}
    </div>
  );
}
