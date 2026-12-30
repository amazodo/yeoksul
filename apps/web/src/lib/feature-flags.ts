import type { InterpretationMode } from '@yeoksul/engine';

/**
 * 만들어 두었지만 지금은 보이지 않는 기능 (T17.1·T17.4·T20.3). 값을 true로 바꾸면 다시 나온다.
 * - evidence: 모든 화면의 근거. '근거 보기', 맨 아래 '참고 (근거와 셈법)', 책 이름과 원문, 카드 ID·자료 ID.
 *   전문가 모드의 풀이도 원문 요약 대신 역학 낱말을 살린 풀이가 된다 (사용자가 볼 필요가 없어 숨김)
 * - refine: 쉬운 모드 풀이의 AI 문장 다듬기와 `/api/refine`. 규칙의 문장만으로 매끄럽게 읽혀 껐다.
 *   켜려면 서버 환경 변수 YEOKSUL_AI_ENABLED도 'true'여야 한다
 * - chat: AI 상담 칸과 `/api/chat`. 켜려면 서버 환경 변수 YEOKSUL_AI_ENABLED와 YEOKSUL_CHAT_ENABLED도 'true'여야 한다
 */
export const FEATURES: Readonly<Record<'evidence' | 'refine' | 'chat', boolean>> = {
  evidence: false,
  refine: false,
  chat: false,
};

/** 풀이를 놓는 모양: 원문 요약과 근거를 문장마다 붙이는 모양은 근거를 보일 때만 쓴다 */
export function readingModeOf(mode: 'easy' | 'expert'): 'easy' | 'expert' {
  return FEATURES.evidence ? mode : 'easy';
}

/**
 * 풀이 글의 모드. 쉬운 모드는 역학 낱말이 없는 글이고, 전문가 모드는 낱말을 살린 자세한 글이다 (T20.1).
 * 책의 원문 요약(expert)은 근거라서, 근거를 보일 때만 쓴다
 */
export function textModeOf(mode: 'easy' | 'expert'): InterpretationMode {
  if (mode === 'easy') return 'easy';
  return FEATURES.evidence ? 'expert' : 'detail';
}
