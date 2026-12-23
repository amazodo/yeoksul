const HANGUL_FIRST = 0xac00;
const HANGUL_LAST = 0xd7a3;
const JONGSEONG_COUNT = 28;

/** 조사를 고를 한글 부분: 끝의 괄호 한자 표기를 뗀다 (예: '화(火)' → '화') */
function lastHangulWord(word: string): string {
  return word.replace(/\([^)]*\)$/, '');
}

/** 받침이 있으면 true (한글이 아니면 false) */
function hasFinalConsonant(word: string): boolean {
  const base = lastHangulWord(word);
  const code = base.charCodeAt(base.length - 1);
  if (code < HANGUL_FIRST || code > HANGUL_LAST) return false;
  return (code - HANGUL_FIRST) % JONGSEONG_COUNT !== 0;
}

/** 주격 조사 (예: 시주가, 절입이, 금(金)이) */
export function withSubject(word: string): string {
  return `${word}${hasFinalConsonant(word) ? '이' : '가'}`;
}

/** 보조사 은/는 (예: 목(木)은, 화(火)는) */
export function withTopic(word: string): string {
  return `${word}${hasFinalConsonant(word) ? '은' : '는'}`;
}
