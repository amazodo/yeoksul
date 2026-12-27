import { REGULAR_GYEOKGUK, type RegularGyeokguk } from './chart-judgments';
import {
  FIVE_ELEMENTS,
  STRENGTH_LEVELS,
  TEN_GOD_GROUPS,
  TEN_GODS,
  YONGSIN_RELATIONS,
  YONGSIN_ROLES,
  type FiveElement,
  type StrengthLevel,
  type TenGod,
  type TenGodGroup,
  type YongsinRelation,
} from './constants';

/** 원국 천간·지지 글자 수 (연·월·일·시 × 2) */
export const CHART_CHARACTER_COUNT = 8;

/** 일간을 뺀 원국 글자 수 (십신을 세는 글자) */
export const CHART_TEN_GOD_CHARACTER_COUNT = CHART_CHARACTER_COUNT - 1;

/** 운 천간·지지 오행의 억부 역할 (T4.7). none: 운을 넣지 않았거나 억부 용신을 정하지 않음(보류) */
export const LUCK_ROLES = [...YONGSIN_ROLES, 'none'] as const;
export type LuckRole = (typeof LUCK_ROLES)[number];

/**
 * 관계 풀이에서 읽은 배우자 별 (T8.4, RV-030·044). 남명은 재성, 여명은 관성이 明順일 때만 읽는다.
 * 성별을 쓰지 않거나(계산 설정에서 끔) 별을 읽지 않으면 none
 */
export const SPOUSE_STAR_KINDS = ['none', 'jaeseong', 'gwanseong'] as const;
export type SpouseStarKind = (typeof SPOUSE_STAR_KINDS)[number];

/** 오행이 몰렸다고 보는 원국 글자 수 (T5.4 건강 관리 카드 health-element-crowded와 같다) */
export const CROWDED_ELEMENT_COUNT = 4;

/** 운 천간·지지가 일간에게 무슨 십신 묶음인지 (T5.5). none: 운을 넣지 않음 */
export const LUCK_TEN_GOD_GROUPS = [...TEN_GOD_GROUPS, 'none'] as const;
export type LuckTenGodGroup = (typeof LUCK_TEN_GOD_GROUPS)[number];

/** 운 사실 이름 (T4.7·T5.5): 운 하나(대운·세운·월운)와 원국, 세운과 대운 사이, 올해 운 */
export type LuckRuleFactName =
  | 'luck.stem.role'
  | 'luck.branch.role'
  | 'luck.stem.tenGodGroup'
  | 'luck.branch.tenGodGroup'
  | 'luck.element.crowded'
  | 'luck.element.fills'
  | 'luck.element.fillsNeeded'
  | 'luck.year'
  | 'luck.handover'
  | 'luck.clash.day'
  | 'luck.clash.month'
  | 'luck.combination.dayMaster'
  | 'luck.group'
  | 'luck.versus.clash'
  | 'luck.versus.combination';

/**
 * 규칙 카드 조건이 쓰는 사실(fact) 이름 (T2.8).
 * 값은 엔진의 chartFacts가 원국에서 뽑는다. 이름이 늘면 여기와 chartFacts를 함께 고친다.
 */
export type RuleFactName =
  | 'chart.hourKnown'
  | 'chart.dayMaster.element'
  | 'chart.dayMaster.strength'
  | 'chart.yongsin.relation'
  | 'chart.gyeokguk'
  | 'chart.dayBranch.tenGod'
  | 'chart.dayBranch.role'
  | 'chart.dayBranch.clashed'
  | 'chart.spouseStar.kind'
  | 'chart.spouseStar.role'
  | `chart.elements.${FiveElement}`
  | `chart.tenGodGroups.${TenGodGroup}`
  | LuckRuleFactName;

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

