import {
  FIVE_ELEMENTS,
  NO_LUCK_FACTS,
  TEN_GOD_GROUPS,
  type FiveElement,
  type LuckRole,
  type RuleFacts,
  type TenGod,
  type TenGodGroup,
} from '@yeoksul/knowledge';

import { branchAttributes, stemAttributes } from '../ganji/attributes';
import { tenGodGroupOf } from '../ganji/ten-gods';
import type { Sex } from '../types/input';
import type { FourPillars } from '../types/pillars';
import type { ChartAnalysis } from './analyze';
import { elementDistribution } from './element-distribution';
import { elementOfGroup } from './eokbu-yongsin';
import { gyeokguk, type GyeokgukResult } from './gyeokguk';
import type { EokbuJudgment } from './special-structures';
import { spouseStarOf } from './spouse-star';
import { analyzeStrength, type StrengthAnalysis } from './strength';
import { compareYongsin, type YongsinComparison } from './yongsin-comparison';

/** 일간을 뺀 글자의 십신: 천간(일간 제외)과 지지(정기 기준) */
function tenGodsWithoutDayMaster(analysis: ChartAnalysis): TenGod[] {
  return analysis.pillars.flatMap((pillar) =>
    pillar.stemTenGod === null ? [pillar.branchTenGod] : [pillar.stemTenGod, pillar.branchTenGod],
  );
}

/** 십신 묶음별 글자 수 */
function tenGodGroupCounts(analysis: ChartAnalysis): Record<TenGodGroup, number> {
  const counts = Object.fromEntries(TEN_GOD_GROUPS.map((group) => [group, 0])) as Record<
    TenGodGroup,
    number
  >;
  for (const tenGod of tenGodsWithoutDayMaster(analysis)) counts[tenGodGroupOf(tenGod)] += 1;
  return counts;
}

/** 오행이 억부에서 맡는 역할. 억부가 용신을 정하지 않았으면 none (운 역할과 같은 규칙, T4.7) */
export function eokbuRoleOf(eokbu: EokbuJudgment, element: FiveElement): LuckRole {
  if (eokbu.status !== 'decided') return 'none';
  return eokbu.roles.find((item) => item.element === element)?.role ?? 'none';
}

/** 일지(배우자 자리) 사실: 정기 십신, 오행의 억부 역할, 원국 안의 충 (T5.4) */
function dayBranchFacts(analysis: ChartAnalysis, yongsin: YongsinComparison) {
  const day = analysis.pillars.find((pillar) => pillar.position === 'day');
  if (day === undefined) throw new Error('일주가 없는 원국입니다');
  const clashed = analysis.branchRelations.some(
    (pair) => pair.positions.includes('day') && pair.relation.kind === 'clash',
  );
  return {
    'chart.dayBranch.tenGod': day.branchTenGod,
    'chart.dayBranch.role': eokbuRoleOf(yongsin.eokbu, branchAttributes(day.ganji.branch).element),
    'chart.dayBranch.clashed': clashed,
  } as const;
}

/** 배우자 별 사실 (T8.4): 읽은 별과 그 오행의 억부 역할. 성별을 쓰지 않으면 둘 다 none */
function spouseStarFacts(analysis: ChartAnalysis, eokbu: EokbuJudgment, sex: Sex | null) {
  const kind = spouseStarOf(analysis, sex);
  const dayElement = stemAttributes(analysis.dayMaster).element;
  const role = kind === 'none' ? 'none' : eokbuRoleOf(eokbu, elementOfGroup(dayElement, kind));
  return { 'chart.spouseStar.kind': kind, 'chart.spouseStar.role': role } as const;
}

/** 오행별 천간·지지 겉 글자 수 (지장간 제외, 오행 막대의 '천간·지지' 보기와 같다) */
function elementCounts(pillars: FourPillars): Record<FiveElement, number> {
  const tallies = elementDistribution(pillars);
  return Object.fromEntries(
    FIVE_ELEMENTS.map((element) => [
      element,
      tallies.find((tally) => tally.element === element)?.surface ?? 0,
    ]),
  ) as Record<FiveElement, number>;
}

/**
 * 규칙 카드 조건이 쓰는 사실 값을 원국에서 뽑는다 (T2.8, 이름은 knowledge의 RULE_FACTS).
 * 오행은 천간·지지 겉 글자, 십신 묶음은 일간을 뺀 글자(지지는 정기 기준)로 센다.
 * 일간 강약은 넘긴 결과를 쓰고, 없으면 기본 설정(월지 본기)으로 판단한다 (T3.3).
 * 억부·조후 관계도 넘긴 비교 결과를 쓰고, 없으면 그 강약으로 비교한다 (T3.8).
 * 격국도 넘긴 결과(프로파일의 취격 기준)를 쓰고, 없으면 그 강약과 기본 취격으로 정한다 (T5.3).
 * 성별을 넘기면 관계 풀이의 배우자 별을 읽고, 넘기지 않으면(null) 일지만 본다 (T8.4).
 */
export function chartFacts(
  pillars: FourPillars,
  analysis: ChartAnalysis,
  strength: StrengthAnalysis = analyzeStrength(pillars),
  yongsin: YongsinComparison = compareYongsin(pillars, strength),
  gyeokgukResult: GyeokgukResult = gyeokguk(pillars, strength),
  sex: Sex | null = null,
): RuleFacts {
  const elements = elementCounts(pillars);
  const groups = tenGodGroupCounts(analysis);
  return {
    'chart.hourKnown': pillars.hour !== null,
    'chart.dayMaster.element': stemAttributes(analysis.dayMaster).element,
    'chart.dayMaster.strength': strength.level,
    'chart.yongsin.relation': yongsin.relation,
    'chart.gyeokguk': gyeokgukResult.gyeokguk,
    ...dayBranchFacts(analysis, yongsin),
    ...spouseStarFacts(analysis, yongsin.eokbu, sex),
    ...(Object.fromEntries(
      FIVE_ELEMENTS.map((element) => [`chart.elements.${element}`, elements[element]]),
    ) as Record<`chart.elements.${FiveElement}`, number>),
    ...(Object.fromEntries(
      TEN_GOD_GROUPS.map((group) => [`chart.tenGodGroups.${group}`, groups[group]]),
    ) as Record<`chart.tenGodGroups.${TenGodGroup}`, number>),
    ...NO_LUCK_FACTS,
  };
}
