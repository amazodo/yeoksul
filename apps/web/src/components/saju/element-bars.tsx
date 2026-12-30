'use client';

import type { FourPillars } from '@yeoksul/engine';
import { getSchoolProfile, type HiddenStemElementMethod } from '@yeoksul/knowledge';
import { useState } from 'react';

import { PAGE_TITLE_CLASS } from '@/components/layout/screen-section';
import { Button } from '@/components/ui/button';
import {
  ELEMENT_VIEWS,
  ELEMENT_VIEW_LABELS,
  HIDDEN_VIEW_NOTES,
  MAIN_FIRST_BASIS,
  MAIN_FIRST_SOURCE_IDS,
  elementView,
  type ElementBar,
  type ElementView,
} from '@/features/saju/element-view';
import { SECTION_GUIDES } from '@/features/saju/section-guides';
import { FEATURES } from '@/lib/feature-flags';
import { cn } from '@/lib/utils';
import type { ViewMode } from '@/stores/view-mode-store';

import { ELEMENT_BAR_CLASS } from './element-style';
import { SectionGuide } from './section-guide';

const PERCENT = 100;

/** 막대 한 칸의 너비 (%) */
function widthOf(value: number, total: number): string {
  return `${String(total === 0 ? 0 : (value / total) * PERCENT)}%`;
}

/** 오행 하나의 막대: 진한 몫 + 옅은 몫(지장간 여기·중기). 쉬운 모드의 다섯 기운도 같이 쓴다 (T20.1) */
export function ElementBarRow({ bar, total }: { bar: ElementBar; total: number }) {
  return (
    <li
      className="grid grid-cols-[4rem_1fr_3.5rem] items-center gap-2 text-sm md:text-base"
      aria-label={bar.description}
    >
      <span>{bar.label}</span>
      <span className="flex h-3.5 bg-muted md:h-5" aria-hidden="true">
        <span
          className={cn('block h-full', ELEMENT_BAR_CLASS[bar.element])}
          style={{ width: widthOf(bar.main, total) }}
        />
        <span
          data-part="hidden-extra"
          className={cn('block h-full opacity-40', ELEMENT_BAR_CLASS[bar.element])}
          style={{ width: widthOf(bar.extra, total) }}
        />
      </span>
      <span className="text-right tabular-nums" aria-hidden="true">
        {bar.text}
      </span>
    </li>
  );
}

/** 천간·지지 ↔ 지장간 포함 전환 */
function ViewToggle({
  view,
  onChange,
}: {
  view: ElementView;
  onChange: (view: ElementView) => void;
}) {
  return (
    <div role="group" aria-label="오행 분포 보기" className="flex rounded-lg bg-muted p-0.5">
      {ELEMENT_VIEWS.map((value) => (
        <Button
          key={value}
          type="button"
          size="sm"
          variant={view === value ? 'default' : 'ghost'}
          aria-pressed={view === value}
          className="h-7 tap-area px-2 text-xs touch:min-h-0"
          onClick={() => {
            onChange(value);
          }}
        >
          {ELEMENT_VIEW_LABELS[value]}
        </Button>
      ))}
    </div>
  );
}

/** 제목, 보기 전환, 무엇을 셌는지 */
function ElementHeader({
  view,
  onChange,
  caption,
}: {
  view: ElementView;
  onChange: (view: ElementView) => void;
  caption: string;
}) {
  return (
    <figcaption className="space-y-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="element-title" className={PAGE_TITLE_CLASS}>
          오행 분포
        </h2>
        <ViewToggle view={view} onChange={onChange} />
      </div>
      <SectionGuide>{SECTION_GUIDES.elements}</SectionGuide>
      <span className="block text-xs text-muted-foreground">{caption}</span>
    </figcaption>
  );
}

/** 지장간 포함 보기의 설명. 본기 위주의 근거와 자료 ID는 숨겨 둔다 (T17.1) */
function HiddenNote({ method, mode }: { method: HiddenStemElementMethod; mode: ViewMode }) {
  const basis =
    FEATURES.evidence && mode === 'expert' && method === 'main-first'
      ? ` ${MAIN_FIRST_BASIS} · ${MAIN_FIRST_SOURCE_IDS.join(', ')}`
      : '';
  return (
    <p className="text-xs text-muted-foreground">
      {HIDDEN_VIEW_NOTES[method]}
      {basis}
    </p>
  );
}

/** 오행 분포 막대 (FR-CHART-02, PRD 4.8 쉬운 모드의 오행 그래프). 지장간 포함 보기는 T2.4 */
export function ElementBars({
  pillars,
  profileId,
  mode,
}: {
  pillars: FourPillars;
  profileId: string;
  mode: ViewMode;
}) {
  const [view, setView] = useState<ElementView>('surface');
  const profile = getSchoolProfile(profileId);
  const method = profile.settings.elementDistribution.hiddenStems;
  const variant = profile.tableVariants['hidden-stems'];
  const model = elementView(pillars, { view, method, variant });
  return (
    <figure className="space-y-3 md:space-y-6" data-element-view={view}>
      <ElementHeader view={view} onChange={setView} caption={model.caption} />
      <ul className="space-y-2 md:space-y-4">
        {model.bars.map((bar) => (
          <ElementBarRow key={bar.element} bar={bar} total={model.total} />
        ))}
      </ul>
      {view === 'hidden' && <HiddenNote method={method} mode={mode} />}
    </figure>
  );
}
