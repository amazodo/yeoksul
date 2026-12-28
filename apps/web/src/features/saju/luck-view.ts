/**
 * 운의 흐름 보기 (T4.8): 대운표(FR-LUCK-01~03), 세운(FR-LUCK-04), 월운(FR-LUCK-05), 운과 원국(FR-LUCK-06).
 * 계산은 브라우저에서 한다 (NFR-PRIV-02). 좋고 나쁨의 문장은 규칙 카드(luck-interaction)가 맡는다.
 * 세운은 올해 운 카드(year-luck, T5.5)도 함께 맞춘다. 화면에 붙이는 것은 해석 조립(T5.6)이다.
 */
import {
  calculateDaeun,
  chartFacts,
  daeunHandoverIn,
  luckFacts,
  luckInteractionOf,
  luckPairRelationOf,
  matchRuleCards,
  profileJudgmentOf,
  SEUN_YEAR_RANGE,
  seunAt,
  seunOf,
  type BirthInput,
  type CalculationResult,
  type ChartAnalysis,
  type Daeun,
  type DaeunCalculation,
  type DaeunPillar,
  type EokbuJudgment,
  type FourPillars,
  type LuckInteraction,
  type LuckPairRelation,
  type Seun,
  type UtcInstant,
  type YearLuck,
} from '@yeoksul/engine';
import {
  getSchoolProfile,
  type BranchDestructionsVariant,
  type RuleCard,
  type RuleFacts,
  type TwelveStagesVariant,
} from '@yeoksul/knowledge';
import { listRuleCards } from '@yeoksul/knowledge/rules';

/** 운 규칙 카드 (luck-interaction) */
const LUCK_CARDS = listRuleCards().filter((card) => card.id.startsWith('luck-'));

/** 올해 운 규칙 카드 (year-luck, T5.5): 세운을 올해 운으로 볼 때만 맞는다 */
const YEAR_CARDS = listRuleCards().filter((card) => card.id.startsWith('year-'));

/** 세운을 고를 수 있는 햇수: 태어난 해부터 100년 */
const SEUN_YEARS_AFTER_BIRTH = 100;

/** 운을 원국에 맞춰 볼 때 쓰는 것: 원국, 억부 역할, 원국 사실, 파 변형 */
export interface LuckContext {
  readonly pillars: FourPillars;
  readonly eokbu: EokbuJudgment;
  readonly facts: RuleFacts;
  readonly destructionVariant: BranchDestructionsVariant;
  readonly stageVariant: TwelveStagesVariant;
}

/** 대운 보기 */
export interface DaeunView {
  /** 대표 대운과, 시각 모름·경계 출생이면 다른 해석의 대운 */
  readonly calculation: DaeunCalculation;
  /** 지금 흐르는 대운 (첫 교운 전이면 null) */
  readonly current: DaeunPillar | null;
}

/** 운 하나와 원국: 관계와 맞는 카드 */
export interface LuckReading {
  readonly interaction: LuckInteraction;
  readonly cards: readonly RuleCard[];
}

/** 세운 하나: 그해 입춘에 흐르는 대운과의 관계까지 */
export interface SeunView extends LuckReading {
  readonly seun: Seun;
  readonly daeun: DaeunPillar | null;
  readonly versus: LuckPairRelation | null;
  /** 그해 안에 교운하는 대운 칸 (없으면 null, T4.8 결정 6) */
  readonly handover: DaeunPillar | null;
  /** 올해 운 카드 (일·재물·관계·건강 관리, T5.5) */
  readonly yearCards: readonly RuleCard[];
}

/** 계산에 쓴 프로파일로 운을 볼 바탕을 만든다 (억부 역할은 강약·용신 영역과 같다) */
export function luckContextOf(result: CalculationResult, analysis: ChartAnalysis): LuckContext {
  const profile = getSchoolProfile(result.options.profileId);
  const judgment = profileJudgmentOf(result.pillars, profile, result.monthTiming);
  return {
    pillars: result.pillars,
    eokbu: judgment.yongsin.eokbu,
    facts: chartFacts(
      result.pillars,
      analysis,
      judgment.strength,
      judgment.yongsin,
      judgment.gyeokguk,
    ),
    destructionVariant: profile.tableVariants['branch-destructions'],
    stageVariant: profile.tableVariants['twelve-stages'],
  };
}

