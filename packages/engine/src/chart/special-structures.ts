/**
 * 특수 구조 (T3.7, FR-YS-05·FR-STR-03): 종격·일행득기(전왕)·화기처럼 일반 억부로 보기 어려운 구조를 찾는다.
 * v1은 찾아서 판단 보류와 이유만 내고, 특수격의 용신은 정하지 않는다. 조건과 문턱은 special-structures 표가 정한다.
 */
import {
  FIVE_ELEMENTS,
  type Branch,
  type Citation,
  type FiveElement,
  type FollowGyeokguk,
  type HiddenStemsVariant,
  type SpecialStructureRow,
  type SpecialStructureSettings,
  type Stem,
  type TenGodGroup,
} from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';

import { controlledElement, generatedElement, stemAttributes } from '../ganji/attributes';
import { mainStemOf } from '../ganji/hidden-stems';
import { branchRelationsOf, completeBranchGroupsIn } from '../ganji/relations';
import { tenGodGroupOfElement, tenGodOf } from '../ganji/ten-gods';
import type { FourPillars, PillarPosition } from '../types/pillars';
import { eokbuChartFactsOf } from './eokbu-facts';
import {
  DEFAULT_EOKBU_RULE_OPTIONS,
  DEFAULT_YONGSIN_ROLE_OPTIONS,
  elementOfGroup,
  eokbuYongsin,
  groupScoresOf,
  yongsinRolesOf,
  type EokbuRuleOptions,
  type EokbuYongsin,
  type YongsinRoleOptions,
} from './eokbu-yongsin';
import type { EokbuChartFacts } from './eokbu-facts';
import type { StrengthAnalysis, StrengthContribution } from './strength';

/** 특수 구조 이름: 종격, 또는 전왕·화기 + 오행 (T3.2 격국 어휘와 같다) */
export type SpecialStructureKind =
  FollowGyeokguk | `jeonwang.${FiveElement}` | `hwagi.${FiveElement}`;

/** 찾은 특수 구조 하나 */
export interface SpecialStructure {
  readonly kind: SpecialStructureKind;
  /** 맞은 규칙 행: 원문 구절(quote)·출처(sources)·보류 이유(description) */
  readonly rule: SpecialStructureRow;
}

/** 특수 구조라서 억부 용신을 확정하지 않은 결과 */
export interface HeldYongsin {
  readonly status: 'held';
  readonly special: readonly SpecialStructure[];
  readonly groupScores: Readonly<Record<TenGodGroup, number>>;
  /**
   * 잠정 용신 (T9.1, settings.special.heldYongsin: tentative): 특수 구조가 아니라 보통 사주로 볼 때의 용신.
   * 특수 구조가 맞으면 운의 좋고 나쁨이 거꾸로 되므로 운의 역할·희신·기신에는 쓰지 않는다. 낼 수 없으면 null
   */
  readonly tentative: EokbuYongsin | null;
}

/**
 * 전왕 순세 용신 (T8.3 RV-037, settings.special.jeonwangYongsin: output): 억부 규칙 행이 아니라
 * 일행득기의 기세를 따라 식상을 용신으로 낸 결과. rule은 null이고 special에 전왕 규칙 행이 있다
 */
export interface FollowedYongsin extends EokbuYongsin {
  readonly special: readonly SpecialStructure[];
}

/** 전왕 순세 용신의 근거 (화면의 근거 항목·자료 ID, T8.3 RV-037) */
export const FOLLOWED_YONGSIN_BASIS: {
  readonly description: string;
  readonly quote: string;
  readonly sources: readonly Citation[];
} = {
  description:
    '일행득기(전왕)는 한 오행이 왕해 억누르지 않는다. 식상이 투출하거나 지지 본기에 있으면 그 식상으로 왕한 기운을 흘려보낸다(순세). 식상이 없으면 판단을 보류한다.',
  quote: '独象喜行化地',
  sources: [{ id: 'DV-D33', locator: '通神论 「十、形象」 (独象喜行化地，而化神要昌)' }],
};

/** 종강·종왕으로 보류한 사주의 잠정 용신이 식상인 근거 (화면의 근거 항목·자료 ID, T9.1) */
export const TENTATIVE_OUTPUT_BASIS: typeof FOLLOWED_YONGSIN_BASIS = {
  description:
    '종강·종왕이 아니라 보통의 신강한 사주로 보면, 월령을 얻어 강하고 누르는 관살이 없으므로 보이는 식상으로 남는 힘을 흘려보낸다. 식상은 투출하거나 지지 본기에 있어야 한다.',
  quote: '用食神顺其气势，泄其菁英',
  sources: [{ id: 'DV-D33', locator: '通神论 「二十七、刚柔」 任氏曰 (用食神顺其气势)' }],
};

