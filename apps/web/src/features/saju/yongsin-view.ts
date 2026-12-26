import {
  PROFILE_COMPARISON_ASPECTS,
  chartFacts,
  compareProfiles,
  judgmentSourcesOf,
  matchRuleCards,
  profileJudgmentOf,
  stemAttributes,
  type CalculationResult,
  type ChartAnalysis,
  type EokbuJudgment,
  type JohuYongsin,
  type JudgmentSources,
  type MonthTiming,
  type ProfileComparison,
  type ProfileComparisonAspect,
  type ProfileJudgment,
  type StrengthAnalysis,
} from '@yeoksul/engine';
import {
  getSchoolProfile,
  listSchoolProfiles,
  type Citation,
  type FiveElement,
  type RuleCard,
  type YongsinRelation,
  type YongsinRole,
} from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';

import { webfontText } from '@/lib/hanja-forms';

import { citationLabel } from './glossary';
import { elementLabel } from './labels';
import { withSubject, withTopic } from './particles';
import { slotLabel } from './reading';
import {
  GYEOKGUK_LABELS,
  STRENGTH_FACTOR_LABELS,
  STRENGTH_LEVEL_LABELS,
  STRENGTH_COMBINATION_LABELS,
  STRENGTH_ROOT_LABELS,
  TEN_GOD_GROUP_LABELS,
  specialStructureLabel,
} from './yongsin-labels';

/** 비율 → 백분율 */
const PERCENT = 100;

/** 억부·조후 관계 설명 카드 (T3.8, 결과 화면에서만 불러온다) */
const YONGSIN_CARDS: readonly RuleCard[] = listRuleCards().filter((card) =>
  card.then.tags.includes('yongsin'),
);

/** 결과 화면의 강약·용신 보고서 (T3.9) */
export interface YongsinReport {
  /** 계산에 쓴 학파 프로파일의 판단 */
  readonly judgment: ProfileJudgment;
  /** 모든 프로파일의 판단과 갈리는 항목 (전문가 모드) */
  readonly comparison: ProfileComparison;
  /** 억부·조후 관계 설명 카드 */
  readonly relationCard: RuleCard | undefined;
  readonly timing: MonthTiming;
  readonly hourKnown: boolean;
  /** 판단별 근거 자료 (T3.11: 강약·억부·역할·조후·격국) */
  readonly sources: JudgmentSources;
}

/** 계산 결과에서 강약·용신 보고서를 만든다. 사령·조후 보름은 출생 순간의 그달 안 시점을 쓴다 */
export function yongsinReportOf(result: CalculationResult, analysis: ChartAnalysis): YongsinReport {
  const { pillars, monthTiming: timing, options } = result;
  const comparison = compareProfiles(pillars, listSchoolProfiles(), timing);
  const judgment =
    comparison.judgments.find((item) => item.profileId === options.profileId) ??
    profileJudgmentOf(pillars, getSchoolProfile(options.profileId), timing);
  const facts = chartFacts(
    pillars,
    analysis,
    judgment.strength,
    judgment.yongsin,
    judgment.gyeokguk,
  );
  const [relationCard] = matchRuleCards(YONGSIN_CARDS, facts);
  return {
    judgment,
    comparison,
    relationCard,
    timing,
    hourKnown: result.hourKnown,
    sources: judgmentSourcesOf(judgment),
  };
}

/** 0.5625 → '56%' */
export function percentLabel(ratio: number): string {
  return `${String(Math.round(ratio * PERCENT))}%`;
}

/** 출처 묶음 → 'DV-D34 「…」 · DV-D32 …' */
export function citationsLabel(citations: readonly Citation[] | undefined): string {
  return (citations ?? []).map(citationLabel).join(' · ');
}

/** 관계 이름 (카드 제목) */
export function relationLabel(relation: YongsinRelation): string {
  const card = YONGSIN_CARDS.find((item) => 'value' in item.when && item.when.value === relation);
  return card?.title ?? relation;
}

/** 역할의 오행 (없으면 undefined) */
export function roleElement(eokbu: EokbuJudgment, role: YongsinRole): FiveElement | undefined {
  return eokbu.status === 'decided'
    ? eokbu.roles.find((item) => item.role === role)?.element
    : undefined;
}

/** 강약 한 문장 (중화는 '경계'로 두고 단정하지 않는다, FR-STR-03) */
export function strengthSentence(strength: StrengthAnalysis): string {
  const { element } = stemAttributes(strength.dayMaster);
  const subject = withTopic(`일간 ${strength.dayMaster} ${elementLabel(element)}`);
  const ratio = percentLabel(strength.supportRatio);
  if (strength.level === 'balanced') {
    return `${subject} 돕는 힘이 ${ratio}로 중화에 가까워, 신강·신약을 단정하지 않고 '경계'로 둡니다.`;
  }
  return `${subject} ${STRENGTH_LEVEL_LABELS[strength.level]}한 편입니다 (돕는 힘 ${ratio}).`;
}

/** 종아로 보였지만 재성이 없는 보류의 덧붙임 (「顺局」 必要局中有财 계열, T7.3 RV-012) */
const JONGA_NO_WEALTH_NOTE = ' 다만 재성이 없어 종아격인지는 분명하지 않습니다.';

