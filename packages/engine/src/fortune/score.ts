/**
 * 점수와 등급 (T12.5): 주역 점·날 고르기·자미두수·집 살펴보기·이름 풀이가 함께 쓰는 눈금이다.
 * 옛 책에는 백 점 만점의 점수가 없다. 눈금과 셈법은 이 서비스가 정한 기준이고, 화면은 그 사실을 점수 바로 아래에 적는다.
 * 궁합에는 쓰지 않는다 (FR-GH-06).
 */

/** 등급: 대길·길·보통·흉·대흉 */
export const FORTUNE_GRADES = ['great', 'good', 'even', 'bad', 'terrible'] as const;
export type FortuneGrade = (typeof FORTUNE_GRADES)[number];

/** 등급마다의 가장 낮은 점수 */
export const FORTUNE_GRADE_FLOORS: Readonly<Record<FortuneGrade, number>> = {
  great: 90,
  good: 70,
  even: 50,
  bad: 30,
  terrible: 0,
};

/** 좋은 까닭도 나쁜 까닭도 없을 때의 점수 */
export const NEUTRAL_SCORE = 60;
/** 점수의 끝 */
export const MAX_SCORE = 100;

/** 점수와 등급 */
export interface FortuneScore {
  readonly score: number;
  readonly grade: FortuneGrade;
}

/** 셈한 값을 0~100의 정수로 맞추고 등급을 붙인다 */
export function fortuneScoreOf(value: number): FortuneScore {
  const score = Math.min(MAX_SCORE, Math.max(0, Math.round(value)));
  const grade = FORTUNE_GRADES.find((item) => score >= FORTUNE_GRADE_FLOORS[item]) ?? 'terrible';
  return { score, grade };
}
