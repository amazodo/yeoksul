import { analyzeChart, type BirthInput, type CalculationResult } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';

import { CandidateList } from '@/components/saju/boundary-notice';
import { PillarChart } from '@/components/saju/pillar-chart';
import {
  GUNGHAP_PARTIES,
  hourUnknownNote,
  neededElementsOf,
  PARTY_NAMES,
  pillarChangeNote,
  type GunghapParty,
  type GunghapResults,
} from '@/features/gunghap/gunghap-view';
import { describeInput } from '@/features/saju/input-summary';
import type { ViewMode } from '@/stores/view-mode-store';

/** 두 사람의 입력 */
export type GunghapInputs = Readonly<Record<GunghapParty, BirthInput>>;

/** 경계 근처 출생이면 달라질 수 있는 기둥과 가능한 사주 (FR-CAL-11) */
function PillarChangeNotice({ party, result }: { party: GunghapParty; result: CalculationResult }) {
  const note = pillarChangeNote(result, party);
  if (note === null) return null;
  return (
    <div className="space-y-2 rounded-lg border border-notice-border bg-notice p-3 text-sm leading-relaxed">
      <p>{note}</p>
      <CandidateList result={result} />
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
    <div className="space-y-2" data-party={party}>
      <h3 className="text-sm font-semibold">{name}</h3>
      <p className="text-xs text-muted-foreground">{describeInput(input)}</p>
      <PillarChart
        pillars={result.pillars}
        analysis={analyzeChart(result.pillars, variants)}
        mode={mode}
        title={`${name}의 사주 원국표`}
      />
      <PillarChangeNotice party={party} result={result} />
    </div>
  );
}

/** 두 사람의 원국표. 넓은 화면에서는 나란히 둔다 */
export function PartyCharts(props: {
  inputs: GunghapInputs;
  results: GunghapResults;
  mode: ViewMode;
}) {
  const { inputs, results, mode } = props;
  const hourNote = hourUnknownNote(results);
  return (
    <section aria-labelledby="gunghap-chart-title" className="space-y-3">
      <h2 id="gunghap-chart-title" className="font-semibold">
        두 사람의 원국표
      </h2>
      <div className="grid gap-5 md:grid-cols-2">
        {GUNGHAP_PARTIES.map((party) => (
          <PartyChart
            key={party}
            party={party}
            input={inputs[party]}
            result={results[party]}
            mode={mode}
          />
        ))}
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        일주의 위 글자(굵은 테두리)는 그 사람을 나타내는 일간, 아래 글자는 배우자 자리인 일지예요.
      </p>
      {hourNote !== null && <p className="text-sm leading-relaxed">{hourNote}</p>}
    </section>
  );
}

/** 각자에게 필요한 기운(용신). 카드 문장은 이름 없이 '필요한 기운'이라고만 해서 먼저 밝혀 둔다 (T10.4) */
export function NeededElements({ results }: { results: GunghapResults }) {
  return (
    <section aria-labelledby="gunghap-needed-title" className="space-y-2">
      <h2 id="gunghap-needed-title" className="font-semibold">
        각자에게 필요한 기운
      </h2>
      <p className="text-xs leading-relaxed text-muted-foreground">
        필요한 기운(용신)은 사주의 치우침을 고르게 잡아 주는 오행이에요. 상대에게 많은 오행이 여기에
        맞는지를 가장 먼저 견줘요.
      </p>
      <dl className="space-y-1.5 text-sm leading-relaxed">
        {neededElementsOf(results).map(({ party, element, reason }) => (
          <div key={party} className="flex gap-3" data-needed={party}>
            <dt className="w-9 shrink-0 font-semibold">{PARTY_NAMES[party]}</dt>
            <dd>{element ?? reason}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
