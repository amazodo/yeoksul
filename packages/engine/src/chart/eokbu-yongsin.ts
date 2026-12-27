/**
 * 억부 용신 (T3.4, FR-YS-01): 일간 강약(T3.3)에 따라 용신의 십신 묶음을 고르고,
 * 용신 오행과의 관계로 희신·기신·구신·한신을 정한다. 구신·한신은 전문가 모드에서만 보인다 (T3.9).
 * 규칙과 출처는 지식 데이터 eokbu-yongsin·yongsin-roles 표에 있다 (docs/tasks/T3.4-eokbu-yongsin.md).
 * 희신·기신 정의는 학파 프로파일의 yongsin-roles 변형과 diseaseHuisin 설정으로 고른다 (T4.3).
 */
import {
  DEFAULT_EOKBU_YONGSIN_VARIANT,
  DEFAULT_YONGSIN_ROLES_VARIANT,
  FIVE_ELEMENTS,
  TEN_GOD_GROUPS,
  type BalancedYongsinRule,
  type BorderOutputRule,
  type DiseaseHuisinRule,
  type EokbuYongsinVariant,
  type EokbuYongsinRow,
  type FiveElement,
  type TenGodGroup,
  type YongsinAbundance,
  type YongsinRole,
  type YongsinRolesVariant,
} from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';

import { stemAttributes } from '../ganji/attributes';
import { elementRelation, tenGodGroupOfElement } from '../ganji/ten-gods';
import { borderStepHolds, factsHold, type EokbuChartFacts } from './eokbu-facts';
import type { StrengthAnalysis } from './strength';

/** 신약일 때 가장 센 빼는 힘을 고르는 순서 (점수가 같으면 앞) */
export const WEAK_DOMINANT_ORDER: readonly TenGodGroup[] = ['gwanseong', 'siksang', 'jaeseong'];

/** 신강일 때 가장 센 돕는 힘을 고르는 순서 (점수가 같으면 앞) */
export const STRONG_DOMINANT_ORDER: readonly TenGodGroup[] = ['bigeop', 'inseong'];

/** 일간을 돕는 묶음 */
const HELPING_GROUPS: readonly TenGodGroup[] = ['bigeop', 'inseong'];

/** 희신·기신 정의 옵션 (학파 프로파일의 tableVariants['yongsin-roles']·settings.yongsin.diseaseHuisin) */
export interface YongsinRoleOptions {
  readonly variant: YongsinRolesVariant;
  readonly diseaseHuisin: DiseaseHuisinRule;
}

/** 기본 프로파일의 역할 정의 */
export const DEFAULT_YONGSIN_ROLE_OPTIONS: YongsinRoleOptions = {
  variant: DEFAULT_YONGSIN_ROLES_VARIANT,
  diseaseHuisin: 'month',
};

/** 억부 규칙 옵션 (T4.4): 규칙 표 변형(신강 순서)과 경계(중화)일 때 처리 */
export interface EokbuRuleOptions {
  readonly variant: EokbuYongsinVariant;
  readonly balanced: BalancedYongsinRule;
  /** 경계 식상격의 잠정 용신 (balanced: leaning일 때만 뜻이 있다) */
  readonly borderOutput: BorderOutputRule;
}

/** 기본 프로파일의 억부 규칙 */
export const DEFAULT_EOKBU_RULE_OPTIONS: EokbuRuleOptions = {
  variant: DEFAULT_EOKBU_YONGSIN_VARIANT,
  balanced: 'leaning',
  borderOutput: 'bigeop',
};

/** 역할 하나: 오행과, 일간에서 본 십신 묶음 */
export interface YongsinRoleElement {
  readonly role: YongsinRole;
  readonly element: FiveElement;
  readonly tenGodGroup: TenGodGroup;
  /** 원국 글자(지장간 뿌리 포함)에 이 묶음이 있는지 */
  readonly inChart: boolean;
}

