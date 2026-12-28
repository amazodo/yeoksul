import { profileJudgmentOf, type CalculationResult, type EokbuJudgment } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';

/** 이 사주의 억부 판단 (계산에 쓴 학파 프로파일). 궁합·이름 화면이 필요한 기운을 여기서 얻는다 */
export function eokbuOf({ pillars, options, monthTiming }: CalculationResult): EokbuJudgment {
  return profileJudgmentOf(pillars, getSchoolProfile(options.profileId), monthTiming).yongsin.eokbu;
}