/** 억부 용신 또는 판단 보류 (전왕 순세 용신 포함) */
export type EokbuJudgment = EokbuYongsin | HeldYongsin | FollowedYongsin;

/** 일간에서 힘을 빼는 십신 묶음 (같은 점수면 앞의 것) */
const DRAINING_GROUPS = ['siksang', 'jaeseong', 'gwanseong'] as const;
type DrainingGroup = (typeof DRAINING_GROUPS)[number];

/** 가장 센 빼는 묶음을 따르는 종격 */
const FOLLOW_KIND_OF: Readonly<Record<DrainingGroup, FollowGyeokguk>> = {
  siksang: 'jonga',
  jaeseong: 'jongjae',
  gwanseong: 'jongsal',
};

/** 일간을 돕는 십신 묶음 */
const HELPING_GROUPS: ReadonlySet<TenGodGroup> = new Set(['bigeop', 'inseong']);

/** 무거운 뿌리 (「从象」 无地人元: 이 뿌리가 있으면 약한 쪽 종격이 아니다) */
const HEAVY_ROOTS: ReadonlySet<string> = new Set(['rokwang', 'jangsaeng']);

/** 기둥 순서 (이웃 지지를 찾는다) */
const POSITION_ORDER: readonly PillarPosition[] = ['year', 'month', 'day', 'hour'];

/** 기본 프로파일의 특수 구조 조건 (T4.4) */
export const DEFAULT_SPECIAL_SETTINGS: SpecialStructureSettings = {
  boundRoots: false,
  falseFollow: true,
  followChild: 'ratio',
  followStrong: 'month',
  hwagi: 'season',
  jeonwang: 'no-wealth',
  jeonwangYongsin: 'output',
  heldYongsin: 'tentative',
};

/** 판정 함수가 함께 보는 값 */
interface SpecialContext {
  readonly pillars: FourPillars;
  readonly strength: StrengthAnalysis;
  readonly scores: Readonly<Record<TenGodGroup, number>>;
  /** 연·월·시 천간 (일간 제외) */
  readonly revealedStems: readonly Stem[];
  readonly branches: readonly Branch[];
  readonly settings: SpecialStructureSettings;
}

/** 표의 돕는 힘 비율 문턱 안인가 */
function ratioFits(row: SpecialStructureRow, ratio: number): boolean {
  const aboveMin = row.minSupportRatio === undefined || ratio >= row.minSupportRatio;
  return aboveMin && (row.maxSupportRatio === undefined || ratio <= row.maxSupportRatio);
}

/** 가장 센 빼는 묶음과 빼는 힘 전체에서 그 몫 */
function dominantDrainOf(scores: Readonly<Record<TenGodGroup, number>>): {
  readonly group: DrainingGroup;
  readonly share: number;
} {
  const total = DRAINING_GROUPS.reduce((sum, group) => sum + scores[group], 0);
  const group = DRAINING_GROUPS.reduce((best, next) => (scores[next] > scores[best] ? next : best));
  return { group, share: total === 0 ? 0 : scores[group] / total };
}

/** 이웃 기둥의 지지 */
function neighborBranches(pillars: FourPillars, position: PillarPosition): Branch[] {
  const index = POSITION_ORDER.indexOf(position);
  return [index - 1, index + 1].flatMap((at) => {
    const neighbor = POSITION_ORDER[at];
    const ganji = neighbor === undefined ? null : pillars[neighbor];
    return ganji === null ? [] : [ganji.branch];
  });
}

/**
 * 뿌리 지지가 이웃 지지와 육합·반합(왕지 포함)으로 묶여 일간을 돕지 않는 오행이 되는가 (T4.4, 규칙표 5-①).
 * 예: 戊 일간의 辰이 子와 子辰 반합(水)이면 辰의 뿌리는 재성 쪽으로 묶인다.
 */
function rootBound(ctx: SpecialContext, contribution: StrengthContribution): boolean {
  const own = ctx.pillars[contribution.position]?.branch;
  if (contribution.part !== 'branch' || own === undefined) return false;
  const dayElement = stemAttributes(ctx.pillars.day.stem).element;
  return neighborBranches(ctx.pillars, contribution.position).some((other) =>
    branchRelationsOf(own, other).some((relation) => {
      const binds =
        relation.kind === 'six-combination' ||
        (relation.kind === 'half-combination' && relation.hasCardinal);
      return binds && !HELPING_GROUPS.has(tenGodGroupOfElement(dayElement, relation.element));
    }),
  );
}

