/**
 * 주제별 해석 문단 재료 (T5.7: 규칙 원문과 AI 대체, 화면 다듬기는 T5.8).
 * 지금 학파 프로파일의 사실로 조립하고, 다른 프로파일과 견줘 학파 차이를 밝힌다 (T5.6).
 * 올해 운은 지금 사주 연도 하나만 본다. 계산은 모두 브라우저에서 한다 (NFR-PRIV-02).
 */
import {
  assembleInterpretation,
  daeunHandoverIn,
  profileFactsOf,
  seunOf,
  type BirthInput,
  type CalculationResult,
  type InterpretationMode,
  type TopicInterpretation,
  type UtcInstant,
  type YearLuckRequest,
} from '@yeoksul/engine';
import { getSchoolProfile, listSchoolProfiles } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';

import { daeunPillarAt, daeunViewOf, initialSeunYear, seunYearRangeOf } from './luck-view';

const CARDS = listRuleCards();

/** 올해 운으로 볼 해: 지금이 든 사주 연도와 그해 입춘의 대운·교운 여부 (대운을 못 구하면 없음) */
export function yearLuckRequestsOf(input: BirthInput, now: UtcInstant): YearLuckRequest[] {
  const view = daeunViewOf(input, now);
  if (view === null) return [];
  const daeun = view.calculation.primary;
  const year = initialSeunYear(seunYearRangeOf(daeun.start.birth), now);
  const seun = seunOf(year);
  return [
    {
      year,
      daeun: daeunPillarAt(daeun, seun.start.instant)?.ganji ?? null,
      handover: daeunHandoverIn(daeun, seun) !== null,
    },
  ];
}

/** 결과 화면의 주제별 문단 (성격 → 적성·직업 → 재물 → 관계 → 건강 관리 → 올해 운) */
export function interpretationOf(
  input: BirthInput,
  result: CalculationResult,
  now: UtcInstant,
  mode: InterpretationMode,
): TopicInterpretation[] {
  const years = yearLuckRequestsOf(input, now);
  const current = getSchoolProfile(result.options.profileId);
  const factsOf = (profile: typeof current) =>
    profileFactsOf(result.pillars, profile, years, result.monthTiming);
  const others = listSchoolProfiles().filter((profile) => profile.id !== current.id);
  return assembleInterpretation({
    cards: CARDS,
    profiles: [factsOf(current), ...others.map(factsOf)],
    mode,
  });
}
