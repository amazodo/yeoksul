import type { Cast, IchingFocus, IchingPoint, IchingReading } from '@yeoksul/engine';
import type { HexagramRow } from '@yeoksul/knowledge';

import { Remedy } from '@/components/fortune/remedy';
import { ScreenSection } from '@/components/layout/screen-section';
import { ReferenceSection } from '@/components/fortune/reference-section';
import { ScoreBox } from '@/components/fortune/score-box';
import {
  changedLinesOf,
  CHANGES_INTRO,
  HEXAGRAM_INTRO,
  hexagramKoreanName,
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
      {point.remedy !== null && <Remedy text={point.remedy} />}
    </div>
  );
}

/** 괘 그림 하나의 재료 */
interface HexagramProps {
  row: HexagramRow;
  lines: readonly FigureLine[];
  note: string;
  mode: ViewMode;
}

/** 괘 그림과 이름, 읽는 자리. 쉬운 모드는 뜻을 크게, 괘의 이름을 작게 적는다 */
function HexagramHeader(props: HexagramProps) {
  const title = hexagramTitle(props.row, props.mode);
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <HexagramFigure lines={props.lines} name={title} />
      <div className="min-w-0">
        <p className="text-xl font-semibold" data-hexagram-title>
          {title}
          {props.mode === 'easy' && (
            <span className="ml-1 text-sm font-normal text-muted-foreground">
              {` ${hexagramKoreanName(props.row)}`}
            </span>
          )}
        </p>
        <p className="text-sm text-muted-foreground">{props.note}</p>
        {props.lines.some((line) => line.changing) && (
          <p className="text-sm text-muted-foreground">속이 빈 줄이 변하는 자리예요</p>
        )}
      </div>
    </div>
  );
}

/** 괘 하나: 그림, 이름, 풀이 */
function HexagramSection({
  titleId,
  heading,
  points,
  ...header
}: HexagramProps & { titleId: string; heading: string; points: readonly IchingPoint[] }) {
  return (
    <ScreenSection titleId={titleId} title={heading}>
      <div className="space-y-4">
        <HexagramHeader {...header} />
        {points.map((point) => (
          <PointText key={point.cardId} point={point} />
        ))}
      </div>
    </ScreenSection>
  );
}

/** 이번에 읽을 글의 풀이 (FR-IC-07). 원문과 길흉의 말은 참고에 적는다 */
function ReadingTexts({ texts }: { texts: readonly ReadingTextView[] }) {
  return (
    <ScreenSection titleId="iching-texts-title" title="이번에 읽을 글">
      <ul className="space-y-5">
        {texts.map(({ id, label, isMain, easy }) => (
          <li key={id} className="space-y-1" data-reading-text={id}>
            <p className="text-sm font-semibold text-primary">
              {label}
              {isMain && ' (주로 읽어요)'}
            </p>
            <p>{easy ?? '풀이는 그 괘의 칸에 있어요.'}</p>
          </li>
        ))}
      </ul>
    </ScreenSection>
  );
}

/** 읽는 법과 변하는 자리. 쉬운 모드는 읽는 법 대신 변하는 자리가 무엇인지 말하고, 변하는 자리가 없으면 비운다 */
function ChangesSection({ reading, mode }: { reading: IchingReading; mode: ViewMode }) {
  const isEasy = mode === 'easy';
  if (isEasy && reading.lines.length === 0) return null;
  const points = isEasy ? reading.lines : [...reading.method, ...reading.lines];
  return (
    <ScreenSection titleId="iching-changes-title" title="변하는 자리">
      <div className="space-y-4">
        {isEasy && <p className="text-sm text-muted-foreground">{CHANGES_INTRO}</p>}
        {points.map((point) => (
          <PointText key={point.cardId} point={point} />
        ))}
      </div>
    </ScreenSection>
  );
}

/** 처음 나온 괘나 바뀐 괘 (바뀐 괘가 없으면 아무것도 그리지 않는다) */
function CastHexagram(props: {
  which: 'original' | 'changed';
  cast: Cast;
  reading: IchingReading;
  mode: ViewMode;
}) {
  const { which, cast, reading, mode } = props;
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
      mode={mode}
    />
  );
}

/** 얻은 괘와 점수, 풀이 (FR-IC-03~08) */
export function IchingResult({ cast, mode }: { cast: Cast; mode: ViewMode }) {
  const reading = ichingReadingOf(cast);
  const { result, texts } = ichingScoreOf(cast);
  return (
    <div className="space-y-9 md:space-y-14" data-iching-result>
      <ScoreBox titleId="iching-score-title" title="이번 점의 점수" result={result} />
      {mode === 'easy' && (
        <p className="border-l-2 border-primary/40 pl-4 text-muted-foreground" data-hexagram-intro>
          {HEXAGRAM_INTRO}
        </p>
      )}
      <CastHexagram which="original" cast={cast} reading={reading} mode={mode} />
      <ChangesSection reading={reading} mode={mode} />
      <ReadingTexts texts={texts} />
      <CastHexagram which="changed" cast={cast} reading={reading} mode={mode} />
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
