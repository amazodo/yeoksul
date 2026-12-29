/**
 * 궁합 카드 조건이 쓰는 사실 (T10.3, FR-GH-02~04). 두 사람 사이의 사실이라 원국 사실(RULE_FACTS)과 나눈다.
 * mine은 내가 상대에게서 받는 것, partner는 상대가 나에게서 받는 것이다.
 * 값은 엔진의 gunghapFacts가 채운다. 이름이 늘면 여기와 gunghapFacts를 함께 고친다.
 */
import type { RuleFactSpec } from './rule-facts';

/** 궁합 카드 문서 ID (data/rules/gunghap.yaml). 이 문서만 궁합 사실을 쓰고, 생성 파일도 따로 나온다 */
export const GUNGHAP_DOCUMENT_ID = 'gunghap';

/**
 * 필요한 기운 등급, 좋은 순서 (T10.2, 『命理探原』 「論男女合婚」).
 * fills: 필요한 오행 / supports: 그것을 낳는 오행 / assists: 같은 방향의 나머지 /
 * none: 채워 주는 점이 뚜렷하지 않음 (해롭다는 뜻이 아니다)
 */
export const NEEDED_ELEMENT_GRADES = ['fills', 'supports', 'assists', 'none'] as const;
export type NeededElementGrade = (typeof NEEDED_ELEMENT_GRADES)[number];

/** 필요한 기운 사실의 값. unread: 쓸 용신이 없거나 상대에게 많은 오행이 없음 */
export const PAIR_NEEDED_VALUES = [...NEEDED_ELEMENT_GRADES, 'unread'] as const;
export type PairNeededValue = (typeof PAIR_NEEDED_VALUES)[number];

/** 오행 보완 사실의 값. needed: 채우는 오행이 용신이거나 용신을 낳음 / different: 아니거나 용신을 정하지 않음 */
export const PAIR_FILLED_VALUES = ['needed', 'different', 'none'] as const;
export type PairFilledValue = (typeof PAIR_FILLED_VALUES)[number];

/** 참·거짓인 궁합 사실과 설명 */
const PAIR_BOOLEAN_DESCRIPTIONS = {
  'pair.needed.tentativeMine': '나의 경계(중화) 사주 잠정 용신으로 잘 맞는 점을 읽었는지',
  'pair.needed.tentativePartner': '상대의 경계(중화) 사주 잠정 용신으로 잘 맞는 점을 읽었는지',
  'pair.dayStem.same': '두 일간이 같은 글자인지',
  'pair.dayStem.combination': '두 일간이 천간합인지',
  'pair.dayStem.clash': '두 일간이 천간충인지',
  'pair.dayBranch.same': '두 일지가 같은 글자인지',
  'pair.dayBranch.sixCombination': '두 일지가 육합인지',
  'pair.dayBranch.halfCombination': '두 일지가 반합인지 (왕지가 없어도 참)',
  'pair.dayBranch.clash': '두 일지가 충인지',
  'pair.dayBranch.punishment': '두 일지가 형인지 (자형 포함)',
} as const;

type PairBooleanFactName = keyof typeof PAIR_BOOLEAN_DESCRIPTIONS;

/** 궁합 사실 이름 */
export type GunghapFactName =
  | 'pair.needed.mine'
  | 'pair.needed.partner'
  | 'pair.filled.mine'
  | 'pair.filled.partner'
  | PairBooleanFactName;

/** 궁합 사실 값 (엔진의 gunghapFacts가 채운다) */
export type GunghapFacts = Readonly<
  Record<'pair.needed.mine' | 'pair.needed.partner', PairNeededValue> &
    Record<'pair.filled.mine' | 'pair.filled.partner', PairFilledValue> &
    Record<PairBooleanFactName, boolean>
>;

/** 참·거짓 사실의 등록 정보 */
const BOOLEAN_FACTS = Object.fromEntries(
  Object.entries(PAIR_BOOLEAN_DESCRIPTIONS).map(([name, description]) => [
    name,
    { kind: 'boolean', description },
  ]),
) as Record<PairBooleanFactName, RuleFactSpec>;

/** 궁합 사실 등록부: 이름 → 값 종류 (knowledge:check가 쓴다) */
export const GUNGHAP_FACTS: Readonly<Record<GunghapFactName, RuleFactSpec>> = {
  'pair.needed.mine': {
    kind: 'enum',
    values: PAIR_NEEDED_VALUES,
    description: '상대에게 많은 오행이 내 용신을 채우는 등급 (많은 오행이 여럿이면 가장 좋은 등급)',
  },
  'pair.needed.partner': {
    kind: 'enum',
    values: PAIR_NEEDED_VALUES,
    description: '나에게 많은 오행이 상대의 용신을 채우는 등급',
  },
  'pair.filled.mine': {
    kind: 'enum',
    values: PAIR_FILLED_VALUES,
    description: '나에게 없는 오행을 상대가 두 글자 이상 가졌는지, 그 오행이 필요한 쪽인지',
  },
  'pair.filled.partner': {
    kind: 'enum',
    values: PAIR_FILLED_VALUES,
    description: '상대에게 없는 오행을 내가 두 글자 이상 가졌는지, 그 오행이 필요한 쪽인지',
  },
  ...BOOLEAN_FACTS,
};

/** 두 사람의 일간·일지가 만나는 모습 (gunghap-lines, T18.7): 합만 / 합과 충·형 / 충·형만 / 같은 글자 / 어느 쪽도 아님 */
export const GUNGHAP_BONDS = ['pull', 'spark', 'clash', 'alike', 'calm'] as const;
export type GunghapBond = (typeof GUNGHAP_BONDS)[number];

/** 필요한 기운을 누가 받는지 (T18.7): 서로 / 내가 받음 / 상대가 받음 / 뚜렷하지 않음 */
export const GUNGHAP_GIVES = ['mutual', 'mine', 'partner', 'none'] as const;
export type GunghapGive = (typeof GUNGHAP_GIVES)[number];
