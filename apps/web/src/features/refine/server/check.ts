/**
 * AI가 다듬은 문장 검사 (T5.7, 서버 전용). 걸리면 그 주제는 규칙 원문을 보인다 (FR-INT-05).
 * - 근거: 문장마다 카드 ID가 있고, 모두 입력 카드 ID이며, 입력 카드 ID가 하나도 빠지지 않는다
 * - 새 판단 없음: 입력에 없는 사주 용어·한자·숫자를 쓰지 않는다
 * - 금지 표현·어조: T5.2 사전 (경고도 실패로 본다, 규칙 카드와 같은 기준)
 */
import { checkSentence } from '@yeoksul/knowledge/expression';

import { MAX_SENTENCE_CHARS, type RefineSentence, type RefineTopicInput } from '../contract';

/** 검사에 걸린 까닭 */
export type RefineProblem =
  | 'empty'
  | 'no-card'
  | 'unknown-card'
  | 'missing-card'
  | 'new-term'
  | 'new-hanja'
  | 'new-number'
  | 'expression'
  | 'too-long';

/** 다듬은 글이 원문보다 이만큼 넘게 길면 내용을 더한 것으로 본다 */
const LENGTH_RATIO_LIMIT = 1.5;

/**
 * 사주 용어 묶음. 출력에 나온 용어의 묶음이 입력에 하나도 없으면 새 판단이다.
 * 한 글자 말(충·합·목·금 등)과 지지·세운처럼 일상어와 겹치는 말은 넣지 않고, 한자는 따로 본다.
 * AI 상담 검사(T8.7)도 이 묶음에 상담용 묶음을 더해 쓴다
 */
export const TERM_GROUPS: readonly (readonly string[])[] = [
  ['오행'],
  ['목(', '목 기운', '나무 기운'],
  ['화(', '화 기운', '불 기운'],
  ['토(', '토 기운', '흙 기운'],
  ['금(', '금 기운', '쇠 기운'],
  ['수(', '수 기운', '물 기운'],
  ['비견', '겁재', '비겁'],
  ['식신', '상관', '식상'],
  ['편재', '정재', '재성'],
  ['편관', '정관', '칠살', '관성', '관살'],
  ['편인', '정인', '인수', '효신', '인성'],
  ['용신'],
  ['희신'],
  ['기신'],
  ['구신'],
  ['한신'],
  ['격국'],
  ['건록', '양인'],
  ['신강', '신약', '중화'],
  ['천간', '간지'],
  ['일간', '일주', '일지', '월지', '월령'],
  ['대운'],
  ['교운'],
  ['도화', '역마', '화개', '귀인', '공망', '백호', '괴강'],
  ['갑목', '을목', '병화', '정화', '무토', '기토', '경금', '신금', '임수', '계수'],
];

/** 용어와 글자가 겹치는 일상어 (용어 검사 전에 지운다) */
const COMMON_WORDS = /상관\s?없|상관이 없|일주일/g;

/** 한자 한 글자 (CJK 통합 한자) */
export const HANJA_PATTERN = /\p{Script=Han}/gu;
/** 숫자 묶음 */
export const NUMBER_PATTERN = /\d+/g;

/** 입력에 없는 사주 용어를 썼는지 (groups의 묶음 단위로 본다) */
export function hasNewTerm(
  input: string,
  output: string,
  groups: readonly (readonly string[])[] = TERM_GROUPS,
): boolean {
  const before = input.replace(COMMON_WORDS, '');
  const after = output.replace(COMMON_WORDS, '');
  return groups.some(
    (group) =>
      group.some((term) => after.includes(term)) && !group.some((term) => before.includes(term)),
  );
}

/** 입력에 없는 글자 묶음(한자·숫자)을 썼는지 */
export function hasNewMatch(input: string, output: string, pattern: RegExp): boolean {
  const known = new Set(input.match(pattern) ?? []);
  return (output.match(pattern) ?? []).some((item) => !known.has(item));
}

/** 카드 ID 근거 검사 */
function cardProblems(input: RefineTopicInput, output: readonly RefineSentence[]): RefineProblem[] {
  const inputIds = new Set(input.sentences.flatMap((sentence) => sentence.cardIds));
  const outputIds = new Set(output.flatMap((sentence) => sentence.cardIds));
  const problems: RefineProblem[] = [];
  if (output.some((sentence) => sentence.cardIds.length === 0)) problems.push('no-card');
  if ([...outputIds].some((id) => !inputIds.has(id))) problems.push('unknown-card');
  if ([...inputIds].some((id) => !outputIds.has(id))) problems.push('missing-card');
  return problems;
}

/** 글 내용 검사: 새 용어·한자·숫자, 길이, 금지 표현 */
function textProblems(input: RefineTopicInput, output: readonly RefineSentence[]): RefineProblem[] {
  const before = input.sentences.map((sentence) => sentence.text).join(' ');
  const after = output.map((sentence) => sentence.text).join(' ');
  const problems: RefineProblem[] = [];
  if (hasNewTerm(before, after)) problems.push('new-term');
  if (hasNewMatch(before, after, HANJA_PATTERN)) problems.push('new-hanja');
  if (hasNewMatch(before, after, NUMBER_PATTERN)) problems.push('new-number');
  const tooLong =
    after.length > before.length * LENGTH_RATIO_LIMIT ||
    output.some((sentence) => sentence.text.length > MAX_SENTENCE_CHARS);
  if (tooLong) problems.push('too-long');
  if (output.some((sentence) => checkSentence(sentence.text, 'user').length > 0)) {
    problems.push('expression');
  }
  return problems;
}

/** 다듬은 주제 하나를 검사한다. 빈 배열이면 통과 */
export function refinedTopicProblems(
  input: RefineTopicInput,
  output: readonly RefineSentence[],
): RefineProblem[] {
  const filled = output.filter((sentence) => sentence.text.trim().length > 0);
  if (filled.length === 0 || filled.length !== output.length) return ['empty'];
  return [...cardProblems(input, output), ...textProblems(input, output)];
}
