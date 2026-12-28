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

/** 81수에 자료가 적은 갈래. half: 半吉·中吉 / none: 말이 없음 (T11.5) */
export const NAME_NUMBER_MARKS = ['good', 'half', 'care', 'none'] as const;
export type NameNumberMark = (typeof NAME_NUMBER_MARKS)[number];

/** 홀소리의 느낌 넷과 끝소리의 느낌 둘 (T11.5) */
export const NAME_TONES = ['bright', 'dark', 'mixed', 'plain', 'open', 'closed'] as const;
export type NameTone = (typeof NAME_TONES)[number];

/** 이름에 담을 바람 (T11.7) */
export const NAME_TRAITS = [
  'sports',
  'health',
  'looks',
  'fame',
  'wisdom',
  'wealth',
  'harmony',
  'art',
] as const;
export type NameTrait = (typeof NAME_TRAITS)[number];

/** 이름 후보를 쓸 사람 */
export const NAME_WHO = ['boy', 'girl', 'both'] as const;
export type NameWho = (typeof NAME_WHO)[number];

/** 타고난 성향의 갈래: 드러내는 쪽(목·화) / 듬직한 쪽(토) / 속 깊은 쪽(금·수) (T11.9) */
export const NAME_MOODS = ['outward', 'steady', 'inward'] as const;
export type NameMood = (typeof NAME_MOODS)[number];

/** 이름 전체의 홀소리 느낌 (T11.9) */
export const NAME_VOWEL_TONES = ['bright', 'dark', 'mixed', 'plain'] as const;

/**
 * 부모의 기운과 아이(또는 이름)의 기운 (T11.10). feeds: 부모가 낳음 / fed: 부모를 낳음 / same: 같음 /
 * guides: 부모가 누름 / tempers: 부모를 누름
 */
export const NAME_BONDS = ['feeds', 'fed', 'same', 'guides', 'tempers'] as const;
export type NameBond = (typeof NAME_BONDS)[number];

/** 부모의 기운을 견주는 상대 (T11.10) */
export const NAME_BOND_TARGETS = ['child', 'name'] as const;
export type NameBondTarget = (typeof NAME_BOND_TARGETS)[number];

/** 참고 칸에 적는 설명 (T11.5) */
export const NAME_NOTES = [
  'saju',
  'family',
  'tone',
  'numbers',
  'strokes',
  'three-elements',
  'hanja-element',
  'candidates',
  'avoided',
] as const;
export type NameNote = (typeof NAME_NOTES)[number];

/** 참·거짓인 이름 사실 */
type NamingBooleanFactName =
  'name.needed.tentative' | 'name.method.differs' | 'name.method.unstated';

/** 이름 사실 값 (엔진의 nameFacts가 채운다) */
export type NamingFacts = Readonly<
  Record<'name.flow', NameFlow> &
    Record<'name.needed', NameNeededValue> &
    Record<'name.note', NameNote | 'none'> &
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
  'name.note': {
    kind: 'enum',
    values: [...NAME_NOTES, 'none'],
    description: '참고 칸에 적는 설명. 이름을 읽을 때는 none',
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