/** 억부 용신 결과 */
export interface EokbuYongsin {
  /** decided: 용신을 정함 / undecided: 중화(경계)라 단정하지 않음 (FR-STR-03) */
  readonly status: 'decided' | 'undecided';
  /** 쓴 규칙 (id·설명·출처). 보류면 null */
  readonly rule: EokbuYongsinRow | null;
  /** 신약이면 가장 센 빼는 힘, 신강이면 가장 센 돕는 힘. 보류면 null */
  readonly dominant: TenGodGroup | null;
  /** 용신·희신·기신·구신·한신 순 (정의에 따라 한신이 둘일 수 있다). 보류면 빈 배열 */
  readonly roles: readonly YongsinRoleElement[];
  /** 쓴 역할 정의 */
  readonly roleOptions: YongsinRoleOptions;
  /** 쓴 억부 규칙 (T4.4) */
  readonly ruleOptions: EokbuRuleOptions;
  /** 경계(중화)인데 기운 쪽 규칙으로 정한 잠정 용신인지 (balanced: leaning) */
  readonly provisional: boolean;
  /** 희신이 병이라 용신이 생하는 오행으로 넘겼는지 (diseaseHuisin: next) */
  readonly huisinShifted: boolean;
  /** 십신 묶음별 강약 점수 (계산 과정) */
  readonly groupScores: Readonly<Record<TenGodGroup, number>>;
}

/** 강약 기여를 십신 묶음별로 더한다 */
export function groupScoresOf(strength: StrengthAnalysis): Record<TenGodGroup, number> {
  const scores = Object.fromEntries(TEN_GOD_GROUPS.map((group) => [group, 0])) as Record<
    TenGodGroup,
    number
  >;
  for (const item of strength.contributions) scores[item.tenGodGroup] += item.score;
  return scores;
}

/** 후보 가운데 점수가 가장 큰 묶음 (같으면 순서가 앞인 것) */
function dominantOf(
  scores: Record<TenGodGroup, number>,
  order: readonly TenGodGroup[],
): TenGodGroup {
  return order.reduce((best, group) => (scores[group] > scores[best] ? group : best));
}

/** 일간 오행에서 십신 묶음에 해당하는 오행 */
export function elementOfGroup(dayElement: FiveElement, group: TenGodGroup): FiveElement {
  const found = FIVE_ELEMENTS.find(
    (element) => tenGodGroupOfElement(dayElement, element) === group,
  );
  if (found === undefined) throw new Error(`십신 묶음의 오행을 찾을 수 없습니다: ${group}`);
  return found;
}

/** 규칙 행을 고를 때 보는 것 */
interface RuleContext {
  readonly dominant: TenGodGroup;
  readonly monthGroup: TenGodGroup;
  readonly scores: Record<TenGodGroup, number>;
  readonly facts: EokbuChartFacts | null;
  readonly provisional: boolean;
  readonly borderOutput: BorderOutputRule;
}

/** 가장 센 묶음이 나머지 모든 묶음보다도 센지 (dominantOverall, 같은 점수면 아니다) */
function dominatesAll({ dominant, scores }: RuleContext): boolean {
  return TEN_GOD_GROUPS.every((group) => group === dominant || scores[group] < scores[dominant]);
}

/** 규칙 행의 조건이 모두 맞는지 */
function ruleHolds(row: EokbuYongsinRow, ctx: RuleContext): boolean {
  const monthDraining = !HELPING_GROUPS.includes(ctx.monthGroup);
  return (
    (row.dominant === undefined || row.dominant === ctx.dominant) &&
    (row.dominantOverall === undefined || dominatesAll(ctx)) &&
    (row.monthDraining === undefined || row.monthDraining === monthDraining) &&
    (row.monthGroup === undefined || row.monthGroup === ctx.monthGroup) &&
    (row.present === undefined || ctx.scores[row.present] > 0) &&
    (row.presentAny === undefined || row.presentAny.some((group) => ctx.scores[group] > 0)) &&
    factsHold(row, ctx.facts) &&
    borderStepHolds(row, ctx.provisional, ctx.borderOutput)
  );
}

