import type { HouseFinding } from '@yeoksul/engine';

import { ReferenceSection } from '@/components/fortune/reference-section';
import { ScoreBox } from '@/components/fortune/score-box';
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

/** 풀이 하나와 해 볼 일 */
function FindingItem({ finding }: { finding: HouseFinding }) {
  return (
    <li className="space-y-1.5" data-house-point={finding.id}>
      <h3 className="font-semibold">{finding.title}</h3>
      <p>{finding.text}</p>
      {finding.tip !== null && (
        <p className="border-l-2 pl-3" data-remedy>
          <span className="font-semibold">해 볼 일</span> {finding.tip}
        </p>
      )}
    </li>
  );
}

/** 나에게 맞는 네 방향 (FR-HS-07) */
function PersonDirections({ person }: { person: HousePerson }) {
  const directions = personDirectionsOf(person);
  const others = directions.filter((item) => !item.isGood).map((item) => item.direction);
  return (
    <section aria-labelledby="house-gua-title" className="space-y-2" data-house-person>
      <h2 id="house-gua-title" className="text-base font-semibold">
        나에게 맞는 방향
      </h2>
      <p>{personIntroOf(person)}</p>
      <ul className="space-y-1">
        {directions
          .filter((item) => item.isGood)
          .map(({ star, direction, use }) => (
            <li key={star}>
              <span className="font-semibold">{direction}</span> — {star}. {use}.
            </li>
          ))}
      </ul>
      <p>
        {others.join(', ')}은 기운이 덜 실리는 쪽이에요. 오래 머무는 자리보다 잠깐 쓰는 자리로 두면
        좋아요.
      </p>
    </section>
  );
}

/** 묶음 하나 */
function SectionView({ section }: { section: HouseSection }) {
  const titleId = `house-section-${section.id}`;
  return (
    <section aria-labelledby={titleId} className="space-y-3">
      <h2 id={titleId} className="text-base font-semibold">
        {section.title}
      </h2>
      <ul className="space-y-4">
        {section.findings.map((finding) => (
          <FindingItem key={finding.id} finding={finding} />
        ))}
      </ul>
    </section>
  );
}

/** 종합에 꼽은 줄들. 없으면 그리지 않는다 */
function SummaryList(props: { id: string; title: string; lines: readonly string[] }) {
  if (props.lines.length === 0) return null;
  return (
    <div className="space-y-1.5" data-house-summary={props.id}>
      <h2 className="text-base font-semibold">{props.title}</h2>
      <ul className="list-disc space-y-1 pl-5">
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
      <p className="rounded-md border p-4" data-house-waiting>
        세 가지를 고르면 그때부터 점수와 종합 풀이를 보여 드려요.
      </p>
    );
  }
  return (
    <div className="space-y-4">
      <ScoreBox titleId="house-score-title" title="우리 집 종합" result={score} note={summary} />
      <SummaryList id="good" title="든든한 점" lines={strengths.map((item) => item.title)} />
      <SummaryList id="todo" title="먼저 해 볼 일" lines={todos.map((item) => item.tip ?? '')} />
    </div>
  );
}

/** 공간 하나가 아니라 집 전체와 사람을 보는 묶음인지 */
function isWhole({ id }: HouseSection): boolean {
  return id === 'direction' || id === 'person';
}

/** 고른 답의 종합 풀이와 참고 (FR-HS-02~09) */
export function HouseReadingView({ form, mode }: { form: HouseForm; mode: ViewMode }) {
  const report = houseReportOf(form);
  return (
    <div className="space-y-6 text-sm leading-relaxed" data-house-reading>
      <Summary report={report} />
      {report.sections.filter(isWhole).map((section) => (
        <SectionView key={section.id} section={section} />
      ))}
      {form.person !== null && <PersonDirections person={form.person} />}
      {report.sections
        .filter((section) => !isWhole(section))
        .map((section) => (
          <SectionView key={section.id} section={section} />
        ))}
      <ReferenceSection content={houseReferenceOf(form)} showIds={mode === 'expert'} />
    </div>
  );
}