/** 억부 한 문장: 용신·희신·기신(경계면 잠정), 또는 보류 이유 */
export function eokbuSentence(eokbu: EokbuJudgment): string {
  if (eokbu.status === 'held') {
    const names = eokbu.special.map(specialStructureLabel);
    const jonga = eokbu.special.some((item) => item.kind === 'jonga');
    const note = jonga && eokbu.groupScores.jaeseong === 0 ? JONGA_NO_WEALTH_NOTE : '';
    return `${[...new Set(names)].join('·')} 같은 특수 구조로 보여, 억부 용신은 판단을 보류합니다.${note}`;
  }
  if (eokbu.status === 'undecided') return '그래서 억부 용신은 정하지 않습니다.';
  const phrase = (role: YongsinRole) => {
    const element = roleElement(eokbu, role);
    return element === undefined ? '' : withSubject(elementLabel(element));
  };
  const roles = `${phrase('yongsin')} 용신, ${phrase('huisin')} 희신, ${phrase('gisin')} 기신입니다.`;
  // 전왕은 억부로 누르지 않고 왕한 기운을 식상으로 흘려보내는 쪽(순세)으로 본다 (T8.3 RV-037)
  if ('special' in eokbu) {
    const names = [...new Set(eokbu.special.map(specialStructureLabel))].join('·');
    return `${names} 같은 특수 구조로 보여, 억누르지 않고 왕한 기운을 흘려보내는 쪽으로 보면 ${roles}`;
  }
  // 경계인데 기운 쪽 규칙으로 낸 용신은 잠정이라고 밝힌다 (T7.4, balanced: leaning)
  const lead = eokbu.provisional
    ? '단정하지는 않지만 조금 기운 쪽을 따라 억부로 보면'
    : '억부로 보면';
  const yongsinName = eokbu.provisional ? '잠정 용신' : '용신';
  return `${lead} ${phrase('yongsin')} ${yongsinName}, ${phrase('huisin')} 희신, ${phrase('gisin')} 기신입니다.`;
}

/** 조후 천간 목록 '丙 화(火)·癸 수(水)' */
export function johuStemsLabel(johu: JohuYongsin, which: 'primary' | 'auxiliary'): string {
  return johu[which].map((item) => `${item.stem} ${elementLabel(item.element)}`).join('·');
}

/** 쉬운 모드 요약 한 단락 (문장 배열, 웹폰트에 없는 간체자는 정자로) */
export function easySummary(report: YongsinReport): string[] {
  const { strength, yongsin } = report.judgment;
  const johu = `태어난 달의 차고 더움으로 보는 조후 용신은 ${johuStemsLabel(yongsin.johu, 'primary')}입니다.`;
  const relation = report.relationCard?.then.easy;
  return [
    strengthSentence(strength),
    eokbuSentence(yongsin.eokbu),
    johu,
    ...(relation === undefined ? [] : [relation]),
  ].map(webfontText);
}

/** 강약 기여 표의 한 줄 (FR-STR-02) */
export interface ContributionRow {
  readonly where: string;
  readonly stem: string;
  readonly group: string;
  readonly basis: string;
  readonly score: string;
}

/** 득령·득지·득세 기여 표 */
export function contributionRows(strength: StrengthAnalysis): ContributionRow[] {
  return strength.contributions.map((item) => {
    const factor = item.factor === null ? undefined : STRENGTH_FACTOR_LABELS[item.factor];
    const root = item.root === null ? undefined : STRENGTH_ROOT_LABELS.get(item.root);
    const combined =
      item.combined === undefined ? undefined : STRENGTH_COMBINATION_LABELS[item.combined];
    return {
      where: slotLabel(item.position, item.part),
      stem: item.stem,
      group: TEN_GOD_GROUP_LABELS[item.tenGodGroup],
      basis: [combined, factor, root].filter((text) => text !== undefined).join(' · ') || '빼는 힘',
      score: String(item.score),
    };
  });
}

/** 프로파일 비교 표의 한 줄 */
export interface ProfileRow {
  readonly label: string;
  readonly values: readonly string[];
  /** 프로파일마다 값이 다른지 */
  readonly differs: boolean;
}

/** 비교 항목 이름 */
const ASPECT_LABELS: Readonly<Record<ProfileComparisonAspect, string>> = {
  strength: '강약',
  eokbu: '억부 용신',
  relation: '억부·조후',
  gyeokguk: '격국',
};

/** 프로파일 하나의 항목 값 (화면 표시) */
function aspectText(judgment: ProfileJudgment, aspect: ProfileComparisonAspect): string {
  const { eokbu } = judgment.yongsin;
  switch (aspect) {
    case 'strength':
      return `${STRENGTH_LEVEL_LABELS[judgment.strength.level]} ${percentLabel(judgment.strength.supportRatio)}`;
    case 'eokbu': {
      if (eokbu.status === 'held') return '판단 보류';
      const element = roleElement(eokbu, 'yongsin');
      return element === undefined ? '정하지 않음' : elementLabel(element);
    }
    case 'relation':
      return relationLabel(judgment.yongsin.relation);
    case 'gyeokguk':
      return GYEOKGUK_LABELS[judgment.gyeokguk.gyeokguk];
  }
}

/** 프로파일 비교 표 (FR-YS-06) */
export function profileRows(comparison: ProfileComparison): ProfileRow[] {
  return PROFILE_COMPARISON_ASPECTS.map((aspect) => ({
    label: ASPECT_LABELS[aspect],
    values: comparison.judgments.map((judgment) => aspectText(judgment, aspect)),
    differs: comparison.differences.includes(aspect),
  }));
}