/** 운 사실 (T4.7). 원국만 볼 때는 NO_LUCK_FACTS 값이다 */
const LUCK_FACTS: Readonly<Record<LuckRuleFactName, RuleFactSpec>> = {
  'luck.stem.role': {
    kind: 'enum',
    values: LUCK_ROLES,
    description:
      '운 천간 오행이 원국 억부에서 맡는 역할 (T4.3 역할 정의). 운이 없거나 억부 보류면 none',
  },
  'luck.branch.role': {
    kind: 'enum',
    values: LUCK_ROLES,
    description: '운 지지 오행이 원국 억부에서 맡는 역할. 운이 없거나 억부 보류면 none',
  },
  'luck.stem.tenGodGroup': {
    kind: 'enum',
    values: LUCK_TEN_GOD_GROUPS,
    description: '운 천간 오행이 일간에게 무슨 십신 묶음인지 (T5.5). 운이 없으면 none',
  },
  'luck.branch.tenGodGroup': {
    kind: 'enum',
    values: LUCK_TEN_GOD_GROUPS,
    description: '운 지지 오행(정기와 같다)이 일간에게 무슨 십신 묶음인지 (T5.5). 운이 없으면 none',
  },
  'luck.element.crowded': {
    kind: 'boolean',
    description: '운 천간이나 지지 오행이 원국에 이미 4글자 이상 있는 오행인지 (T5.5, 「疾病論」)',
  },
  'luck.element.fills': {
    kind: 'boolean',
    description: '운 천간이나 지지 오행이 원국에 없는 오행인지 (T5.5, 「疾病論」)',
  },
  'luck.element.fillsNeeded': {
    kind: 'boolean',
    description:
      '원국에 없는 운 오행이 억부에서 용신·희신인지 (T8.5, 「疾病」 原注 不特全而不缺 · 缺者宜缺: 비어 있던 기운이 들어온다고 늘 좋게 읽지 않는다)',
  },
  'luck.year': {
    kind: 'boolean',
    description: '세운(그해 운)으로 볼 때만 참 (T5.5 올해 운 카드). 대운·월운은 거짓',
  },
  'luck.handover': {
    kind: 'boolean',
    description: '그해(입춘부터 다음 입춘 전까지) 안에 대운이 바뀌는지 (T5.5, T4.8 결정 6)',
  },
  'luck.clash.day': { kind: 'boolean', description: '운 지지가 일지와 충하는지' },
  'luck.clash.month': { kind: 'boolean', description: '운 지지가 월지(월령)와 충하는지' },
  'luck.combination.dayMaster': { kind: 'boolean', description: '운 천간이 일간과 합하는지' },
  'luck.group': {
    kind: 'boolean',
    description:
      '운 지지가 원국 두 지지와 새로 삼합·방합을 이루는지 (원국만으로 이미 갖춘 것은 빼고)',
  },
  'luck.versus.clash': {
    kind: 'boolean',
    description: '세운과 대운이 천간이나 지지에서 충하는지 (세운을 대운과 함께 볼 때만)',
  },
  'luck.versus.combination': {
    kind: 'boolean',
    description: '세운과 대운이 천간 합이나 지지 육합을 이루는지 (세운을 대운과 함께 볼 때만)',
  },
};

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
  'chart.gyeokguk': {
    kind: 'enum',
    values: REGULAR_GYEOKGUK,
    description:
      '정격 격국 이름 (T3.6 취격). 학파 프로파일의 취격 기준·순서를 따르므로, 이 사실을 쓰는 카드는 학파 차이를 문장에 밝힌다 (FR-INT-07)',
  },
  'chart.dayBranch.tenGod': {
    kind: 'enum',
    values: TEN_GODS,
    description: '일지(배우자 자리) 정기의 십신 (T5.4, 『子平真詮』 「论妻子」 坐下)',
  },
  'chart.dayBranch.role': {
    kind: 'enum',
    values: LUCK_ROLES,
    description:
      '일지 오행이 원국 억부에서 맡는 역할 (T5.4, 운 역할과 같은 규칙). 억부 보류면 none. 학파 프로파일에 따라 달라진다',
  },
  'chart.dayBranch.clashed': {
    kind: 'boolean',
    description: '일지가 원국의 다른 지지와 충하는지 (T5.4, 「论妻子」 坐下刑冲)',
  },
  'chart.spouseStar.kind': {
    kind: 'enum',
    values: SPOUSE_STAR_KINDS,
    description:
      '읽은 배우자 별 (T8.4, 『滴天髓阐微』 「夫妻」 以财为妻·「女命章」 官星明顺). 남명 재성은 원국에 보일 때, 여명 관성은 투출·통근하고 지나치지 않을 때만. 성별을 쓰지 않으면 none',
  },
  'chart.spouseStar.role': {
    kind: 'enum',
    values: LUCK_ROLES,
    description:
      '배우자 별 오행이 원국 억부에서 맡는 역할 (T8.4). 별을 읽지 않았거나 억부 보류면 none. 학파 프로파일에 따라 달라진다',
  },
  ...ELEMENT_FACTS,
  ...TEN_GOD_GROUP_FACTS,
  ...LUCK_FACTS,
};

/** 운 사실 가운데 값이 enum인 것 (나머지는 참·거짓) */
type LuckEnumFactName =
  'luck.stem.role' | 'luck.branch.role' | 'luck.stem.tenGodGroup' | 'luck.branch.tenGodGroup';

/** 사실 값 (엔진의 chartFacts가 채운다). 이름마다 값의 타입이 RULE_FACTS의 종류와 같다 */
export type RuleFacts = Readonly<
  Record<'chart.hourKnown', boolean> &
    Record<'chart.dayMaster.element', FiveElement> &
    Record<'chart.dayMaster.strength', StrengthLevel> &
    Record<'chart.yongsin.relation', YongsinRelation> &
    Record<'chart.gyeokguk', RegularGyeokguk> &
    Record<'chart.dayBranch.tenGod', TenGod> &
    Record<'chart.dayBranch.role', LuckRole> &
    Record<'chart.dayBranch.clashed', boolean> &
    Record<'chart.spouseStar.kind', SpouseStarKind> &
    Record<'chart.spouseStar.role', LuckRole> &
    Record<`chart.elements.${FiveElement}`, number> &
    Record<`chart.tenGodGroups.${TenGodGroup}`, number> &
    Record<'luck.stem.role' | 'luck.branch.role', LuckRole> &
    Record<'luck.stem.tenGodGroup' | 'luck.branch.tenGodGroup', LuckTenGodGroup> &
    Record<Exclude<LuckRuleFactName, LuckEnumFactName>, boolean>
>;

/** 운을 넣지 않은 사실 값: 원국만 볼 때 (운 카드는 하나도 맞지 않는다) */
export const NO_LUCK_FACTS: Pick<RuleFacts, LuckRuleFactName> = {
  'luck.stem.role': 'none',
  'luck.branch.role': 'none',
  'luck.stem.tenGodGroup': 'none',
  'luck.branch.tenGodGroup': 'none',
  'luck.element.crowded': false,
  'luck.element.fills': false,
  'luck.element.fillsNeeded': false,
  'luck.year': false,
  'luck.handover': false,
  'luck.clash.day': false,
  'luck.clash.month': false,
  'luck.combination.dayMaster': false,
  'luck.group': false,
  'luck.versus.clash': false,
  'luck.versus.combination': false,
};

/** 등록된 사실 이름인지 */
export function isRuleFactName(name: string): name is RuleFactName {
  return Object.hasOwn(RULE_FACTS, name);
}
