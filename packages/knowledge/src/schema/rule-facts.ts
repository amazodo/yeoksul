import {
  FIVE_ELEMENTS,
  STRENGTH_LEVELS,
  TEN_GOD_GROUPS,
  YONGSIN_RELATIONS,
  type FiveElement,
  type StrengthLevel,
  type TenGodGroup,
  type YongsinRelation,
} from './constants';

/** 원국 천간·지지 글자 수 (연·월·일·시 × 2) */
export const CHART_CHARACTER_COUNT = 8;

/** 일간을 뺀 원국 글자 수 (십신을 세는 글자) */
export const CHART_TEN_GOD_CHARACTER_COUNT = CHART_CHARACTER_COUNT - 1;

/**
 * 규칙 카드 조건이 쓰는 사실(fact) 이름 (T2.8).
 * 값은 엔진의 chartFacts가 원국에서 뽑는다. 이름이 늘면 여기와 chartFacts를 함께 고친다.
 */
export type RuleFactName =
  | 'chart.hourKnown'
  | 'chart.dayMaster.element'
  | 'chart.dayMaster.strength'
  | 'chart.yongsin.relation'
  | `chart.elements.${FiveElement}`
  | `chart.tenGodGroups.${TenGodGroup}`;

/** 사실 값의 종류: 참·거짓, 범위가 있는 정수, 정해진 낱말 */
export type RuleFactSpec =
  | { readonly kind: 'boolean'; readonly description: string }
  | {
      readonly kind: 'integer';
      readonly min: number;
      readonly max: number;
      readonly description: string;
    }
  | { readonly kind: 'enum'; readonly values: readonly string[]; readonly description: string };

/** 오행별 글자 수 사실 */
const ELEMENT_FACTS = Object.fromEntries(
  FIVE_ELEMENTS.map((element) => [
    `chart.elements.${element}`,
    {
      kind: 'integer',
      min: 0,
      max: CHART_CHARACTER_COUNT,
      description: '천간·지지 겉 글자 가운데 이 오행 수 (지장간 제외, 시각 모름이면 6글자 기준)',
    },
  ]),
) as Record<`chart.elements.${FiveElement}`, RuleFactSpec>;

/** 십신 묶음별 글자 수 사실 */
const TEN_GOD_GROUP_FACTS = Object.fromEntries(
  TEN_GOD_GROUPS.map((group) => [
    `chart.tenGodGroups.${group}`,
    {
      kind: 'integer',
      min: 0,
      max: CHART_TEN_GOD_CHARACTER_COUNT,
      description:
        '일간을 뺀 글자 가운데 이 십신 묶음 수 (지지는 정기 기준, 시각 모름이면 5글자 기준)',
    },
  ]),
) as Record<`chart.tenGodGroups.${TenGodGroup}`, RuleFactSpec>;

/** 사실 등록부: 이름 → 값 종류. 규칙 카드 검사(knowledge:check)와 엔진이 함께 쓴다 */
export const RULE_FACTS: Readonly<Record<RuleFactName, RuleFactSpec>> = {
  'chart.hourKnown': { kind: 'boolean', description: '출생 시각을 알아 시주가 있는지' },
  'chart.dayMaster.element': {
    kind: 'enum',
    values: FIVE_ELEMENTS,
    description: '일간의 오행',
  },
  'chart.dayMaster.strength': {
    kind: 'enum',
    values: STRENGTH_LEVELS,
    description: '일간 강약 (T3.3, 학파 프로파일의 득령 기준). balanced는 중화에 가까운 경계',
  },
  'chart.yongsin.relation': {
    kind: 'enum',
    values: YONGSIN_RELATIONS,
    description:
      '억부 용신과 조후 용신의 관계 (T3.8). 억부가 보류(특수 구조·중화)이면 eokbu-held·eokbu-undecided',
  },
  ...ELEMENT_FACTS,
  ...TEN_GOD_GROUP_FACTS,
};

/** 사실 값 (엔진의 chartFacts가 채운다). 이름마다 값의 타입이 RULE_FACTS의 종류와 같다 */
export type RuleFacts = Readonly<
  Record<'chart.hourKnown', boolean> &
    Record<'chart.dayMaster.element', FiveElement> &
    Record<'chart.dayMaster.strength', StrengthLevel> &
    Record<'chart.yongsin.relation', YongsinRelation> &
    Record<`chart.elements.${FiveElement}`, number> &
    Record<`chart.tenGodGroups.${TenGodGroup}`, number>
>;

/** 등록된 사실 이름인지 */
export function isRuleFactName(name: string): name is RuleFactName {
  return Object.hasOwn(RULE_FACTS, name);
}
