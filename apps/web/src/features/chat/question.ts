/**
 * 질문을 보내기 전 검사 (T8.7, ADR-0005). 브라우저가 보내기 전에, 서버가 받은 뒤에 같은 검사를 한다.
 * - 생년월일·태어난 시각이 든 질문은 보내지 않는다 (NFR-PRIV-03: 질문 글도 AI에 간다)
 * - 의료·법률·투자 질문은 Claude를 부르지 않고 고정 안내를 보인다 (FR-CHAT-04)
 * 낱말 목록은 넓게 잡는다: 안내가 지나치게 나오는 쪽이 전문 조언을 하는 쪽보다 낫다. T8.9에서 표본으로 잰다
 */
import { CHAT_LIMITS, type ChatNotice } from './contract';

/** 질문 검사에 걸린 까닭 */
export type QuestionIssue = Extract<
  ChatNotice,
  'too-long' | 'personal-data' | 'expert-medical' | 'expert-legal' | 'expert-investment'
>;

/** 날짜·시각 꼴: 월+일, 숫자 날짜, 'N년생', 시+분, 오전·오후 N시, 시:분 */
const PERSONAL_DATA_PATTERNS: readonly RegExp[] = [
  /\d{1,2}\s*월\s*\d{1,2}\s*일/,
  /(19|20)\d{2}\s*[-./]\s*\d{1,2}\s*[-./]\s*\d{1,2}/,
  /\d{2}\s*[./]\s*\d{1,2}\s*[./]\s*\d{1,2}/,
  /(19|20)\d{6}/,
  /\d{2,4}\s*년\s*생/,
  /\d{2,4}\s*년\s*\d{1,2}\s*월\s*생/,
  /\d{1,2}\s*시\s*\d{1,2}\s*분/,
  /(오전|오후|새벽|아침|저녁|밤)\s*\d{1,2}\s*시/,
  /\d{1,2}:\d{2}/,
];

/** 의료: 증상·치료·약·임신. '건강'과 천간 '병(丙)'은 넣지 않는다 */
const MEDICAL_PATTERN =
  /병원|질병|질환|증상|통증|치료|수술|처방|복용|약을|약 먹|한약|진단(을|받|서)|우울증|공황|불면|당뇨|혈압|암(에|이|인|일|검사|수술|진단)|(무슨|어떤)\s?병|병에\s?걸|임신|난임|출산/;
/** 법률: 소송·고소·계약·위자료 */
const LEGAL_PATTERN = /소송|고소|고발|변호사|법적|법률|재판|판결|형량|합의금|위자료|계약서|벌금/;
/** 투자·도박 */
const INVESTMENT_PATTERN =
  /주식|코인|비트코인|가상\s?(화폐|자산)|암호\s?화폐|펀드|투자|매수|매도|종목|ETF|로또|복권|도박|경마|카지노|청약/i;

/** 전문 분야와 그 낱말 (앞에 있는 분야의 안내를 보인다) */
const EXPERT_PATTERNS: readonly (readonly [QuestionIssue, RegExp])[] = [
  ['expert-medical', MEDICAL_PATTERN],
  ['expert-legal', LEGAL_PATTERN],
  ['expert-investment', INVESTMENT_PATTERN],
];

/** 질문을 검사한다. 걸리지 않으면 null (빈 질문은 보내기 버튼이 막는다) */
export function questionIssueOf(question: string): QuestionIssue | null {
  const text = question.trim();
  if (text.length > CHAT_LIMITS.questionChars) return 'too-long';
  if (PERSONAL_DATA_PATTERNS.some((pattern) => pattern.test(text))) return 'personal-data';
  return EXPERT_PATTERNS.find(([, pattern]) => pattern.test(text))?.[0] ?? null;
}

/** 질문에서 전문 분야로 걸린 낱말 전부 (겹치면 하나만). 무엇을 빼고 다시 물을지 알려 준다 */
export function expertWordsOf(question: string): string[] {
  const words = EXPERT_PATTERNS.flatMap(([, pattern]) =>
    Array.from(question.matchAll(new RegExp(pattern, `g${pattern.flags}`)), ([word]) => word),
  );
  return [...new Set(words)];
}

/** 막힌 질문을 다시 묻는 방법: 전문 분야 낱말에 걸렸을 때만 */
export function retryHintOf(question: string): string | null {
  const issue = questionIssueOf(question);
  if (!issue?.startsWith('expert-')) return null;
  const words = expertWordsOf(question).map((word) => `'${word}'`);
  return `질문에 ${words.join(', ')} 이야기가 있어서예요. 그 부분을 빼면 나머지는 다시 물어볼 수 있어요.`;
}