/** 비겁·인성에 녹왕·장생 뿌리가 있는가 (boundRoots면 합에 묶인 뿌리는 뺀다) */
function hasHeavyRoot(ctx: SpecialContext): boolean {
  return ctx.strength.contributions.some(
    (contribution) =>
      HELPING_GROUPS.has(contribution.tenGodGroup) &&
      contribution.root !== null &&
      HEAVY_ROOTS.has(contribution.root) &&
      !(ctx.settings.boundRoots && rootBound(ctx, contribution)),
  );
}

/** 약한 쪽 종격 (종재·종살·종아·종세). 가종 행은 falseFollow일 때 진종 문턱 위에서만 본다 */
function followWeakOf(row: SpecialStructureRow, ctx: SpecialContext): SpecialStructureKind | null {
  const ratio = ctx.strength.supportRatio;
  if (row.falseFollow === true) {
    if (!ctx.settings.falseFollow || ratio <= (row.minSupportRatio ?? 0)) return null;
  }
  if (!ratioFits(row, ratio) || hasHeavyRoot(ctx)) return null;
  const { group, share } = dominantDrainOf(ctx.scores);
  return share >= (row.minDominantShare ?? 0) ? FOLLOW_KIND_OF[group] : 'jongse';
}

/** 종아의 문턱: ratio 돕는 몫, wealth 재성, ratio-month 돕는 몫과 월령 식상 (T8.3 RV-039) */
function followChildGate(row: SpecialStructureRow, ctx: SpecialContext): boolean {
  const { scores, strength } = ctx;
  if (ctx.settings.followChild === 'wealth') return scores.jaeseong > 0;
  const ratio = ratioFits(row, strength.supportRatio);
  if (ctx.settings.followChild === 'ratio') return ratio;
  return ratio && tenGodOf(ctx.pillars.day.stem, strength.monthStem).group === 'siksang';
}

/** 종아 (从儿): 식상이 빼는 힘을 거의 차지하고 관성·인성이 없다. 문턱은 settings.followChild */
function followChildOf(row: SpecialStructureRow, ctx: SpecialContext): SpecialStructureKind | null {
  const { scores } = ctx;
  const gate = followChildGate(row, ctx);
  if (!gate || scores.gwanseong > 0 || scores.inseong > 0) return null;
  const { group, share } = dominantDrainOf(scores);
  return group === 'siksang' && share >= (row.minDominantShare ?? 0) ? 'jonga' : null;
}

/** 강한 쪽 종격: 관성이 없어야 한다. 종강·종왕은 월지 본기(month) 또는 인성·비겁 세력(ratio)으로 가른다 */
function followStrongOf(
  row: SpecialStructureRow,
  ctx: SpecialContext,
): SpecialStructureKind | null {
  const { scores } = ctx;
  if (!ratioFits(row, ctx.strength.supportRatio) || scores.gwanseong > 0) return null;
  const { day, month } = ctx.pillars;
  const jonggang =
    ctx.settings.followStrong === 'ratio'
      ? scores.inseong > scores.bigeop
      : tenGodOf(day.stem, mainStemOf(month.branch)).group === 'inseong';
  return jonggang ? 'jonggang' : 'jongwang';
}

/** 그 오행을 극하는 오행 */
function controllerOf(element: FiveElement): FiveElement | undefined {
  return FIVE_ELEMENTS.find((candidate) => controlledElement(candidate) === element);
}

/** 천간(일간 제외)과 지지 본기 */
function presentStems(ctx: SpecialContext): Stem[] {
  return [...ctx.revealedStems, ...ctx.branches.map((branch) => mainStemOf(branch))];
}

/**
 * 일행득기 (전왕): 방·국(토는 사고)을 갖추고 극하는 오행이 섞이지 않는다.
 * no-wealth면 재성이 투출하고 식상이 없을 때도 아니다 (T7.4, RV-011: 식상이 있으면 재성과 다투지 않는다)
 */
