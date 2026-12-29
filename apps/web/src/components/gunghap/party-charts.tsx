import { analyzeChart, type BirthInput, type CalculationResult } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';

import { BookSpread } from '@/components/layout/book-spread';
import { BandStage } from '@/components/layout/screen-band';
import { PAGE_TITLE_CLASS, ScreenSection } from '@/components/layout/screen-section';
import { cn } from '@/lib/utils';
import { CandidateList } from '@/components/saju/boundary-notice';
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
  const note = pillarChangeNote(result, party);
  if (note === null) return null;
  return (
    <div className="space-y-2 rounded-lg border border-notice-border bg-notice p-3 text-sm leading-relaxed">
      <p>{note}</p>
      <CandidateList result={result} mode={mode} />
    </div>
  );
}

/** 한 사람의 원국표 */
function PartyChart(props: {
  party: GunghapParty;
  input: BirthInput;
  result: CalculationResult;
  mode: ViewMode;
}) {
  const { party, input, result, mode } = props;
  const name = PARTY_NAMES[party];
  const variants = getSchoolProfile(result.options.profileId).tableVariants;
  return (
    <div className="space-y-3" data-party={party}>
      <div className="space-y-0.5">
        <h3 className={PAGE_TITLE_CLASS}>{name}</h3>
        <p className="text-xs text-muted-foreground md:text-sm">{describeInput(input)}</p>
      </div>
      <PillarChart
        pillars={result.pillars}
        analysis={analyzeChart(result.pillars, variants)}
        mode={mode}
        title={`${name}의 사주 원국표`}
      />
      <PillarChangeNotice party={party} result={result} mode={mode} />
    </div>
  );
}

/** 두 사람의 원국표를 펼친 책의 두 쪽에 놓는다 (T16.5) */
export function PartyCharts(props: {
  inputs: GunghapInputs;
  results: GunghapResults;
  mode: ViewMode;
}) {
  const { inputs, results, mode } = props;
  const hourNote = hourUnknownNote(results);
  const pageOf = (party: GunghapParty) => (
    <PartyChart party={party} input={inputs[party]} result={results[party]} mode={mode} />
  );
  return (
    <section aria-labelledby="gunghap-chart-title" className="text-band-foreground">
      <BandStage className="space-y-3 leading-relaxed">
        <h2 id="gunghap-chart-title" className={cn(PAGE_TITLE_CLASS, 'text-band-foreground')}>
          두 사람의 원국표
        </h2>
        <BookSpread left={pageOf('mine')} right={pageOf('partner')} even />
        <p className="text-xs text-band-muted md:text-sm">
          일주의 위 글자(붉은 테두리)는 그 사람을 나타내는 일간, 아래 글자는 배우자 자리인 일지예요.
        </p>
        {hourNote !== null && <p className="text-sm">{hourNote}</p>}
      </BandStage>
    </section>
  );
}

/** 필요한 기운이 무엇인지 한 줄 */
const NEEDED_NOTE =
  '필요한 기운(용신)은 사주의 치우침을 고르게 잡아 주는 오행이에요. 상대에게 많은 오행이 여기에 맞는지를 가장 먼저 견줘요.';

/** 각자에게 필요한 기운(용신). 카드 문장은 이름 없이 '필요한 기운'이라고만 해서 먼저 밝혀 둔다 (T10.4) */
export function NeededElements({ results }: { results: GunghapResults }) {
  return (
    <ScreenSection titleId="gunghap-needed-title" title="각자에게 필요한 기운" note={NEEDED_NOTE}>
      <dl className="grid grid-cols-2 gap-x-6">
        {neededElementsOf(results).map(({ party, element, reason }) => (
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
