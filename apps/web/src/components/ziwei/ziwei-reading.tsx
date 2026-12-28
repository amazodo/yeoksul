import type { ZiweiChart, ZiweiPoint } from '@yeoksul/engine';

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
      <h3 className="font-semibold">{point.title}</h3>
      <p>{point.text}</p>
      {point.remedy !== null && (
        <p className="border-l-2 pl-3" data-remedy>
          <span className="font-semibold">해 볼 일</span> {point.remedy}
        </p>
      )}
    </div>
  );
}

/** 명궁과 신궁 풀이 (FR-ZW-04) */
export function LifeSection({ chart, mode }: ReadingProps) {
  const { majors, empty, helpers } = lifeReadingOf(chart, mode);
  const body = bodyReadingOf(chart, mode);
  return (
    <section aria-labelledby="ziwei-life-title" className="space-y-4 text-sm leading-relaxed">
      <h2 id="ziwei-life-title" className="text-base font-semibold">
        나를 보는 자리 (명궁)
      </h2>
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
        <h3 className="font-semibold">{body.point.title}</h3>
        <p>
          {body.palace.korean}({body.palace.theme})과 같은 자리예요. {body.point.text}
        </p>
      </div>
    </section>
  );
}

/** 네 가지 변화 (FR-ZW-05) */
export function TransformSection({ chart, mode }: ReadingProps) {
  return (
    <section aria-labelledby="ziwei-transform-title" className="space-y-3 text-sm leading-relaxed">
      <h2 id="ziwei-transform-title" className="text-base font-semibold">
        태어난 해가 붙인 네 가지 변화
      </h2>
      {transformReadingsOf(chart, mode).map(({ point, place }) => (
        <div key={point.cardId} className="space-y-0.5" data-ziwei-point={point.cardId}>
          <h3 className="font-semibold">{point.title}</h3>
          <p className="text-xs text-muted-foreground">{place}</p>
          <p>{point.text}</p>
        </div>
      ))}
    </section>
  );
}

/** 명궁이 아닌 열한 자리의 별 (접어 둠) */
export function OtherPalaces({ chart, mode }: ReadingProps) {
  return (
    <details className="text-sm leading-relaxed" data-ziwei-others>
      <summary className="cursor-pointer font-semibold">나머지 열한 자리의 별</summary>
      <p className="pt-2 text-xs text-muted-foreground">
        자리마다 놓인 별과 그 별의 핵심 말이에요. 그 자리에서 무슨 일이 생긴다는 뜻은 아니에요.
      </p>
      <dl className="space-y-2 pt-2">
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
    <div className="space-y-1" data-ziwei-factors={kind}>
      <h3 className="font-semibold">{title}</h3>
      <ul className="list-disc space-y-1 pl-5">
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
    <div className="space-y-4 text-sm leading-relaxed">
      <ScoreBox
        titleId="ziwei-score-title"
        title="내 명반의 점수"
        result={report.result}
        note={ZIWEI_SUMMARIES[report.result.grade]}
      />
      <FactorList kind="good" title="힘이 되는 것" factors={report.good} />
      <FactorList kind="care" title="살필 것" factors={report.care} />
    </div>
  );
}

/** 재물, 일, 바깥 활동의 흐름 (FR-ZW-08) */
export function AreaSection({ report }: { report: ZiweiReport }) {
  return (
    <section aria-labelledby="ziwei-area-title" className="space-y-3 text-sm leading-relaxed">
      <h2 id="ziwei-area-title" className="text-base font-semibold">
        재물, 일, 바깥 활동
      </h2>
      {report.areas.map(({ id, title, text }) => (
        <div key={id} className="space-y-0.5" data-ziwei-area={id}>
          <h3 className="font-semibold">{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </section>
  );
}