function jeonwangOf(row: SpecialStructureRow, ctx: SpecialContext): SpecialStructureKind | null {
  const { element } = row;
  if (element === undefined || stemAttributes(ctx.pillars.day.stem).element !== element) {
    return null;
  }
  const monthBranch = ctx.pillars.month.branch;
  const formed =
    row.allBranches === undefined
      ? completeBranchGroupsIn(ctx.branches).some(
          (group) => group.element === element && group.branches.includes(monthBranch),
        )
      : row.allBranches.every((branch) => ctx.branches.includes(branch));
  const controller = controllerOf(element);
  const mixed = presentStems(ctx).some((stem) => stemAttributes(stem).element === controller);
  const wealth = controlledElement(element);
  const output = generatedElement(element);
  const wealthClash =
    ctx.settings.jeonwang === 'no-wealth' &&
    ctx.revealedStems.some((stem) => stemAttributes(stem).element === wealth) &&
    !presentStems(ctx).some((stem) => stemAttributes(stem).element === output);
  return formed && !mixed && !wealthClash ? `jeonwang.${element}` : null;
}

/**
 * 화기 strict 조건 (T4.4, 규칙표 5-⑤): 일간 무근, 爭合 없음(합신이 하나이고 일간과 같은 천간이 없음),
 * 화신을 극하는 오행이 천간·지지 본기에 없음.
 */
function hwagiStrictHolds(ctx: SpecialContext, partner: Stem, element: FiveElement): boolean {
  const rooted = ctx.strength.contributions.some((contribution) => contribution.root !== null);
  const partners = ctx.revealedStems.filter((stem) => stem === partner).length;
  const contested = partners !== 1 || ctx.revealedStems.includes(ctx.pillars.day.stem);
  const controller = controllerOf(element);
  const broken = presentStems(ctx).some((stem) => stemAttributes(stem).element === controller);
  return !rooted && !contested && !broken;
}

/** 화기: 일간이 월간·시간의 합신 하나와만 합하고, 화신이 득령(또는 표의 천간 투간)한다. 그 밖의 조건은 settings.hwagi */
function hwagiOf(row: SpecialStructureRow, ctx: SpecialContext): SpecialStructureKind | null {
  const { stems, element } = row;
  const day = ctx.pillars.day.stem;
  if (stems === undefined || element === undefined || !stems.includes(day)) return null;
  const partner = stems[0] === day ? stems[1] : stems[0];
  const neighbors = [ctx.pillars.month.stem, ctx.pillars.hour?.stem];
  if (neighbors.filter((stem) => stem === partner).length !== 1) return null;
  const seasonal = row.months?.includes(ctx.pillars.month.branch) ?? false;
  const revealed = row.revealedAny?.some((stem) => ctx.revealedStems.includes(stem)) ?? false;
  if (!seasonal && !revealed) return null;
  const holds =
    ctx.settings.hwagi === 'strict'
      ? hwagiStrictHolds(ctx, partner, element)
      : !(row.notStrong === true && ctx.strength.level === 'strong');
  return holds ? `hwagi.${element}` : null;
}

/** 규칙 종류에 맞는 판정 함수로 본다 */
function kindOf(row: SpecialStructureRow, ctx: SpecialContext): SpecialStructureKind | null {
  switch (row.rule) {
    case 'follow-weak':
      return followWeakOf(row, ctx);
    case 'follow-child':
      return followChildOf(row, ctx);
    case 'follow-strong':
      return followStrongOf(row, ctx);
    case 'jeonwang':
      return jeonwangOf(row, ctx);
    case 'hwagi':
      return hwagiOf(row, ctx);
  }
}

/**
 * 원국에서 특수 구조를 찾는다 (FR-STR-03). 맞은 규칙 행을 표 순서대로 모두 돌려준다.
 * 같은 이름이 두 규칙에서 나오면 이유가 다르므로 둘 다 남긴다. 조건 변형은 프로파일 settings.special (T4.4).
 */
export function specialStructuresOf(
  pillars: FourPillars,
  strength: StrengthAnalysis,
  settings: SpecialStructureSettings = DEFAULT_SPECIAL_SETTINGS,
): SpecialStructure[] {
  const ganjis = [pillars.year, pillars.month, pillars.day, pillars.hour].filter(
    (ganji) => ganji !== null,
  );
  const ctx: SpecialContext = {
    pillars,
    strength,
    scores: groupScoresOf(strength),
    revealedStems: [pillars.year, pillars.month, pillars.hour].flatMap((ganji) =>
      ganji === null ? [] : [ganji.stem],
    ),
    branches: ganjis.map((ganji) => ganji.branch),
    settings,
  };
  return getJudgmentRows('special-structures').flatMap((row) => {
    const kind = kindOf(row, ctx);
    return kind === null ? [] : [{ kind, rule: row }];
  });
}

/** 전왕(일행득기)인지 */
function isJeonwang(item: SpecialStructure): boolean {
  return item.kind.startsWith('jeonwang.');
}

