/**
 * 큰 별의 밝기 (T14.6, FR-ZW-09): 같은 별도 놓인 자리에 따라 밝거나 그늘진다. 값은 ziwei-lights 표를 따른다.
 */
import { BRANCHES, type Branch, type ZiweiLightRow, type ZiweiStar } from '@yeoksul/knowledge';

/** 밝은 자리, 보통, 그늘진 자리 */
export type ZiweiLight = 'bright' | 'even' | 'dim';

const BRIGHT_GRADES = '묘왕';
const DIM_GRADES = '불함';

/** 별이 그 지지에서 얼마나 밝은지. 밝기를 적지 않은 별은 보통 */
export function ziweiLightOf(
  star: ZiweiStar,
  branch: Branch,
  lights: readonly ZiweiLightRow[],
): ZiweiLight {
  const grade = lights.find((row) => row.id === star)?.grades[BRANCHES.indexOf(branch)] ?? '';
  if (grade !== '' && BRIGHT_GRADES.includes(grade)) return 'bright';
  return grade !== '' && DIM_GRADES.includes(grade) ? 'dim' : 'even';
}
