import { analyzeChart, spouseStarSexOf, type CalculationResult } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';

import { ScreenSection } from '@/components/layout/screen-section';
import { InterpretationTopic } from '@/components/saju/interpretation-topic';
import type { GunghapInputs } from '@/features/gunghap/gunghap-card';
import {
  GUNGHAP_PARTIES,
  PARTY_NAMES,
  type GunghapParty,
  type GunghapResults,
} from '@/features/gunghap/gunghap-view';
import { displayTopicsOf } from '@/features/refine/display';
import { relationshipTopicOf } from '@/features/saju/interpretation-view';
import { luckContextOf } from '@/features/saju/luck-view';
import { topicBaseOf, type TopicBase } from '@/features/saju/topic-base';
import { readingModeOf } from '@/lib/feature-flags';
import { useCalcSettingsStore } from '@/stores/calc-settings-store';
import type { ViewMode } from '@/stores/view-mode-store';

/** 두 사람을 견준 말로 읽지 않게 하는 안내 */
const SPOUSE_NOTE = '두 사람을 견준 말이 아니라, 각자의 사주에서 관계를 읽은 풀이예요.';
/** 두 사람의 성별이 같을 때 배우자 별을 읽지 않은 까닭 (FR-GH-05) */
const SAME_SEX_NOTE =
  '배우자를 나타내는 기운을 보는 옛 규칙은 남녀 부부를 전제로 해서, 여기서는 배우자 자리만 읽었어요.';

/** 배우자 자리의 기본 풀이 (사주 결과의 관계와 같은 글, T17.5) */
function spouseBaseOf(result: CalculationResult): TopicBase | null {
  const variants = getSchoolProfile(result.options.profileId).tableVariants;
  const context = luckContextOf(result, analyzeChart(result.pillars, variants));
  return topicBaseOf(context, 'relationship');
}

/** 한 사람의 관계 문단 (규칙 원문만, AI로 다듬지 않는다 FR-GH-10) */
function PartyTopic(props: {
  party: GunghapParty;
  inputs: GunghapInputs;
  results: GunghapResults;
  mode: ViewMode;
}) {
  const { party, inputs, results, mode } = props;
  const spouseStar = useCalcSettingsStore((state) => state.spouseStar);
  const other = party === 'mine' ? 'partner' : 'mine';
  const sex = spouseStar ? spouseStarSexOf(inputs[party].sex, inputs[other].sex) : null;
  const topic = relationshipTopicOf(results[party], readingModeOf(mode), sex);
  const [shown] = topic === undefined ? [] : displayTopicsOf([topic], null);
  if (shown === undefined) return null;
  const named = { id: `gunghap-spouse-${party}`, heading: PARTY_NAMES[party] };
  return (
    <InterpretationTopic
      topic={shown}
      base={spouseBaseOf(results[party])}
      mode={mode}
      currentYear={null}
      named={named}
    />
  );
}

/**
 * 각자의 배우자 자리 (FR-GH-05): 궁합 풀이 뒤에 둔다. 조심할 말만 나오는 사람이 많아 앞에 두면
 * 두 사람 사이의 말처럼 읽힌다 (T10.4)
 */
export function SpousePlaces(props: {
  inputs: GunghapInputs;
  results: GunghapResults;
  mode: ViewMode;
}) {
  const sameSex = props.inputs.mine.sex === props.inputs.partner.sex;
  return (
    <ScreenSection
      titleId="gunghap-spouse-title"
      title="각자의 배우자 자리"
      note={sameSex ? `${SPOUSE_NOTE} ${SAME_SEX_NOTE}` : SPOUSE_NOTE}
      wide
    >
      <div className="grid gap-x-12 gap-y-7 md:grid-cols-2">
        {GUNGHAP_PARTIES.map((party) => (
          <PartyTopic key={party} party={party} {...props} />
        ))}
      </div>
    </ScreenSection>
  );
}
