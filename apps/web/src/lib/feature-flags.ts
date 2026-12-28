/**
 * 만들어 두었지만 지금은 보이지 않는 기능 (T17.1). 값을 true로 바꾸면 다시 나온다.
 * - evidence: 모든 화면의 근거. '근거 보기', 맨 아래 '참고 (근거와 셈법)', 책 이름과 원문, 카드 ID·자료 ID.
 *   전문가 모드의 풀이도 원문 요약 대신 쉬운 풀이가 된다 (사용자가 볼 필요가 없어 숨김)
 */
export const FEATURES: Readonly<Record<'evidence', boolean>> = {
  evidence: false,
};

/** 풀이 글의 모드: 전문가 모드의 글은 책의 원문 요약이라, 근거를 숨기면 두 모드 모두 쉬운 풀이를 쓴다 */
export function readingModeOf(mode: 'easy' | 'expert'): 'easy' | 'expert' {
  return FEATURES.evidence ? mode : 'easy';
}
