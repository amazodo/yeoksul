/**
 * 해석 조립기 입력 만들기 (T5.6): 학파 프로파일마다 원국 사실과 올해 운 사실.
 * 결과 화면(T5.8)과 전수 검사가 같은 함수로 사실을 만든다.
 */
import type { SchoolProfileDocument } from '@yeoksul/knowledge';

import { analyzeChart } from '../chart/analyze';
import { chartFacts } from '../chart/facts';
import { profileJudgmentOf } from '../chart/profile-comparison';
import type { Ganji } from '../ganji/sexagenary';
import { luckFacts, luckInteractionOf, luckPairRelationOf } from '../luck/interaction';
import { seunOf } from '../luck/seun';
import type { Sex } from '../types/input';
import type { FourPillars } from '../types/pillars';
import type { MonthTiming } from '../types/result';

import type { ProfileFacts } from './assemble';

/** 올해 운으로 볼 해 하나: 그해 입춘에 흐르는 대운(첫 교운 전이면 null)과 그해 교운 여부 */
export interface YearLuckRequest {
  readonly year: number;
  readonly daeun: Ganji | null;
  readonly handover: boolean;
}

/**
 * 프로파일 하나로 원국 사실과 해마다 올해 운 사실을 만든다.
 * sex를 넘기면 관계 풀이에 배우자 별(남명 재성·여명 관성)을 읽는다 (T8.4, 계산 설정에서 끄면 null)
 */
export function profileFactsOf(
  pillars: FourPillars,
  profile: SchoolProfileDocument,
  years: readonly YearLuckRequest[],
  timing?: MonthTiming,
  sex: Sex | null = null,
): ProfileFacts {
  const judgment = profileJudgmentOf(pillars, profile, timing);
  const analysis = analyzeChart(pillars, profile.tableVariants);
  const natal = chartFacts(
    pillars,
    analysis,
    judgment.strength,
    judgment.yongsin,
    judgment.gyeokguk,
    sex,
  );
  const variant = profile.tableVariants['branch-destructions'];
  const yearFacts = years.map((request) => {
    const seun = seunOf(request.year).ganji;
    const interaction = luckInteractionOf(pillars, seun, judgment.yongsin.eokbu, variant);
    const versus = request.daeun === null ? null : luckPairRelationOf(request.daeun, seun, variant);
    const facts = luckFacts(natal, interaction, versus, { handover: request.handover });
    return { year: request.year, facts };
  });
  return { profileId: profile.id, profileTitle: profile.title, natal, years: yearFacts };
}