/** 역할 한 줄을 만든다 (십신 묶음과 원국에 있는지 붙임) */
function roleElementOf(
  dayElement: FiveElement,
  scores: Readonly<Record<TenGodGroup, number>>,
  role: YongsinRole,
  element: FiveElement,
): YongsinRoleElement {
  const group = tenGodGroupOfElement(dayElement, element);
  return { role, element, tenGodGroup: group, inChart: scores[group] > 0 };
}

/**
 * 용신 오행에서 희신·기신·구신·한신을 정한다 (yongsin-roles 표의 변형, 「闲神」).
 * 억부 용신은 모자란 기운이라 기본이 deficient다.
 */
export function yongsinRolesOf(
  dayElement: FiveElement,
  yongsin: FiveElement,
  abundance: YongsinAbundance,
  scores: Readonly<Record<TenGodGroup, number>>,
  variant: YongsinRolesVariant = DEFAULT_YONGSIN_ROLES_VARIANT,
): YongsinRoleElement[] {
  const toRole = (role: YongsinRole, element: FiveElement) =>
    roleElementOf(dayElement, scores, role, element);
  const others = getJudgmentRows('yongsin-roles', variant)
    .filter((row) => row.abundance === abundance)
    .map((row) => {
      const element = FIVE_ELEMENTS.find(
        (item) => item !== yongsin && elementRelation(yongsin, item) === row.relation,
      );
      if (element === undefined) throw new Error(`역할 오행을 찾을 수 없습니다: ${row.role}`);
      return toRole(row.role, element);
    });
  return [toRole('yongsin', yongsin), ...others];
}

/**
 * 희신이 억부와 거꾸로 가면(신약인데 일간을 빼는 묶음, 신강인데 일간을 돕는 묶음) 병으로 보고,
 * 용신이 생하는 오행과 역할을 맞바꾼다 (T4.3).
 * 예: 신약에 인성 용신이면 희신이 관살이 되는데, 이때 비겁을 희신으로 본다 (Q3 규칙표 질문 5).
 * 신강에 식상 용신이면 희신이 비겁이 되는데, 이때 재성을 희신으로 본다.
 */
export function shiftDiseaseHuisin(
  roles: readonly YongsinRoleElement[],
  weak: boolean,
  dayElement: FiveElement,
  scores: Readonly<Record<TenGodGroup, number>>,
): YongsinRoleElement[] | null {
  const yongsin = roles.find((item) => item.role === 'yongsin')?.element;
  const huisin = roles.find((item) => item.role === 'huisin');
  if (yongsin === undefined || huisin === undefined) return null;
  if (HELPING_GROUPS.includes(huisin.tenGodGroup) === weak) return null;
  const next = FIVE_ELEMENTS.find((element) => elementRelation(yongsin, element) === 'iGenerate');
  const nextRole = roles.find((item) => item.element === next)?.role;
  if (next === undefined || nextRole === undefined) return null;
  return roles.map((item) => {
    if (item.role === 'huisin') return roleElementOf(dayElement, scores, 'huisin', next);
    if (item.element === next) return roleElementOf(dayElement, scores, nextRole, huisin.element);
    return item;
  });
}

/**
 * 억부와 거꾸로 가는 희신을 넘길지: next는 늘, month는 희신 묶음이 월령을 차지할 때만.
 * month 근거: 「闲神」 例1(신강, 월령 인성)은 비겁을, 「八、地支」 例3(신약, 월령 식상)은 관을 희신으로 두고,
 * 「何知章」 例16(신약, 월령 관살)은 비겁을 희신으로 둔다.
 */
function shouldShift(
  rule: DiseaseHuisinRule,
  base: readonly YongsinRoleElement[],
  monthGroup: TenGodGroup,
): boolean {
  if (rule === 'next') return true;
  const huisin = base.find((item) => item.role === 'huisin');
  return rule === 'month' && huisin?.tenGodGroup === monthGroup;
}

