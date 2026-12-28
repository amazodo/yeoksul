import type { Cast, IchingFocus, IchingPoint, IchingReading } from '@yeoksul/engine';
import type { HexagramRow } from '@yeoksul/knowledge';

import { EvidenceList } from '@/components/saju/interpretation-topic';
import {
  changedLinesOf,
  hexagramTitle,
  ichingEvidenceOf,
  ichingReadingOf,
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

/** 얻은 괘와 풀이 (FR-IC-03~05) */
export function IchingResult({ cast, mode }: { cast: Cast; mode: ViewMode }) {
  const reading = ichingReadingOf(cast, mode);
  const isExpert = mode === 'expert';
  return (
    <div className="space-y-6" data-iching-result>
      <CastHexagram which="original" cast={cast} reading={reading} />
      <ChangesSection method={reading.method} lines={reading.lines} />
      <CastHexagram which="changed" cast={cast} reading={reading} />
      <details key={mode} className="text-xs" data-evidence open={isExpert}>
        <summary className="cursor-pointer text-muted-foreground">근거 보기</summary>
        <div className="pt-1.5">
          <EvidenceList cards={ichingEvidenceOf(reading)} showIds={isExpert} />
        </div>
      </details>
    </div>
  );
}
