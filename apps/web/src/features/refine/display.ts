/**
 * 화면에 보일 해석 문단 고르기 (T5.7, FR-INT-05): AI가 다듬어 검사를 통과한 주제만 그 글을 쓰고,
 * 나머지(꺼짐·실패·시간 초과·한도·검사 실패·응답 모양 이상)는 규칙 원문을 그대로 보인다.
 */
import type { TopicInterpretation } from '@yeoksul/engine';

import type { RefineResponse, RefineSentence } from './contract';

/** 문단 글의 출처 */
export type TopicSource = 'ai' | 'rule';

/** 화면 문장 하나: 근거 카드 ID와 자료 ID (FR-INT-02), 학파에 따라 갈리는 카드인지 (FR-INT-07) */
export interface DisplaySentence {
  readonly text: string;
  readonly cardIds: readonly string[];
  readonly sourceIds: readonly string[];
  readonly schoolDependent: boolean;
}

/** 화면 문단 하나 */
export interface DisplayTopic extends Pick<
  TopicInterpretation,
  'topic' | 'title' | 'year' | 'omittedCardIds'
> {
  readonly sentences: readonly DisplaySentence[];
  readonly source: TopicSource;
}

/** 문단 머리 (주제·연도·뺀 카드) */
function headOf(topic: TopicInterpretation) {
  const { topic: id, title, year, omittedCardIds } = topic;
  return { topic: id, title, year, omittedCardIds };
}

/** 규칙 원문 문단 */
function ruleTopic(topic: TopicInterpretation): DisplayTopic {
  const sentences = topic.sentences.map(({ text, cardIds, sourceIds, schoolDependent }) => ({
    text,
    cardIds,
    sourceIds,
    schoolDependent,
  }));
  return { ...headOf(topic), sentences, source: 'rule' };
}

/** 카드 ID → 자료 ID (규칙 원문 문장에서 모은다) */
function sourcesByCard(topic: TopicInterpretation): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();
  for (const sentence of topic.sentences) {
    for (const id of sentence.cardIds) {
      const sources = map.get(id) ?? new Set<string>();
      sentence.sourceIds.forEach((source) => sources.add(source));
      map.set(id, sources);
    }
  }
  return map;
}

/** AI 문단. 규칙 원문에 없는 카드 ID가 있으면 null (서버 검사를 한 번 더 확인) */
function aiTopic(
  topic: TopicInterpretation,
  refined: readonly RefineSentence[],
): DisplayTopic | null {
  const sources = sourcesByCard(topic);
  if (refined.some((sentence) => sentence.cardIds.some((id) => !sources.has(id)))) return null;
  const dependent = new Set(
    topic.sentences.filter((s) => s.schoolDependent).flatMap((s) => s.cardIds),
  );
  const sentences = refined.map((sentence) => ({
    text: sentence.text,
    cardIds: sentence.cardIds,
    sourceIds: [...new Set(sentence.cardIds.flatMap((id) => [...(sources.get(id) ?? [])]))],
    schoolDependent: sentence.cardIds.some((id) => dependent.has(id)),
  }));
  return { ...headOf(topic), sentences, source: 'ai' };
}

/**
 * 조립 결과와 AI 응답으로 화면 문단을 만든다. 응답 주제는 문장이 있는 주제의 차례와 맞춘다
 * (refineRequestOf가 그 주제만 보낸다). 응답이 없거나 주제 수가 다르면 모두 규칙 원문이다.
 */
export function displayTopicsOf(
  ruleTopics: readonly TopicInterpretation[],
  response: RefineResponse | null,
): DisplayTopic[] {
  const filledCount = ruleTopics.filter((topic) => topic.sentences.length > 0).length;
  const refined = response?.ok === true && response.topics.length === filledCount ? response : null;
  let index = 0;
  return ruleTopics.map((topic) => {
    if (topic.sentences.length === 0) return ruleTopic(topic);
    const sentences = refined?.topics[index];
    index += 1;
    const ai = sentences === undefined || sentences === null ? null : aiTopic(topic, sentences);
    return ai ?? ruleTopic(topic);
  });
}

/** 문장의 '올해'를 '그해'로 바꾼다. 카드는 지금 연도를 두고 쓴 글이라, 다른 해에 그대로 쓰면 어긋난다 (T18.3) */
function asThatYear(topic: DisplayTopic): DisplayTopic {
  return {
    ...topic,
    sentences: topic.sentences.map((sentence) => ({
      ...sentence,
      text: sentence.text.replaceAll('올해는 ', '그해에는 ').replaceAll('올해', '그해'),
    })),
  };
}

/**
 * 고른 해가 지금 연도가 아닐 때: 운 문단만 고른 해의 규칙 원문으로 바꾼다 (T6.2).
 * AI 다듬기는 지금 연도로 한 번만 부르므로 다른 주제의 다듬은 글은 그대로 둔다.
 */
export function withPickedYear(
  shown: readonly DisplayTopic[],
  picked: readonly TopicInterpretation[],
): DisplayTopic[] {
  const year = picked.find((topic) => topic.topic === 'year');
  return shown.map((topic) =>
    topic.topic === 'year' && year !== undefined ? asThatYear(ruleTopic(year)) : topic,
  );
}

/** 새해 첫날부터 입춘까지: 지금이 든 사주 연도를 '올해'라고 부르지 않는다 (T18.5) */
export function withoutThisYear(shown: readonly DisplayTopic[]): DisplayTopic[] {
  return shown.map((topic) => (topic.topic === 'year' ? asThatYear(topic) : topic));
}

/** 다음 해의 운을 맨 뒤에 붙인다 (12월 1일부터 입춘까지, T18.5). AI로 다듬지 않은 규칙 원문이다 */
export function withNextYear(
  shown: readonly DisplayTopic[],
  next: readonly TopicInterpretation[],
): DisplayTopic[] {
  const year = next.filter((topic) => topic.topic === 'year');
  return [...shown, ...year.map((topic) => asThatYear(ruleTopic(topic)))];
}
