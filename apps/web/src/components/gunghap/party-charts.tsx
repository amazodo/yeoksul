import { analyzeChart, type BirthInput, type CalculationResult } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';

import { BookSpread } from '@/components/layout/book-spread';
import { BandStage } from '@/components/layout/screen-band';
import { PAGE_TITLE_CLASS, ScreenSection } from '@/components/layout/screen-section';
import { cn } from '@/lib/utils';
import { CandidateList } from '@/components/saju/boundary-notice';
import { EasyChart } from '@/components/saju/easy-chart';
import { PillarChart } from '@/components/saju/pillar-chart';
import type { GunghapInputs } from '@/features/gunghap/gunghap-card';
import {
  hourUnknownNote,
  neededElementsOf,
  PARTY_NAMES,
  pillarChangeNote,
  type GunghapParty,
  type GunghapResults,
} from '@/features/gunghap/gunghap-view';
import { describeInput } from '@/features/saju/input-summary';
import type { ViewMode } from '@/stores/view-mode-store';

/** 경계 근처 출생이면 달라질 수 있는 기둥과 가능한 사주 (FR-CAL-11) */
function PillarChangeNotice(props: {
  party: GunghapParty;
  result: CalculationResult;
  mode: ViewMode;
}) {
  const { party, result, mode } = props;
  const note = pillarChangeNote(result, party, mode);
  if (note === null) return null;
  return (
    <div className="space-y-2 rounded-lg border border-notice-border bg-notice p-3 text-sm leading-relaxed">
      <p>{note}</p>
      <CandidateList result={result} mode={mode} />
    </div>
  );
}

/** 한 사람의 표: 쉬운 모드는 여덟 글자를 읽는 말로, 전문가 모드는 원국표 */
function PartyTable(props: { name: string; result: CalculationResult; mode: ViewMode }) {
  const { name, result, mode } = props;
  const { pillars, options } = result;
  if (mode === 'easy') {
    return <EasyChart pillars={pillars} title={`${name}의 여덟 글자`} owner={name} />;
  }
  const variants = getSchoolProfile(options.profileId).tableVariants;
  return (
    <PillarChart
      pillars={pillars}
      analysis={analyzeChart(pillars, variants)}
      title={`${name}의 사주 원국표`}
    />
  );
}

/** 한 사람의 이름과 입력, 표 */
function PartyChart(props: {
  party: GunghapParty;
  input: BirthInput;
  result: CalculationResult;
  mode: ViewMode;
}) {
  const { party, input, result, mode } = props;
  const name = PARTY_NAMES[party];
  return (
    <div className="space-y-3" data-party={party}>
      <div className="space-y-0.5">
        <h3 className={PAGE_TITLE_CLASS}>{name}</h3>
        <p className="text-xs text-muted-foreground md:text-sm">{describeInput(input)}</p>
      </div>
      <PartyTable name={name} result={result} mode={mode} />
      <PillarChangeNotice party={party} result={result} mode={mode} />
    </div>
  );
}

/** 표의 제목과 읽는 법. 쉬운 모드는 기둥 이름 없이 (T20.2) */
const CHART_TEXTS: Readonly<Record<ViewMode, { readonly title: string; readonly note: string }>> = {
  easy: {
    title: '두 사람의 여덟 글자',
    note: '붉은 테두리가 그 사람이고, 바로 아래 칸이 배우자 자리예요.',
  },
  expert: {
    title: '두 사람의 원국표',
    note: '일주의 위 글자(붉은 테두리)는 그 사람을 나타내는 일간, 아래 글자는 배우자 자리인 일지예요.',
  },
};

/** 두 사람의 원국표를 펼친 책의 두 쪽에 놓는다 (T16.5) */
export function PartyCharts(props: {
  inputs: GunghapInputs;
  results: GunghapResults;
  mode: ViewMode;
}) {
  const { inputs, results, mode } = props;
  const hourNote = hourUnknownNote(results, mode);
  const { title, note } = CHART_TEXTS[mode];
  const pageOf = (party: GunghapParty) => (
    <PartyChart party={party} input={inputs[party]} result={results[party]} mode={mode} />
  );
  return (
    <section aria-labelledby="gunghap-chart-title" className="text-band-foreground">
      <BandStage className="space-y-3 leading-relaxed">
        <h2 id="gunghap-chart-title" className={cn(PAGE_TITLE_CLASS, 'text-band-foreground')}>
          {title}
        </h2>
        <BookSpread left={pageOf('mine')} right={pageOf('partner')} even />
        <p className="text-xs text-band-muted md:text-sm">{note}</p>
        {hourNote !== null && <p className="text-sm">{hourNote}</p>}
      </BandStage>
    </section>
  );
}

/** 필요한 기운이 무엇인지 한 줄 */
const NEEDED_NOTES: Readonly<Record<ViewMode, string>> = {
  easy: '치우친 사주를 고르게 잡아 주는 기운이에요. 상대가 이 기운을 넉넉히 가졌는지를 가장 먼저 봐요.',
  expert:
    '필요한 기운(용신)은 사주의 치우침을 고르게 잡아 주는 오행이에요. 상대에게 많은 오행이 여기에 맞는지를 가장 먼저 견줘요.',
};

/** 각자에게 필요한 기운(용신). 카드 문장은 이름 없이 '필요한 기운'이라고만 해서 먼저 밝혀 둔다 (T10.4) */
export function NeededElements({ results, mode }: { results: GunghapResults; mode: ViewMode }) {
  return (
    <ScreenSection
      titleId="gunghap-needed-title"
      title="각자에게 필요한 기운"
      note={NEEDED_NOTES[mode]}
    >
      <dl className="grid grid-cols-2 gap-x-6">
        {neededElementsOf(results, mode).map(({ party, element, reason }) => (
          <div key={party} className="space-y-1" data-needed={party}>
            <dt className="text-sm font-semibold">{PARTY_NAMES[party]}</dt>
            <dd
              className={cn(
                element !== null && 'font-display text-3xl font-bold text-primary md:text-5xl',
              )}
            >
              {element ?? reason}
            </dd>
          </div>
        ))}
      </dl>
    </ScreenSection>
  );
}