/** 순간에 흐르는 대운: 교운 순간이 그 순간과 같거나 앞인 마지막 칸 */
export function daeunPillarAt(daeun: Daeun, instant: UtcInstant): DaeunPillar | null {
  const passed = daeun.pillars.filter(
    (pillar) => pillar.handover.epochMilliseconds <= instant.epochMilliseconds,
  );
  return passed.at(-1) ?? null;
}

/** 출생 입력의 대운 보기. 지원 범위 밖이면 null (사주 계산이 먼저 오류를 보인다) */
export function daeunViewOf(input: BirthInput, now: UtcInstant): DaeunView | null {
  const outcome = calculateDaeun(input);
  if (!outcome.ok) return null;
  return { calculation: outcome.value, current: daeunPillarAt(outcome.value.primary, now) };
}

/** 운 간지 하나를 원국에 맞춰 읽는다. 세운을 올해 운으로 볼 때만 year를 넘긴다 */
function readLuck(
  context: LuckContext,
  luck: DaeunPillar['ganji'],
  versus: LuckPairRelation | null,
  year: YearLuck | null = null,
): LuckReading & { readonly facts: RuleFacts } {
  const interaction = luckInteractionOf(
    context.pillars,
    luck,
    context.eokbu,
    context.destructionVariant,
  );
  const facts = luckFacts(context.facts, interaction, versus, year);
  return { interaction, facts, cards: matchRuleCards(LUCK_CARDS, facts) };
}

/** 대운 한 칸과 원국 */
export function daeunReadingOf(context: LuckContext, pillar: DaeunPillar): LuckReading {
  const { interaction, cards } = readLuck(context, pillar.ganji, null);
  return { interaction, cards };
}

/** 세운 한 해: 원국과의 관계, 그해 입춘에 흐르는 대운과의 관계 (「歲運論」), 올해 운 카드 */
export function seunViewOf(context: LuckContext, daeun: Daeun | null, year: number): SeunView {
  const seun = seunOf(year);
  const running = daeun === null ? null : daeunPillarAt(daeun, seun.start.instant);
  const versus =
    running === null
      ? null
      : luckPairRelationOf(running.ganji, seun.ganji, context.destructionVariant);
  const handover = daeun === null ? null : daeunHandoverIn(daeun, seun);
  const { interaction, facts, cards } = readLuck(context, seun.ganji, versus, {
    handover: handover !== null,
  });
  const yearCards = matchRuleCards(YEAR_CARDS, facts);
  return { seun, daeun: running, versus, handover, interaction, cards, yearCards };
}

/** 세운을 고를 수 있는 해: 태어난 사주 연도부터 100년 (절입 시각 표 범위 안) */
export function seunYearRangeOf(birth: UtcInstant): { first: number; last: number } {
  const birthYear = seunAt(birth).year;
  return {
    first: Math.max(SEUN_YEAR_RANGE.first, birthYear),
    last: Math.min(SEUN_YEAR_RANGE.last, birthYear + SEUN_YEARS_AFTER_BIRTH),
  };
}

/** 처음 고른 해: 지금이 든 사주 연도(입춘 기준 올해). 범위 밖이면 가까운 끝 */
export function initialSeunYear(range: { first: number; last: number }, now: UtcInstant): number {
  // 범위 밖 순간에는 절입 표가 없으니 양력 연도로 먼저 끝에 붙인다 (사주 연도 ≤ 양력 연도)
  const calendarYear = new Date(now.epochMilliseconds).getUTCFullYear();
  if (calendarYear <= range.first) return range.first;
  if (calendarYear > range.last) return range.last;
  return Math.max(seunAt(now).year, range.first);
}

/** 보여 줄 세운 두 해: 고른 해와 다음 해 (기본은 올해·내년, 범위 끝이면 한 해) */
export function shownSeunYears(selected: number, range: { last: number }): number[] {
  return selected < range.last ? [selected, selected + 1] : [selected];
}

/** 카드의 쉬운 문장과 보완 문장 (약점 카드는 보완 방향을 바로 뒤에, FR-INT-06. 같은 문장은 한 번만) */
export function easyLines(cards: readonly RuleCard[]): string[] {
  const lines = cards.flatMap((card) => [card.then.easy, card.then.remedy]);
  return [...new Set(lines.filter((line) => line !== undefined))];
}