/** 강한 쪽 종격(종강·종왕)인지 */
function isFollowStrong(item: SpecialStructure): boolean {
  return item.kind === 'jonggang' || item.kind === 'jongwang';
}

/** 억부 판단 옵션 (프로파일에서 온다. 빠지면 기본 프로파일) */
export interface EokbuJudgmentOptions {
  readonly roles?: YongsinRoleOptions;
  readonly rules?: EokbuRuleOptions;
  readonly special?: SpecialStructureSettings;
  /** 통근 조건에 쓰는 지장간 표 (빠지면 기본) */
  readonly hiddenStemsVariant?: HiddenStemsVariant;
}

/** 억부 규칙 행 대신 식상을 용신으로 낸 결과 (rule은 null): 전왕 순세 용신, 종강·종왕의 잠정 용신 */
function outputYongsinOf(strength: StrengthAnalysis, options: EokbuJudgmentOptions): EokbuYongsin {
  const roleOptions = options.roles ?? DEFAULT_YONGSIN_ROLE_OPTIONS;
  const groupScores = groupScoresOf(strength);
  const dayElement = stemAttributes(strength.dayMaster).element;
  const yongsin = elementOfGroup(dayElement, 'siksang');
  return {
    status: 'decided',
    rule: null,
    dominant: 'bigeop',
    roles: yongsinRolesOf(dayElement, yongsin, 'deficient', groupScores, roleOptions.variant),
    roleOptions,
    ruleOptions: options.rules ?? DEFAULT_EOKBU_RULE_OPTIONS,
    provisional: false,
    huisinShifted: false,
    groupScores,
  };
}

/**
 * 전왕 순세 용신 (T8.3 RV-037): 찾은 특수 구조가 모두 전왕이고 식상이 투출하거나 지지 본기에 있으면
 * 그 식상을 용신으로 낸다 (「形象」 独象喜行化地). 아니면 null (보류)
 */
function followedYongsinOf(
  strength: StrengthAnalysis,
  special: readonly SpecialStructure[],
  facts: EokbuChartFacts,
  options: EokbuJudgmentOptions,
): FollowedYongsin | null {
  const settings = options.special ?? DEFAULT_SPECIAL_SETTINGS;
  const jeonwangOnly = special.every(isJeonwang);
  if (settings.jeonwangYongsin !== 'output' || !jeonwangOnly || !facts.seen.has('siksang')) {
    return null;
  }
  return { ...outputYongsinOf(strength, options), special };
}

/**
 * 보류한 사주의 잠정 용신 (T9.1): 특수 구조가 아니라고 볼 때의 답이다.
 * 종강·종왕은 식상이 보이면 식상(「刚柔」 用食神顺其气势), 나머지는 억부 규칙 그대로.
 * 식상이 없는 전왕은 견줄 예제가 없어 내지 않는다
 */
function tentativeYongsinOf(
  strength: StrengthAnalysis,
  special: readonly SpecialStructure[],
  facts: EokbuChartFacts,
  options: EokbuJudgmentOptions,
): EokbuYongsin | null {
  const settings = options.special ?? DEFAULT_SPECIAL_SETTINGS;
  if (settings.heldYongsin !== 'tentative') return null;
  if (special.some(isFollowStrong) && facts.seen.has('siksang')) {
    return outputYongsinOf(strength, options);
  }
  if (special.some(isJeonwang)) return null;
  const ordinary = eokbuYongsin(strength, options.roles, options.rules, facts);
  return ordinary.status === 'decided' ? ordinary : null;
}

/**
 * 억부 용신을 내되, 특수 구조가 하나라도 있으면 용신 대신 판단 보류와 이유를 낸다 (FR-YS-05).
 * 전왕은 settings.special.jeonwangYongsin이 output이면 식상 순세 용신을 낸다 (T8.3).
 * 보류하더라도 settings.special.heldYongsin이 tentative면 잠정 용신을 함께 담는다 (T9.1).
 */
export function eokbuJudgment(
  pillars: FourPillars,
  strength: StrengthAnalysis,
  options: EokbuJudgmentOptions = {},
): EokbuJudgment {
  const special = specialStructuresOf(pillars, strength, options.special);
  const facts = eokbuChartFactsOf(pillars, options.hiddenStemsVariant);
  if (special.length === 0) return eokbuYongsin(strength, options.roles, options.rules, facts);
  const followed = followedYongsinOf(strength, special, facts, options);
  if (followed !== null) return followed;
  const tentative = tentativeYongsinOf(strength, special, facts, options);
  return { status: 'held', special, groupScores: groupScoresOf(strength), tentative };
}