/** 용신 묶음에서 역할을 정하고, 설정에 따라 억부와 거꾸로 가는 희신을 넘긴다 */
function decidedRolesOf(
  dayElement: FiveElement,
  groups: { readonly yongsin: TenGodGroup; readonly month: TenGodGroup },
  weak: boolean,
  scores: Readonly<Record<TenGodGroup, number>>,
  options: YongsinRoleOptions,
): Pick<EokbuYongsin, 'roles' | 'huisinShifted'> {
  const yongsin = elementOfGroup(dayElement, groups.yongsin);
  const base = yongsinRolesOf(dayElement, yongsin, 'deficient', scores, options.variant);
  const shifted = shouldShift(options.diseaseHuisin, base, groups.month)
    ? shiftDiseaseHuisin(base, weak, dayElement, scores)
    : null;
  return { roles: shifted ?? base, huisinShifted: shifted !== null };
}

/** 규칙 행·역할을 정할 때 넘기는 설정과 원국 사실 */
interface DecideOptions {
  readonly roles: YongsinRoleOptions;
  readonly rules: EokbuRuleOptions;
  readonly context: Pick<RuleContext, 'facts' | 'provisional' | 'borderOutput'>;
}

/** 강약 쪽(신약·신강)이 정해진 뒤 규칙 행과 역할을 정한다 */
function decidedOf(
  strength: StrengthAnalysis,
  level: 'weak' | 'strong',
  groupScores: Record<TenGodGroup, number>,
  options: DecideOptions,
): Pick<EokbuYongsin, 'rule' | 'dominant' | 'roles' | 'huisinShifted'> {
  const dayElement = stemAttributes(strength.dayMaster).element;
  const monthGroup = tenGodGroupOfElement(dayElement, stemAttributes(strength.monthStem).element);
  const dominant = dominantOf(
    groupScores,
    level === 'weak' ? WEAK_DOMINANT_ORDER : STRONG_DOMINANT_ORDER,
  );
  const ctx: RuleContext = { dominant, monthGroup, scores: groupScores, ...options.context };
  const rule = getJudgmentRows('eokbu-yongsin', options.rules.variant).find(
    (row) => row.strength === level && ruleHolds(row, ctx),
  );
  if (rule === undefined) throw new Error(`억부 용신 규칙이 없습니다: ${level}·${dominant}`);
  const group = rule.yongsin === 'month' ? monthGroup : rule.yongsin;
  const groups = { yongsin: group, month: monthGroup };
  const weak = level === 'weak';
  return {
    rule,
    dominant,
    ...decidedRolesOf(dayElement, groups, weak, groupScores, options.roles),
  };
}

/**
 * 억부 용신을 정한다 (FR-YS-01). 중화(경계)이면 용신을 단정하지 않는다.
 * 규칙은 eokbu-yongsin 표(변형은 프로파일)의 강약이 같은 행 가운데 조건이 맞는 첫 행이다.
 * balanced: leaning이면 경계라도 기운 쪽 규칙으로 잠정 용신을 낸다 (T4.4, 규칙표 2-⑩).
 * 원국 사실(facts)이 없으면 투출·통근 같은 원국 조건이 있는 행은 쓰지 않는다.
 */
export function eokbuYongsin(
  strength: StrengthAnalysis,
  roleOptions: YongsinRoleOptions = DEFAULT_YONGSIN_ROLE_OPTIONS,
  ruleOptions: EokbuRuleOptions = DEFAULT_EOKBU_RULE_OPTIONS,
  facts: EokbuChartFacts | null = null,
): EokbuYongsin {
  const groupScores = groupScoresOf(strength);
  const common = { groupScores, roleOptions, ruleOptions };
  const balanced = strength.level === 'balanced';
  if (balanced && ruleOptions.balanced === 'hold') {
    const undecided = { rule: null, dominant: null, roles: [], huisinShifted: false };
    return { status: 'undecided', ...undecided, provisional: false, ...common };
  }
  const level = strength.level === 'balanced' ? strength.leaning : strength.level;
  const context = { facts, provisional: balanced, borderOutput: ruleOptions.borderOutput };
  const options = { roles: roleOptions, rules: ruleOptions, context };
  const decided = decidedOf(strength, level, groupScores, options);
  return { status: 'decided', ...decided, provisional: balanced, ...common };
}
