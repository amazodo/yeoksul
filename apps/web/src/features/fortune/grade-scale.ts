/** 점수 눈금 (T16.2): 0점부터 100점까지 다섯 등급이 차지하는 폭 */
import {
  FORTUNE_GRADE_FLOORS,
  FORTUNE_GRADES,
  MAX_SCORE,
  type FortuneGrade,
} from '@yeoksul/engine';

/** 눈금 한 칸: 등급과 그 등급이 차지하는 점수의 폭 */
export interface GradeSegment {
  readonly grade: FortuneGrade;
  readonly width: number;
}

/** 낮은 등급부터 높은 등급까지. 폭을 모두 더하면 100이다 */
export const GRADE_SEGMENTS: readonly GradeSegment[] = [...FORTUNE_GRADES]
  .sort((a, b) => FORTUNE_GRADE_FLOORS[a] - FORTUNE_GRADE_FLOORS[b])
  .map((grade, index, grades) => {
    const next = grades[index + 1];
    const ceiling = next === undefined ? MAX_SCORE : FORTUNE_GRADE_FLOORS[next];
    return { grade, width: ceiling - FORTUNE_GRADE_FLOORS[grade] };
  });
