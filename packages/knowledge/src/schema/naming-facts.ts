/**
 * 이름 풀이 카드 조건이 쓰는 사실 (T11.3, FR-NM-03·04). 값은 엔진의 nameFacts가 채운다.
 */
import { NEEDED_ELEMENT_GRADES } from './gunghap-facts';
import type { RuleFactSpec } from './rule-facts';

/** 이름 카드 문서 ID (data/rules/naming.yaml) */
export const NAMING_DOCUMENT_ID = 'naming';

/**
 * 이웃한 소리들의 사이. generating: 돕는 사이가 있고 누르는 사이가 없음 / controlling: 누르는 사이가 있고 돕는 사이가 없음 /
 * mixed: 둘 다 있음 / same: 모두 같은 오행
 */
export const NAME_FLOWS = ['generating', 'controlling', 'mixed', 'same'] as const;
export type NameFlow = (typeof NAME_FLOWS)[number];

/** 필요한 기운이 이름의 소리에 있는지. unread: 쓸 용신이 없음 */
export const NAME_NEEDED_VALUES = [...NEEDED_ELEMENT_GRADES, 'unread'] as const;
export type NameNeededValue = (typeof NAME_NEEDED_VALUES)[number];

/** 참·거짓인 이름 사실 */
type NamingBooleanFactName =
  'name.needed.tentative' | 'name.method.differs' | 'name.method.unstated';

/** 이름 사실 값 (엔진의 nameFacts가 채운다) */
export type NamingFacts = Readonly<
  Record<'name.flow', NameFlow> &
    Record<'name.needed', NameNeededValue> &
    Record<NamingBooleanFactName, boolean>
>;

/** 이름 사실 등록부: 이름 → 값 종류 (knowledge:check가 쓴다) */
export const NAMING_FACTS: Readonly<Record<keyof NamingFacts, RuleFactSpec>> = {
  'name.flow': { kind: 'enum', values: NAME_FLOWS, description: '이웃한 첫소리들의 사이' },
  'name.needed': {
    kind: 'enum',
    values: NAME_NEEDED_VALUES,
    description: '이름의 첫소리가 내 용신을 채우는 등급 (글자 가운데 가장 좋은 등급)',
  },
  'name.needed.tentative': {
    kind: 'boolean',
    description: '경계(중화) 사주의 잠정 용신으로 필요한 기운을 읽었는지',
  },
  'name.method.differs': {
    kind: 'boolean',
    description: '해례본과 요즘 작명소의 오행이 다른 첫소리(ㅇㅎㅁㅂㅍ)가 있는지',
  },
  'name.method.unstated': {
    kind: 'boolean',
    description: '해례본이 오행을 적지 않은 첫소리(ㄹ)가 있는지',
  },
};
