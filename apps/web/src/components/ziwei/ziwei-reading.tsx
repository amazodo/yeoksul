import type { ZiweiChart, ZiweiPoint } from '@yeoksul/engine';

import { Remedy } from '@/components/fortune/remedy';
import { PAGE_TITLE_CLASS, ScreenSection } from '@/components/layout/screen-section';
import { cn } from '@/lib/utils';
import { ScoreBox } from '@/components/fortune/score-box';
import { ZIWEI_SUMMARIES, type ZiweiFactor, type ZiweiReport } from '@/features/ziwei/ziwei-report';
import {
  bodyReadingOf,
  hasMajorStar,
  lifeReadingOf,
  otherPalacesOf,
  palaceKeywordsOf,
  transformReadingsOf,
} from '@/features/ziwei/ziwei-view';
import type { ViewMode } from '@/stores/view-mode-store';

interface ReadingProps {
  chart: ZiweiChart;
  mode: ViewMode;
}

/** 별 풀이 하나와 해 볼 일 */
function StarPoint({ point }: { point: ZiweiPoint }) {
  return (
    <div className="space-y-1.5" data-ziwei-point={point.cardId}>
      <h3 className="text-lg font-semibold">{point.title}</h3>
      <p>{point.text}</p>
      {point.remedy !== null && <Remedy text={point.remedy} />}
    </div>
  );
}

/** 명궁과 신궁 풀이 (FR-ZW-04) */
export function LifeSection({ chart, mode }: ReadingProps) {
  const { majors, empty, helpers } = lifeReadingOf(chart, mode);
  const body = bodyReadingOf(chart, mode);
  return (
    <ScreenSection titleId="ziwei-life-title" title="나를 보는 자리 (명궁)">
      <div className="space-y-7">
        {majors.map((point) => (
          <StarPoint key={point.cardId} point={point} />
        ))}
        {empty !== null && (
          <div className="space-y-1.5">
            <StarPoint point={empty.point} />
            <p data-ziwei-opposite>맞은편 자리의 별: {empty.opposite}</p>
          </div>
        )}
        {helpers.map((point) => (
          <StarPoint key={point.cardId} point={point} />
        ))}
        <div className="space-y-1.5" data-ziwei-point={body.point.cardId}>
          <h3 className="text-lg font-semibold">{body.point.title}</h3>
          <p>
            {body.palace.korean}({body.palace.theme})과 같은 자리예요. {body.point.text}
          </p>
        </div>
      </div>
    </ScreenSection>
  );
}

/** 네 가지 변화 (FR-ZW-05) */
export function TransformSection({ chart, mode }: ReadingProps) {
  return (
    <ScreenSection titleId="ziwei-transform-title" title="태어난 해가 붙인 네 가지 변화" wide>
      <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {transformReadingsOf(chart, mode).map(({ point, place }) => (
          <div key={point.cardId} className="space-y-1" data-ziwei-point={point.cardId}>
            <h3 className="text-lg font-semibold">{point.title}</h3>
            <p className="text-sm text-muted-foreground">{place}</p>
            <p>{point.text}</p>
          </div>
        ))}
      </div>
    </ScreenSection>
  );
}

/** 명궁이 아닌 열한 자리의 별 (접어 둠) */
export function OtherPalaces({ chart, mode }: ReadingProps) {
  return (
    <details className="border-t border-primary/30 pt-5 leading-relaxed" data-ziwei-others>
      <summary className={cn(PAGE_TITLE_CLASS, 'cursor-pointer')}>나머지 열한 자리의 별</summary>
      <p className="pt-3 text-sm text-muted-foreground">
        자리마다 놓인 별과 그 별의 핵심 말이에요. 그 자리에서 무슨 일이 생긴다는 뜻은 아니에요.
      </p>
      <dl className="grid gap-x-10 gap-y-4 pt-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {otherPalacesOf(chart).map((item) => (
          <div key={item.palace.id}>
            <dt className="font-semibold">
              {item.palace.korean} <span className="font-normal">({item.palace.theme})</span>
            </dt>
            {!hasMajorStar(item) && <dd className="text-muted-foreground">큰 별 없음</dd>}
            {palaceKeywordsOf(item, mode).map((line) => (
              <dd key={line}>{line}</dd>
            ))}
          </div>
        ))}
      </dl>
    </details>
  );
}

/** 힘이 되는 것이나 살필 것의 목록 */
function FactorList(props: {
  kind: 'good' | 'care';
  title: string;
  factors: readonly ZiweiFactor[];
}) {
  const { kind, title, factors } = props;
  if (factors.length === 0) return null;
  return (
    <div className="space-y-2" data-ziwei-factors={kind}>
      <h3 className={PAGE_TITLE_CLASS}>{title}</h3>
      <ul className="space-y-2">
        {factors.map(({ theme, text }) => (
          <li key={`${theme}-${text}`}>
            <span className="font-semibold">{theme}</span> {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 점수와 종합 풀이 (FR-ZW-08) */
export function ZiweiSummary({ report }: { report: ZiweiReport }) {
  return (
    <div className="space-y-6 leading-relaxed md:space-y-8">
      <ScoreBox
        titleId="ziwei-score-title"
        title="내 명반의 점수"
        result={report.result}
        note={ZIWEI_SUMMARIES[report.result.grade]}
      />
      <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
        <FactorList kind="good" title="힘이 되는 것" factors={report.good} />
        <FactorList kind="care" title="살필 것" factors={report.care} />
      </div>
    </div>
  );
}

/** 재물, 일, 바깥 활동의 흐름 (FR-ZW-08) */
export function AreaSection({ report }: { report: ZiweiReport }) {
  return (
    <ScreenSection titleId="ziwei-area-title" title="재물, 일, 바깥 활동" wide>
      <div className="grid gap-x-10 gap-y-7 md:grid-cols-3">
        {report.areas.map(({ id, title, text }) => (
          <div key={id} className="space-y-1" data-ziwei-area={id}>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </ScreenSection>
  );
}
