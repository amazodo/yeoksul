import type { Cast, IchingFocus, IchingPoint, IchingReading } from '@yeoksul/engine';
import type { HexagramRow } from '@yeoksul/knowledge';

import { ReferenceSection } from '@/components/fortune/reference-section';
import { ScoreBox } from '@/components/fortune/score-box';
import {
  changedLinesOf,
  hexagramTitle,
  ichingReadingOf,
  ichingReferenceOf,
  ichingScoreOf,
  type ReadingTextView,
} from '@/features/iching/iching-view';
import type { ViewMode } from '@/stores/view-mode-store';

import { HexagramFigure, type FigureLine } from './hexagram-figure';

/** 괘마다 붙이는 말: 중심으로 읽을 괘인지 */
const FOCUS_NOTES: Readonly<Record<'original' | 'changed', Record<IchingFocus, string>>> = {
  original: { original: '이 괘를 중심으로 읽어요', both: '지금의 바탕', changed: '지나온 바탕' },
  changed: { original: '나아가는 쪽', both: '나아가는 쪽', changed: '이 괘를 중심으로 읽어요' },
};

/** 풀이 문장 하나와 해 볼 일 */
function PointText({ point }: { point: IchingPoint }) {
  return (
    <div className="space-y-1.5" data-iching-point={point.cardId}>
      <p>{point.text}</p>
      {point.remedy !== null && (
        <p className="border-l-2 pl-3" data-remedy>
          <span className="font-semibold">해 볼 일</span> {point.remedy}
        </p>
      )}
    </div>
  );
}

/** 괘 그림과 이름, 읽는 자리 */
function HexagramHeader(props: { row: HexagramRow; lines: readonly FigureLine[]; note: string }) {
  const title = hexagramTitle(props.row);
  return (
    <div className="flex items-center gap-4">
      <HexagramFigure lines={props.lines} name={title} />
      <div className="min-w-0">
        <p className="font-semibold" data-hexagram-title>
          {title}
        </p>
        <p className="text-xs text-muted-foreground">{props.note}</p>
        {props.lines.some((line) => line.changing) && (
          <p className="text-xs text-muted-foreground">점이 찍힌 줄이 변하는 자리예요</p>
        )}
      </div>
    </div>
  );
}

/** 괘 하나: 그림, 이름, 풀이 */
function HexagramSection(props: {
  titleId: string;
  heading: string;
  note: string;
  row: HexagramRow;
  lines: readonly FigureLine[];
  points: readonly IchingPoint[];
}) {
  return (
    <section aria-labelledby={props.titleId} className="space-y-3 text-sm leading-relaxed">
      <h2 id={props.titleId} className="text-base font-semibold">
        {props.heading}
      </h2>
      <HexagramHeader row={props.row} lines={props.lines} note={props.note} />
      {props.points.map((point) => (
        <PointText key={point.cardId} point={point} />
      ))}
    </section>
  );
}

/** 이번에 읽을 글의 풀이 (FR-IC-07). 원문과 길흉의 말은 참고에 적는다 */
function ReadingTexts({ texts }: { texts: readonly ReadingTextView[] }) {
  return (
    <section aria-labelledby="iching-texts-title" className="space-y-3 text-sm leading-relaxed">
      <h2 id="iching-texts-title" className="text-base font-semibold">
        이번에 읽을 글
      </h2>
      <ul className="space-y-3">
        {texts.map(({ id, label, isMain, easy }) => (
          <li key={id} className="space-y-1" data-reading-text={id}>
            <p className="text-xs font-semibold">
              {label}
              {isMain && ' (주로 읽어요)'}
            </p>
            <p>{easy ?? '풀이는 그 괘의 칸에 있어요.'}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 읽는 법과 변하는 자리 */
function ChangesSection(props: { method: readonly IchingPoint[]; lines: readonly IchingPoint[] }) {
  return (
    <section aria-labelledby="iching-changes-title" className="space-y-3 text-sm leading-relaxed">
      <h2 id="iching-changes-title" className="text-base font-semibold">
        변하는 자리
      </h2>
      {[...props.method, ...props.lines].map((point) => (
        <PointText key={point.cardId} point={point} />
      ))}
    </section>
  );
}

/** 처음 나온 괘나 바뀐 괘 (바뀐 괘가 없으면 아무것도 그리지 않는다) */
function CastHexagram(props: {
  which: 'original' | 'changed';
  cast: Cast;
  reading: IchingReading;
}) {
  const { which, cast, reading } = props;
  const row = cast[which];
  if (row === null) return null;
  return (
    <HexagramSection
      titleId={`iching-${which}-title`}
      heading={which === 'original' ? '처음 나온 괘' : '바뀐 괘'}
      note={FOCUS_NOTES[which][reading.focus]}
      row={row}
      lines={which === 'original' ? cast.lines : changedLinesOf(cast)}
      points={reading[which]}
    />
  );
}

/** 얻은 괘와 점수, 풀이 (FR-IC-03~08) */
export function IchingResult({ cast }: { cast: Cast }) {
  const reading = ichingReadingOf(cast);
  const { result, texts } = ichingScoreOf(cast);
  return (
    <div className="space-y-6" data-iching-result>
      <ScoreBox titleId="iching-score-title" title="이번 점의 점수" result={result} />
      <CastHexagram which="original" cast={cast} reading={reading} />
      <ChangesSection method={reading.method} lines={reading.lines} />
      <ReadingTexts texts={texts} />
      <CastHexagram which="changed" cast={cast} reading={reading} />
    </div>
  );
}

/** 맨 아래 참고 칸 */
export function IchingReference({ cast, mode }: { cast: Cast | null; mode: ViewMode }) {
  const reading = cast === null ? null : ichingReadingOf(cast);
  return (
    <ReferenceSection content={ichingReferenceOf(cast, reading)} showIds={mode === 'expert'} />
  );
}
