'use client';

import type { CalculationResult } from '@yeoksul/engine';

import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { AppliedSettingsLine } from '@/components/saju/applied-settings-line';
import { NoInput } from '@/components/saju/no-input';
import { ZIWEI_TITLE } from '@/features/navigation/paths';
import {
  ZIWEI_CAUTION,
  ZIWEI_NO_HOUR,
  ziweiBirthNotes,
  ziweiChartFrom,
} from '@/features/ziwei/ziwei-view';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore } from '@/stores/view-mode-store';

import { PalaceChart } from './palace-chart';
import { LifeSection, OtherPalaces, TransformSection, ZiweiEvidence } from './ziwei-reading';

/** 넣지 않은 것과 그 까닭 (FR-ZW-07, 접어 둠) */
function OmittedNote() {
  return (
    <details className="text-sm leading-relaxed">
      <summary className="cursor-pointer text-muted-foreground">넣지 않은 것</summary>
      <div className="space-y-2 pt-2">
        <p>
          『자미두수전서』 한 책만 따랐어요. 천괴·천월은 책의 글자가 다른 책과 달라서, 화성·영성은
          시각마다 놓는 법을 찾지 못해서 뺐어요.
        </p>
        <p>
          별의 밝기와 열 해마다의 운은 아직 없어요. 그래서 요즘 자미두수 앱의 명반보다 별이 적고,
          별마다 붙는 변화도 다를 수 있어요.
        </p>
        <p>
          옛 책에는 수명, 병, 가난, 배우자의 흠을 정해 말하는 대목이 많아요. 그런 말은 옮기지
          않았어요.
        </p>
      </div>
    </details>
  );
}

/** 명반과 풀이. 시각을 모르면 까닭만 알린다 (FR-ZW-01) */
function ZiweiBody({ result }: { result: CalculationResult }) {
  const mode = useViewModeStore((state) => state.mode);
  const chart = ziweiChartFrom(result);
  if (chart === null) {
    return (
      <p className="rounded-md border p-4 text-sm leading-relaxed" data-ziwei-no-hour>
        {ZIWEI_NO_HOUR}
      </p>
    );
  }
  return (
    <>
      <AppliedSettingsLine options={result.options} mode={mode} />
      {ziweiBirthNotes(result, chart).map((note) => (
        <p key={note} className="rounded-md border p-3 text-sm leading-relaxed" data-ziwei-note>
          {note}
        </p>
      ))}
      <PalaceChart chart={chart} mode={mode} />
      <LifeSection chart={chart} mode={mode} />
      <TransformSection chart={chart} mode={mode} />
      <OtherPalaces chart={chart} mode={mode} />
      <ZiweiEvidence chart={chart} mode={mode} />
      <OmittedNote />
    </>
  );
}

/**
 * 자미두수 화면 (T14.4, FR-ZW-01~07). 내 사주는 결과 화면에서 계산해 둔 것을 쓴다.
 * 내 입력이 없으면(새로 고침·바로 열기) 첫 화면으로 안내한다
 */
export function ZiweiScreen() {
  const { entry, calculation } = useBirthInputStore();
  if (entry === null || calculation === null) return <NoInput />;
  const { outcome } = calculation;
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <ScreenHeading>{ZIWEI_TITLE}</ScreenHeading>
        <p className="text-sm leading-relaxed">{ZIWEI_CAUTION}</p>
      </header>
      {outcome.ok ? (
        <ZiweiBody result={outcome.result} />
      ) : (
        <p className="text-sm text-destructive">내 사주를 계산하지 못해 별을 놓을 수 없어요.</p>
      )}
      <BackToResult />
    </div>
  );
}
