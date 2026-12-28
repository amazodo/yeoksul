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

/** 글이 놓인 자리: 괘사, 아래에서 위로 여섯 효사, 건괘와 곤괘에만 있는 用九·用六 */
export const ICHING_PLACES = ['whole', ...LINE_POSITIONS, 'all'] as const;
export type IchingPlace = (typeof ICHING_PLACES)[number];

/** 괘사와 효사에 나오는 길흉의 말 (iching-signs 표의 차례) */
export const ICHING_SIGN_WORDS = [
  '元吉',
  '大吉',
  '吉',
  '無不利',
  '元亨',
  '亨',
  '利',
  '無咎',
  '悔亡',
  '無悔',
  '勿恤',
  '無眚',
  '悔',
  '吝',
  '厲',
  '災',
  '眚',
  '不利',
  '終亂',
  '凶',
  '無攸利',
] as const;
export type IchingSignWord = (typeof ICHING_SIGN_WORDS)[number];

/** 길흉의 말의 갈래. great 아주 좋음, good 좋음, smooth 통하고 이로움, clear 허물 없음, care 조심, bad 어그러짐 */
export const ICHING_SIGN_KINDS = ['great', 'good', 'smooth', 'clear', 'care', 'bad'] as const;
export type IchingSignKind = (typeof ICHING_SIGN_KINDS)[number];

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
