import type { GunghapComparison, GunghapPoint, GunghapSection } from '@yeoksul/engine';

import { Remedy } from '@/components/fortune/remedy';
import { ScreenSection } from '@/components/layout/screen-section';
import { EvidenceOnly } from '@/components/saju/evidence-only';
import { EvidenceList } from '@/components/saju/interpretation-topic';
import {
  comparedRowsOf,
  elementNotesOf,
  gunghapEvidenceOf,
  gunghapReadingOf,
  pointTextOf,
  type GunghapResults,
} from '@/features/gunghap/gunghap-view';
import { readingModeOf, textModeOf } from '@/lib/feature-flags';
import type { ViewMode } from '@/stores/view-mode-store';

/** 궁합 풀이 한 점: 오행 이름, 풀이, 해 볼 방법. 전문가 모드는 카드·자료 ID (FR-GH-07) */
function PointItem(props: { point: GunghapPoint; mode: ViewMode; names: ViewMode }) {
  const { point, mode, names } = props;
  const notes = elementNotesOf(point.elements, names);
  const remedy = pointTextOf(point, 'remedy');
  return (
    <li className="space-y-2" data-gunghap-point={point.cardIds[0]}>
      {notes.length > 0 && (
        <p className="text-sm font-semibold text-primary">{notes.join(' · ')}</p>
      )}
      <p>{pointTextOf(point, 'reading')}</p>
      {remedy !== '' && <Remedy text={remedy} label="해 볼 방법" />}
      {mode === 'expert' && (
        <EvidenceOnly>
          <p className="text-xs break-words text-muted-foreground">
            카드 {point.cardIds.join(', ')} · 자료 {point.sourceIds.join(', ')}
          </p>
        </EvidenceOnly>
      )}
    </li>
  );
}

/** 묶음의 근거 카드. 쉬운 모드는 접어 둔다. 개수는 적지 않는다: 묶음끼리 견주면 점수처럼 읽힌다 (T10.3) */
function SectionEvidence({ section, mode }: { section: GunghapSection; mode: ViewMode }) {
  const cards = gunghapEvidenceOf(section.points.flatMap((point) => point.cardIds));
  if (mode === 'expert') {
    return (
      <div className="space-y-1" data-evidence>
        <p className="text-xs font-semibold">근거 카드</p>
        <EvidenceList cards={cards} showIds />
      </div>
    );
  }
  return (
    <details className="text-xs open:basis-full" data-evidence>
      <summary className="cursor-pointer text-muted-foreground">근거 보기</summary>
      <div className="pt-1.5">
        <EvidenceList cards={cards} showIds={false} />
      </div>
    </details>
  );
}

/** 잘 맞는 점·맞춰 갈 점·참고할 점 가운데 한 묶음 */
function ReadingSection(props: { section: GunghapSection; mode: ViewMode; names: ViewMode }) {
  const { section, mode, names } = props;
  const id = `gunghap-${section.kind}-title`;
  return (
    <ScreenSection titleId={id} title={section.title} data-gunghap-section={section.kind}>
      <ul className="space-y-6">
        {section.points.map((point) => (
          <PointItem key={point.cardIds.join()} point={point} mode={mode} names={names} />
        ))}
      </ul>
      <EvidenceOnly>
        <div className="mt-3">
          <SectionEvidence section={section} mode={mode} />
        </div>
      </EvidenceOnly>
    </ScreenSection>
  );
}

/** 궁합 풀이. 쉬운 모드에서 엇갈려 읽히는 카드를 뺐으면 그것을 알린다 */
export function GunghapReadingSections(props: { comparison: GunghapComparison; mode: ViewMode }) {
  const { comparison } = props;
  const mode = readingModeOf(props.mode);
  const { sections, omittedCardIds } = gunghapReadingOf(comparison, textModeOf(props.mode));
  return (
    <>
      {sections.map((section) => (
        <ReadingSection
          key={section.kind}
          section={section}
          mode={mode}
          // 놓는 모양이 같아도 오행 이름은 고른 모드의 말로 적는다 (T20.2)
          names={props.mode}
        />
      ))}
      {omittedCardIds.length > 0 && (
        <p className="text-xs text-muted-foreground" data-omitted>
          서로 엇갈려 읽히는 풀이는 하나만 남겼어요.
          <EvidenceOnly> 전문가 모드에서 모두 볼 수 있어요.</EvidenceOnly>
        </p>
      )}
    </>
  );
}

/** 전문가 모드: 비교한 글자·관계·등급. 파·해·원진은 이름만 보인다 (FR-GH-02·03·04) */
export function ComparedLetters(props: { results: GunghapResults; comparison: GunghapComparison }) {
  return (
    <ScreenSection titleId="gunghap-letters-title" title="비교한 글자">
      <dl className="space-y-3">
        {comparedRowsOf(props.results, props.comparison).map((row) => (
          <div key={row.label}>
            <dt className="text-xs font-semibold">{row.label}</dt>
            {row.lines.map((line) => (
              <dd key={line}>{line}</dd>
            ))}
          </div>
        ))}
      </dl>
    </ScreenSection>
  );
}
