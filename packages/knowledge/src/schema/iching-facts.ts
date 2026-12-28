/**
 * 주역 점 카드 조건이 쓰는 사실 (T12.3). 값은 엔진의 ichingFacts가 채운다.
 */
import type { RuleFactSpec } from './rule-facts';

/** 주역 카드 문서 ID (data/rules/iching.yaml) */
export const ICHING_DOCUMENT_ID = 'iching';

/** 괘의 수와 한 괘의 효 수 */
export const HEXAGRAM_COUNT = 64;
export const LINE_COUNT = 6;

/** 효 자리의 이름, 아래에서 위로 */
export const LINE_POSITIONS = ['first', 'second', 'third', 'fourth', 'fifth', 'top'] as const;
export type LinePosition = (typeof LINE_POSITIONS)[number];

/** 주역 사실 값 (엔진의 ichingFacts가 채운다) */
export type IchingFacts = Readonly<
  Record<'iching.hexagram' | 'iching.changes', number> &
    Record<`iching.changing.${LinePosition}`, boolean>
>;

/** 자리마다 변했는지 */
const CHANGING_FACTS = Object.fromEntries(
  LINE_POSITIONS.map((position, index) => [
    `iching.changing.${position}`,
    { kind: 'boolean', description: `아래에서 ${String(index + 1)}번째 효가 변하는지` },
  ]),
) as Record<`iching.changing.${LinePosition}`, RuleFactSpec>;

/** 주역 사실 등록부: 이름 → 값 종류 (knowledge:check가 쓴다) */
export const ICHING_FACTS: Readonly<Record<keyof IchingFacts, RuleFactSpec>> = {
  'iching.hexagram': {
    kind: 'integer',
    min: 1,
    max: HEXAGRAM_COUNT,
    description: '괘 번호 (통행본 차례)',
  },
  'iching.changes': { kind: 'integer', min: 0, max: LINE_COUNT, description: '변하는 효의 수' },
  ...CHANGING_FACTS,
};
