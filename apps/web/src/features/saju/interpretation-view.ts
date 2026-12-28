/**
 * 주제별 해석 문단 재료 (T5.7 규칙 원문과 AI 대체, T5.8 근거 보기·빈 주제 안내).
 * 지금 학파 프로파일의 사실로 조립하고, 다른 프로파일과 견줘 학파 차이를 밝힌다 (T5.6).
 * 운 문단은 '운의 흐름'에서 고른 세운 연도 한 해를 본다 (고르기 전에는 지금 사주 연도, T6.2).
 * 계산은 모두 브라우저에서 한다 (NFR-PRIV-02).
 */
import {
  assembleInterpretation,
  branchAttributes,
  daeunHandoverIn,
  profileFactsOf,
  seunOf,
  stemAttributes,
  type BirthInput,
  type CalculationResult,
  type InterpretationMode,
  type InterpretationTopic,
  type Sex,
  type TopicInterpretation,
  type UtcInstant,
  type YearLuckRequest,
} from '@yeoksul/engine';
import { getSchoolProfile, listSchoolProfiles } from '@yeoksul/knowledge';
import type { RuleCard } from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';

import { elementLabel } from './labels';
import { daeunPillarAt, daeunViewOf, initialSeunYear, seunYearRangeOf } from './luck-view';
import { citationsLabel } from './yongsin-view';

const CARDS = listRuleCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

/** 근거 카드 하나: 카드 ID·제목·자료 (FR-INT-02·03) */
export interface EvidenceCard {
  readonly id: string;
  readonly title: string;
  /** 'DV-D34 「…」 · …' */
  readonly citations: string;
}

/** 카드 ID들의 근거 카드 (처음 나온 차례, 같은 카드는 한 번). 궁합은 궁합 카드 묶음을 넘긴다 (T10.5) */
export function evidenceCardsOf(
  cardIds: readonly string[],
  cardById: ReadonlyMap<string, RuleCard> = CARD_BY_ID,
): EvidenceCard[] {
  return [...new Set(cardIds)].flatMap((id) => {
    const card = cardById.get(id);
    if (card === undefined) return [];
    return [{ id, title: card.title, citations: citationsLabel(card.sources) }];
  });
}

/** 화면 문단의 머리 (주제·제목·연도) */
type TopicHead = Pick<TopicInterpretation, 'topic' | 'title' | 'year'>;

/** 주제 이름: 운 문단은 지금 연도면 '올해 운', 다른 해면 '2027년 운' */
export function topicLabelOf(topic: TopicHead, currentYear: number | null): string {
  if (topic.year === null || topic.year === currentYear) return topic.title;
  return `${String(topic.year)}년 운`;
}

/** 주제 제목: 올해 운은 연도를 붙인다 ('올해 운 (2026년)') */
export function topicHeadingOf(topic: TopicHead, currentYear: number | null): string {
  const label = topicLabelOf(topic, currentYear);
  return topic.year === currentYear && topic.year !== null
    ? `${label} (${String(topic.year)}년)`
    : label;
}

/** 운 문단 아래 안내: 연도는 '운의 흐름'에서 바꾼다 (T6.2) */
export const YEAR_TOPIC_HINT =
  "'운의 흐름' 칸에서 보고 싶은 해를 바꾸면 이 문단도 그해 운으로 바뀌어요.";

/** 그해 세운으로 들어오는 기운 (좋고 나쁨을 붙이지 않는 사실만, T7.5 RV-026. 낱말 풀이 없이 읽히게 T8.5 RV-051) */
export function yearEnergyText(year: number): string {
  const { stem, branch } = seunOf(year).ganji;
  const stemElement = elementLabel(stemAttributes(stem).element);
  const branchElement = elementLabel(branchAttributes(branch).element);
  const elements = stemElement === branchElement ? stemElement : `${stemElement}·${branchElement}`;
  return `${String(year)}년(${stem}${branch})은 ${elements} 기운이 들어오는 해예요.`;
}

