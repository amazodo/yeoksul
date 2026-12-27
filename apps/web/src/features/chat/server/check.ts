/**
 * AI 상담 답 검사 (T8.7, ADR-0005, 서버 전용). 하나라도 걸리면 답 대신 고정 안내를 보인다.
 * - 근거 (FR-CHAT-03): 문장마다 근거 ID가 있고, 모두 맥락 줄의 ID다
 * - 다시 계산하지 않기 (FR-CHAT-02): 맥락에 없는 사주 용어·한자·숫자·간지를 쓰지 않는다.
 *   다듬기 검사(T5.7)의 용어 묶음에 상담용 묶음을 더하고, 한글로 쓴 간지('갑진년' 등)도 본다.
 *   허용 글은 맥락뿐이다: 질문 글은 넣지 않는다 (질문에 나온 해·용어로 새 판단을 하지 않게)
 * - 금지 표현·어조: T5.2 사전, 문장 수·길이
 */
import { checkSentence } from '@yeoksul/knowledge/expression';

import {
  HANJA_PATTERN,
  NUMBER_PATTERN,
  TERM_GROUPS,
  hasNewMatch,
  hasNewTerm,
} from '../../refine/server/check';
import { CHAT_LIMITS, type ChatContext, type ChatSentence } from '../contract';

/** 검사에 걸린 까닭 (로그에 이름만 남긴다) */
export type ChatProblem =
  | 'empty'
  | 'too-many'
  | 'too-long'
  | 'no-source'
  | 'unknown-source'
  | 'new-term'
  | 'new-hanja'
  | 'new-number'
  | 'new-ganji'
  | 'expression';

/**
 * 상담용 용어 묶음: 다듬기 입력에는 잘 나오지 않지만 '다시 계산'에서 나올 말.
 * '관대'(너그럽다)·'세운'(세우다)처럼 일상어와 겹치는 말은 넣지 않는다
 */
const CHAT_TERM_GROUPS: readonly (readonly string[])[] = [
  ['십신'],
  ['지장간'],
  ['십이운성', '12운성', '장생', '제왕'],
  ['삼합', '육합', '방합', '반합', '합화'],
  ['형살', '삼형', '자형'],
  ['원진', '귀문'],
  ['납음'],
  ['조후'],
  ['억부'],
  ['통관'],
  ['종격', '종아', '종살', '종재', '종강', '종왕', '전왕', '가종', '화기격'],
  ['득령', '득지', '득세', '실령'],
  ['월운', '소운'],
  ['명궁', '태원'],
  ['궁합'],
];

/** 상담 검사에 쓰는 용어 묶음 전체 */
const ALL_TERM_GROUPS = [...TERM_GROUPS, ...CHAT_TERM_GROUPS];

/** 천간·지지 한글 독음과 한자 */
const STEM_HANJA: Readonly<Record<string, string>> = {
  갑: '甲',
  을: '乙',
  병: '丙',
  정: '丁',
  무: '戊',
  기: '己',
  경: '庚',
  신: '辛',
  임: '壬',
  계: '癸',
};
const BRANCH_HANJA: Readonly<Record<string, string>> = {
  자: '子',
  축: '丑',
  인: '寅',
  묘: '卯',
  진: '辰',
  사: '巳',
  오: '午',
  미: '未',
  신: '申',
  유: '酉',
  술: '戌',
  해: '亥',
};
/**
 * 한글 간지 뒤에 때·운 말이 붙은 꼴 ('갑진년', '병오 대운'). 낱말만으로는 일상어('임신'·'기사')와 겹쳐
 * 뒤에 붙는 말을 본다. '시'는 '임신 시기'처럼 겹쳐 넣지 않는다
 */
const HANGUL_GANJI_PATTERN =
  /([갑을병정무기경신임계])([자축인묘진사오미신유술해])\s?(년|월|일|주|대운|세운|운)/g;
/** 천간·지지 독음 차례 (음양이 같은 짝만 간지다) */
const STEM_ORDER = Object.keys(STEM_HANJA);
const BRANCH_ORDER = Object.keys(BRANCH_HANJA);
/** 음양 짝 맞추기 */
const YIN_YANG_KINDS = 2;

/** 맥락에 없는 간지를 한글로 썼는지 (같은 간지가 맥락에 한자로 있으면 괜찮다) */
function hasNewHangulGanji(context: string, output: string): boolean {
  return [...output.matchAll(HANGUL_GANJI_PATTERN)].some(([, stem = '', branch = '']) => {
    const sameKind =
      STEM_ORDER.indexOf(stem) % YIN_YANG_KINDS === BRANCH_ORDER.indexOf(branch) % YIN_YANG_KINDS;
    const hanja = `${STEM_HANJA[stem] ?? ''}${BRANCH_HANJA[branch] ?? ''}`;
    return sameKind && !context.includes(hanja) && !context.includes(`${stem}${branch}`);
  });
}

/** 맥락 글 전체 (엔진 요약 줄 + 주제 문장) */
function contextText(context: ChatContext): string {
  const facts = context.facts.map((fact) => fact.text);
  const topics = context.topics.flatMap((topic) => topic.sentences.map((s) => s.text));
  return [...facts, ...topics].join(' ');
}

/** 맥락 줄의 근거 ID 전체 */
export function contextSourceIds(context: ChatContext): Set<string> {
  const cardIds = context.topics.flatMap((topic) => topic.sentences.flatMap((s) => s.cardIds));
  return new Set([...context.facts.map((fact) => fact.id), ...cardIds]);
}

/** 근거·모양 검사: 문장 수·길이, 근거 ID */
function shapeProblems(context: ChatContext, answer: readonly ChatSentence[]): ChatProblem[] {
  const known = contextSourceIds(context);
  const problems: ChatProblem[] = [];
  if (answer.length > CHAT_LIMITS.answerSentences) problems.push('too-many');
  if (answer.some((sentence) => sentence.text.length > CHAT_LIMITS.sentenceChars)) {
    problems.push('too-long');
  }
  if (answer.some((sentence) => sentence.sourceIds.length === 0)) problems.push('no-source');
  if (answer.some((sentence) => sentence.sourceIds.some((id) => !known.has(id)))) {
    problems.push('unknown-source');
  }
  return problems;
}

/** 글 내용 검사: 새 용어·한자·숫자·간지, 금지 표현 */
function textProblems(context: ChatContext, answer: readonly ChatSentence[]): ChatProblem[] {
  const before = contextText(context);
  const after = answer.map((sentence) => sentence.text).join(' ');
  const problems: ChatProblem[] = [];
  if (hasNewTerm(before, after, ALL_TERM_GROUPS)) problems.push('new-term');
  if (hasNewMatch(before, after, HANJA_PATTERN)) problems.push('new-hanja');
  if (hasNewMatch(before, after, NUMBER_PATTERN)) problems.push('new-number');
  if (hasNewHangulGanji(before, after)) problems.push('new-ganji');
  if (answer.some((sentence) => checkSentence(sentence.text, 'user').length > 0)) {
    problems.push('expression');
  }
  return problems;
}

/** 'answer' 갈래의 답을 검사한다. 빈 배열이면 통과 */
export function chatAnswerProblems(
  context: ChatContext,
  answer: readonly ChatSentence[],
): ChatProblem[] {
  if (answer.length === 0 || answer.some((sentence) => sentence.text.trim().length === 0)) {
    return ['empty'];
  }
  return [...shapeProblems(context, answer), ...textProblems(context, answer)];
}
