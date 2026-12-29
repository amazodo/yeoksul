import { Remedy } from '@/components/fortune/remedy';
import { ScoreBox } from '@/components/fortune/score-box';
import { HANJA_HINT, NAME_SUMMARIES, type NameReport } from '@/features/naming/name-report';
import type { PeopleReport } from '@/features/naming/people-report';

import { NamePointList } from './name-points';
import { PeopleReading } from './people-reading';
import { ReportBlock } from './report-block';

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
      {report.flowTip !== null && <Remedy text={report.flowTip} />}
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

/** 점수와 등급, 이 이름의 좋은 점과 아쉬운 점 (T18.8) */
function ScorePart({ report }: { report: NameReport }) {
  const { points, title } = report;
  const { result } = report.evaluation;
  return (
    <ScoreBox
      titleId="name-score-title"
      title="이름의 점수"
      subject={title}
      result={result}
      note={NAME_SUMMARIES[result.grade]}
    >
      <NamePointList points={points} />
      {points.tip !== null && <Remedy text={points.tip} />}
    </ScoreBox>
  );
}

/** 이름의 종합 풀이 (FR-NM-08~10). 사주와 부모님을 넣었으면 그 몫을 먼저 보인다 (FR-NM-13·14) */
export function NameReportView({ report, people }: { report: NameReport; people: PeopleReport }) {
  return (
    <div className="space-y-9 leading-relaxed md:space-y-14" data-name-report>
      <ScorePart report={report} />
      <PeopleReading report={people} hasName />
      <ReportBlock id="impression" title="첫인상">
        <p>{report.impression}</p>
      </ReportBlock>
      {report.meaning === null ? (
        <p className="border-t border-primary/30 pt-5 text-muted-foreground">{HANJA_HINT}</p>
      ) : (
        <ReportBlock id="meaning" title="이름의 뜻">
          <p>{report.meaning}</p>
        </ReportBlock>
      )}
      <FlowBlock report={report} />
      {report.periods.length > 0 && <PeriodBlock report={report} />}
    </div>
  );
}