/**
 * 맞는 카드가 없는 주제의 안내 (풀이를 지어내지 않고 비워 둔 까닭). label은 topicLabelOf.
 * 비어 있는 것이 '재물·인연이 없다'나 '나쁜 해'로 읽히지 않게 좋고 나쁨이 아님을 밝힌다 (T7.5 RV-025·026)
 */
export function emptyTopicNote(
  topic: InterpretationTopic,
  label: string,
  year: number | null = null,
): string {
  if (topic === 'year') {
    const energy = year === null ? '' : `${yearEnergyText(year)} `;
    return `${energy}${label}에는 이 사주에 맞춰 따로 짚어 드릴 풀이가 없어요. 좋거나 나쁜 해라는 뜻은 아니에요. '운의 흐름' 칸에서 그해 기운이 내 사주와 어떻게 만나는지 볼 수 있어요.`;
  }
  return `이 사주에는 ${label} 주제에서 두드러지게 짚을 짜임이 없어 따로 풀지 않았어요. 좋거나 나쁘다는 뜻은 아니에요.`;
}

/**
 * 운 문단으로 볼 해: 고른 해(없으면 지금이 든 사주 연도)와 그해 입춘의 대운·교운 여부.
 * 대운을 못 구하면 없음
 */
export function yearLuckRequestsOf(
  input: BirthInput,
  now: UtcInstant,
  picked?: number,
): YearLuckRequest[] {
  const view = daeunViewOf(input, now);
  if (view === null) return [];
  const daeun = view.calculation.primary;
  const year = picked ?? initialSeunYear(seunYearRangeOf(daeun.start.birth), now);
  const seun = seunOf(year);
  return [
    {
      year,
      daeun: daeunPillarAt(daeun, seun.start.instant)?.ganji ?? null,
      handover: daeunHandoverIn(daeun, seun) !== null,
    },
  ];
}

/** 풀이 없이 '보는 법에 따라 달라질 수 있다'만 남은 주제는 비운다: 무엇이 달라지는지 알 수 없다 (T10.5, T17.1) */
function withoutLoneSchoolNote(topic: TopicInterpretation): TopicInterpretation {
  const onlySchool = topic.sentences.every((sentence) => sentence.role === 'school');
  return onlySchool ? { ...topic, sentences: [] } : topic;
}

/** 지금 프로파일의 문단. 다른 프로파일과 견줘 학파 차이를 밝힌다. sex가 null이면 배우자 별을 읽지 않는다 */
function topicsOf(
  result: CalculationResult,
  years: readonly YearLuckRequest[],
  mode: InterpretationMode,
  sex: Sex | null,
): TopicInterpretation[] {
  const current = getSchoolProfile(result.options.profileId);
  const factsOf = (profile: typeof current) =>
    profileFactsOf(result.pillars, profile, years, result.monthTiming, sex);
  const others = listSchoolProfiles().filter((profile) => profile.id !== current.id);
  const topics = assembleInterpretation({
    cards: CARDS,
    profiles: [factsOf(current), ...others.map(factsOf)],
    mode,
  });
  return mode === 'easy' ? topics.map(withoutLoneSchoolNote) : topics;
}

/** 관계 문단 하나: 궁합 화면이 각자의 배우자 자리를 읽을 때 쓴다 (T10.5, FR-GH-05) */
export function relationshipTopicOf(
  result: CalculationResult,
  mode: InterpretationMode,
  sex: Sex | null,
): TopicInterpretation | undefined {
  return topicsOf(result, [], mode, sex).find((item) => item.topic === 'relationship');
}

/**
 * 결과 화면의 주제별 문단 (성격 → 적성·직업 → 재물 → 관계 → 건강 관리 → 운). year는 고른 세운 연도.
 * spouseStar가 켜져 있으면 관계 풀이에 성별로 배우자 별을 읽는다 (T8.4, 계산 설정)
 */
export function interpretationOf(
  input: BirthInput,
  result: CalculationResult,
  now: UtcInstant,
  mode: InterpretationMode,
  year?: number,
  spouseStar = true,
): TopicInterpretation[] {
  const years = yearLuckRequestsOf(input, now, year);
  return topicsOf(result, years, mode, spouseStar ? input.sex : null);
}
