/**
 * 주제의 기본 풀이 (T17.5): 어느 사주에나 나오는 적성·직업(T18.6), 재물·관계·건강 관리와 고른 해의 운.
 * 규칙 카드로 조립한 풀이(interpretation-view.ts)는 이 뒤에 덧붙인다. AI에 보내지 않는다.
 */
import {
  seunOf,
  topicBaseFactsOf,
  type InterpretationTopic,
  type TopicBaseFacts,
} from '@yeoksul/engine';
import { getTopicRows } from '@yeoksul/knowledge/topics';

import { careerBaseOf } from './career-base';
import type { LuckContext } from './luck-view';
import { luckTextsOf, type LuckTexts } from './moment-luck';

/** 기본 풀이의 글. 오늘·이번 달의 운과 모양이 같다 */
export type TopicBase = LuckTexts;

/** 표의 한 묶음 */
interface BaseRow {
  readonly headline: string;
  readonly text: string;
  readonly caution: string;
  readonly tip: string;
}

/** 표의 한 묶음을 글로. extra는 조심할 점 뒤에 붙인다 */
function baseOf(row: BaseRow | undefined, extra: readonly string[] = []): TopicBase {
  if (row === undefined) throw new Error('기본 풀이 표에 맞는 행이 없습니다');
  const { headline, text, caution, tip } = row;
  return { headline, paragraphs: [[text, caution, ...extra].join(' ')], areas: [], tip };
}

/** 재물: 돈의 기운이 많고 적음과 내 힘 */
function wealthBase({ amount, strength }: TopicBaseFacts['wealth']): TopicBase {
  const rows = getTopicRows('topic-wealth');
  return baseOf(rows.find((row) => row.amount === amount && row.strength === strength));
}

/** 건강 관리: 두드러진 기운의 생활 습관과, 비어 있는 기운을 챙기는 말 */
function healthBase({ pattern, missing }: TopicBaseFacts['health']): TopicBase {
  const lines = getTopicRows('topic-health-missing');
  const extra = missing.flatMap((element, index) =>
    lines
      .filter((row) => row.element === element)
      .map((row) => (index === 0 ? row.text : row.next)),
  );
  return baseOf(
    getTopicRows('topic-health').find((row) => row.pattern === pattern),
    extra,
  );
}

/** 주제 하나의 기본 풀이. 성격은 규칙 카드가 늘 있어 두지 않는다. moveYears는 옮길 때를 견줄 해들 (적성·직업) */
export function topicBaseOf(
  context: LuckContext,
  topic: InterpretationTopic,
  year: number | null = null,
  moveYears: readonly number[] = [],
): TopicBase | null {
  const facts = topicBaseFactsOf(context.pillars, context.facts);
  switch (topic) {
    case 'career':
      return careerBaseOf(context, moveYears);
    case 'wealth':
      return wealthBase(facts.wealth);
    case 'relationship':
      return baseOf(getTopicRows('topic-spouse').find((row) => row.god === facts.spouse));
    case 'health':
      return healthBase(facts.health);
    case 'year':
      return year === null ? null : luckTextsOf(context, seunOf(year).ganji, 'year');
    default:
      return null;
  }
}
