/**
 * 재물·관계·건강 관리의 기본 풀이를 고르는 사실 (T17.5). 어느 사주에나 하나씩 나온다.
 * - 재물: 재성이 겉 글자에 몇인지와 일간의 강약
 * - 관계: 일지(배우자 자리) 본기의 십신. 성별을 보지 않는다
 * - 건강 관리: 두드러진 오행 하나와 비어 있는 오행
 * 말은 지식 표(topic-*)가 맡는다. 나누는 기준은 이 서비스가 정했다.
 */
import {
  FIVE_ELEMENTS,
  type FiveElement,
  type HealthPattern,
  type RuleFacts,
  type StrengthLevel,
  type TenGod,
  type WealthAmount,
} from '@yeoksul/knowledge';

import { branchAttributes } from '../ganji/attributes';
import type { FourPillars } from '../types/pillars';

/** 재성이 이만큼이면 많다고 본다 (재물 카드 wealth-heavy-weak-self와 같은 기준) */
const MANY_WEALTH = 3;
/** 가장 많은 오행이 이 수까지면 크게 앞선 것이 아니다 */
const EVEN_LIMIT = 2;
/** 강약이 고르고 빈 오행이 없으면 이 수까지도 고르다 (카드 health-elements-balanced와 같은 기준) */
const BALANCED_LIMIT = 3;
/** 빈 오행을 몇까지 말할지 */
const MISSING_LIMIT = 2;

/** 기본 풀이를 고르는 값 */
export interface TopicBaseFacts {
  readonly wealth: { readonly amount: WealthAmount; readonly strength: StrengthLevel };
  readonly spouse: TenGod;
  readonly health: {
    readonly pattern: HealthPattern;
    /** 두드러진 기운이 흘러가는 차례(상생)로. 시각을 모르면 시주에 있을 수 있어 비운다 */
    readonly missing: readonly FiveElement[];
  };
}

/** 재성의 많고 적음 */
function amountOf(count: number): WealthAmount {
  if (count === 0) return 'none';
  return count >= MANY_WEALTH ? 'many' : 'some';
}

/** start 다음부터 상생의 차례로 늘어놓은 오행 (start가 마지막) */
function flowAfter(start: FiveElement): FiveElement[] {
  const next = FIVE_ELEMENTS.indexOf(start) + 1;
  return [...FIVE_ELEMENTS.slice(next), ...FIVE_ELEMENTS.slice(0, next)];
}

/** 가장 많은 오행. 수가 같으면 태어난 달의 오행, 그다음은 달에서 흘러가는 차례가 가까운 쪽 */
function strongestElement(pillars: FourPillars, facts: RuleFacts): FiveElement {
  const season = branchAttributes(pillars.month.branch).element;
  const candidates = [season, ...flowAfter(season).slice(0, -1)];
  return candidates.reduce((best, element) =>
    facts[`chart.elements.${element}`] > facts[`chart.elements.${best}`] ? element : best,
  );
}

/** 건강 관리의 갈래와 빈 오행 */
function healthOf(pillars: FourPillars, facts: RuleFacts): TopicBaseFacts['health'] {
  const strongest = strongestElement(pillars, facts);
  const most = facts[`chart.elements.${strongest}`];
  const missing = flowAfter(strongest).filter(
    (element) => facts[`chart.elements.${element}`] === 0,
  );
  const balanced = facts['chart.dayMaster.strength'] === 'balanced';
  const even = balanced && most <= (missing.length === 0 ? BALANCED_LIMIT : EVEN_LIMIT);
  return {
    pattern: even ? 'even' : strongest,
    missing: pillars.hour === null ? [] : missing.slice(0, MISSING_LIMIT),
  };
}

/** 원국의 사실 값(chartFacts)에서 기본 풀이를 고르는 값을 뽑는다 */
export function topicBaseFactsOf(pillars: FourPillars, facts: RuleFacts): TopicBaseFacts {
  return {
    wealth: {
      amount: amountOf(facts['chart.tenGodGroups.jaeseong']),
      strength: facts['chart.dayMaster.strength'],
    },
    spouse: facts['chart.dayBranch.tenGod'],
    health: healthOf(pillars, facts),
  };
}
