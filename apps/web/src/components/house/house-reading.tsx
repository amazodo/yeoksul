import type { CalendarDate, HouseFinding } from '@yeoksul/engine';

import { Remedy } from '@/components/fortune/remedy';
import { PAGE_TITLE_CLASS, ScreenSection } from '@/components/layout/screen-section';
import { ReferenceSection } from '@/components/fortune/reference-section';
import { ScoreBox } from '@/components/fortune/score-box';
import { starPlateOf } from '@/features/house/house-history';
import { houseSeasonsOf, houseYearOf } from '@/features/house/house-seasons';
import {
  houseReferenceOf,
  houseReportOf,
  personDirectionsOf,
  personIntroOf,
  type HouseForm,
  type HousePerson,
  type HouseReport,
  type HouseSection,
} from '@/features/house/house-view';
import type { ViewMode } from '@/stores/view-mode-store';

import { SeasonSidesView } from './season-sides';
import { StarPlateView } from './star-plate';

/** 풀이 하나와 해 볼 일 */
function FindingItem({ finding }: { finding: HouseFinding }) {
  return (
    <li className="space-y-1.5" data-house-point={finding.id}>
      <h3 className="text-lg font-semibold">{finding.title}</h3>
      <p>{finding.text}</p>
      {finding.tip !== null && <Remedy text={finding.tip} />}
    </li>
  );
}

/** 나에게 맞는 네 방향 (FR-HS-07) */
function PersonDirections({ person }: { person: HousePerson }) {
  const directions = personDirectionsOf(person);
  const others = directions.filter((item) => !item.isGood).map((item) => item.direction);
  return (
    <ScreenSection titleId="house-gua-title" title="나에게 맞는 방향" data-house-person>
      <div className="space-y-4">
        <p>{personIntroOf(person)}</p>
        <ul className="divide-y border-y">
          {directions
            .filter((item) => item.isGood)
            .map(({ star, direction, use }) => (
              <li key={star} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-3 py-2.5">
                <span className="font-semibold">{direction}</span>
                <span>
                  {star}. {use}.
                </span>
              </li>
            ))}
        </ul>
        <p>
          {others.join(', ')}은 기운이 덜 실리는 쪽이에요. 오래 머무는 자리보다 잠깐 쓰는 자리로
          두면 좋아요.
        </p>
      </div>
    </ScreenSection>
  );
}

/** 묶음 하나. children은 풀이 아래에 덧붙이는 그림 */
function SectionView({ section, children }: { section: HouseSection; children?: React.ReactNode }) {
  const titleId = `house-section-${section.id}`;
  return (
    <ScreenSection titleId={titleId} title={section.title}>
      <ul className="space-y-7">
        {section.findings.map((finding) => (
          <FindingItem key={finding.id} finding={finding} />
        ))}
      </ul>
      {children !== undefined && <div className="mt-7">{children}</div>}
    </ScreenSection>
  );
}

/** 종합에 꼽은 줄들. 없으면 그리지 않는다 */
function SummaryList(props: { id: string; title: string; lines: readonly string[] }) {
  if (props.lines.length === 0) return null;
  return (
    <div className="space-y-2" data-house-summary={props.id}>
      <h2 className={PAGE_TITLE_CLASS}>{props.title}</h2>
      <ul className="list-disc space-y-1.5 pl-5">
        {props.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}

/** 종합: 점수, 든든한 점, 먼저 할 일 (FR-HS-08) */
function Summary({ report }: { report: HouseReport }) {
  const { score, summary, strengths, todos } = report;
  if (score === null || summary === null) {
    return (
      <p className="border-t-2 border-primary pt-5 text-lg font-semibold" data-house-waiting>
        세 가지를 고르면 그때부터 점수와 종합 풀이를 보여 드려요.
      </p>
    );
  }
  return (
    <div className="space-y-6 md:space-y-8">
      <ScoreBox titleId="house-score-title" title="우리 집 종합" result={score} note={summary} />
      <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
        <SummaryList id="good" title="든든한 점" lines={strengths.map((item) => item.title)} />
        <SummaryList id="todo" title="먼저 해 볼 일" lines={todos.map((item) => item.tip ?? '')} />
      </div>
    </div>
  );
}

const WHOLE_SECTIONS: readonly HouseSection['id'][] = ['direction', 'moved', 'stars', 'person'];

/** 공간 하나가 아니라 집 전체와 사람을 보는 묶음인지 */
function isWhole({ id }: HouseSection): boolean {
  return WHOLE_SECTIONS.includes(id);
}

interface HouseReadingProps {
  form: HouseForm;
  mode: ViewMode;
  /** 한국의 오늘. 브라우저에서 읽기 전에는 null */
  today: CalendarDate | null;
}

/** 고른 답의 종합 풀이와 참고 (FR-HS-02~11) */
export function HouseReadingView({ form, mode, today }: HouseReadingProps) {
  const thisYear = today === null ? null : houseYearOf(today);
  const report = houseReportOf(form, thisYear);
  const plate = starPlateOf(form, thisYear);
  return (
    <div className="space-y-9 leading-relaxed md:space-y-14" data-house-reading>
      <Summary report={report} />
      {report.sections.filter(isWhole).map((section) => (
        <SectionView key={section.id} section={section}>
          {section.id === 'stars' && plate !== null ? (
            <StarPlateView plate={plate} isExpert={mode === 'expert'} />
          ) : undefined}
        </SectionView>
      ))}
      {form.person !== null && <PersonDirections person={form.person} />}
      {report.sections
        .filter((section) => !isWhole(section))
        .map((section) => (
          <SectionView key={section.id} section={section} />
        ))}
      {today !== null && <SeasonSidesView seasons={houseSeasonsOf(today)} />}
      <ReferenceSection content={houseReferenceOf(form, thisYear)} showIds={mode === 'expert'} />
    </div>
  );
}
