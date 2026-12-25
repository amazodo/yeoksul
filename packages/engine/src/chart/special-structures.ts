/**
 * 특수 구조 (T3.7, FR-YS-05·FR-STR-03): 종격·일행득기(전왕)·화기처럼 일반 억부로 보기 어려운 구조를 찾는다.
 * v1은 찾아서 판단 보류와 이유만 내고, 특수격의 용신은 정하지 않는다. 조건과 문턱은 special-structures 표가 정한다.
 */
import {
  FIVE_ELEMENTS,
  type Branch,
  type FiveElement,
  type FollowGyeokguk,
  type SpecialStructureRow,
  type Stem,
  type TenGodGroup,
} from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';

import { controlledElement, stemAttributes } from '../ganji/attributes';
import { mainStemOf } from '../ganji/hidden-stems';
import { completeBranchGroupsIn } from '../ganji/relations';
import { tenGodOf } from '../ganji/ten-gods';
import type { FourPillars } from '../types/pillars';
import {
  DEFAULT_YONGSIN_ROLE_OPTIONS,
  eokbuYongsin,
  groupScoresOf,
  type EokbuYongsin,
  type YongsinRoleOptions,
} from './eokbu-yongsin';
import type { StrengthAnalysis } from './strength';

/** 특수 구조 이름: 종격, 또는 전왕·화기 + 오행 (T3.2 격국 어휘와 같다) */
export type SpecialStructureKind =
  FollowGyeokguk | `jeonwang.${FiveElement}` | `hwagi.${FiveElement}`;

/** 찾은 특수 구조 하나 */
export interface SpecialStructure {
  readonly kind: SpecialStructureKind;
  /** 맞은 규칙 행: 원문 구절(quote)·출처(sources)·보류 이유(description) */
  readonly rule: SpecialStructureRow;
}

/** 특수 구조라서 억부 용신을 내지 않은 결과 */
export interface HeldYongsin {
  readonly status: 'held';
  readonly special: readonly SpecialStructure[];
  readonly groupScores: Readonly<Record<TenGodGroup, number>>;
}

/** 억부 용신 또는 판단 보류 */
export type EokbuJudgment = EokbuYongsin | HeldYongsin;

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

interface SpecialContext {
  readonly pillars: FourPillars;
  readonly strength: StrengthAnalysis;
  readonly scores: Readonly<Record<TenGodGroup, number>>;
  /** 연·월·시 천간 (일간 제외) */
  readonly revealedStems: readonly Stem[];
  readonly branches: readonly Branch[];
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

/** 비겁·인성 기여 가운데 조건에 맞는 것이 있는가 */
function helpingContributionHas(
  strength: StrengthAnalysis,
  test: (contribution: StrengthAnalysis['contributions'][number]) => boolean,
): boolean {
  return strength.contributions.some(
    (contribution) => HELPING_GROUPS.has(contribution.tenGodGroup) && test(contribution),
  );
}

/** 약한 쪽 종격 (종재·종살·종아·종세) */
function followWeakOf(row: SpecialStructureRow, ctx: SpecialContext): SpecialStructureKind | null {
  if (!ratioFits(row, ctx.strength.supportRatio)) return null;
  const heavyRoot = helpingContributionHas(
    ctx.strength,
    (contribution) => contribution.root !== null && HEAVY_ROOTS.has(contribution.root),
  );
  if (heavyRoot) return null;
  const { group, share } = dominantDrainOf(ctx.scores);
  return share >= (row.minDominantShare ?? 0) ? FOLLOW_KIND_OF[group] : 'jongse';
}

/** 종아 (从儿): 식상이 빼는 힘을 거의 차지하고 관성·인성이 없다 */
function followChildOf(row: SpecialStructureRow, ctx: SpecialContext): SpecialStructureKind | null {
  const { scores } = ctx;
  if (!ratioFits(row, ctx.strength.supportRatio)) return null;
  if (scores.gwanseong > 0 || scores.inseong > 0) return null;
  const { group, share } = dominantDrainOf(scores);
  return group === 'siksang' && share >= (row.minDominantShare ?? 0) ? 'jonga' : null;
}

/** 강한 쪽 종격: 관성이 없어야 한다. 월지 본기가 인성이면 종강(印绶重重), 아니면 종왕 */
function followStrongOf(
  row: SpecialStructureRow,
  ctx: SpecialContext,
): SpecialStructureKind | null {
  const { scores } = ctx;
  if (!ratioFits(row, ctx.strength.supportRatio) || scores.gwanseong > 0) return null;
  const { day, month } = ctx.pillars;
  const inseongMonth = tenGodOf(day.stem, mainStemOf(month.branch)).group === 'inseong';
  return inseongMonth ? 'jonggang' : 'jongwang';
}

/** 그 오행을 극하는 오행 */
function controllerOf(element: FiveElement): FiveElement | undefined {
  return FIVE_ELEMENTS.find((candidate) => controlledElement(candidate) === element);
}

/** 일행득기 (전왕): 방·국(토는 사고)을 갖추고 극하는 오행이 섞이지 않는다 */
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
  const present = [...ctx.revealedStems, ...ctx.branches.map((branch) => mainStemOf(branch))];
  const controller = controllerOf(element);
  const mixed = present.some((stem) => stemAttributes(stem).element === controller);
  return formed && !mixed ? `jeonwang.${element}` : null;
}

/** 화기: 일간이 월간·시간의 합신 하나와만 합하고, 화신이 득령(또는 표의 천간 투간)하며, 신강하지 않다 */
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
  return row.notStrong === true && ctx.strength.level === 'strong' ? null : `hwagi.${element}`;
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
 * 같은 이름이 두 규칙에서 나오면 이유가 다르므로 둘 다 남긴다.
 */
export function specialStructuresOf(
  pillars: FourPillars,
  strength: StrengthAnalysis,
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
  };
  return getJudgmentRows('special-structures').flatMap((row) => {
    const kind = kindOf(row, ctx);
    return kind === null ? [] : [{ kind, rule: row }];
  });
}

/**
 * 억부 용신을 내되, 특수 구조가 하나라도 있으면 용신 대신 판단 보류와 이유를 낸다 (FR-YS-05).
 */
export function eokbuJudgment(
  pillars: FourPillars,
  strength: StrengthAnalysis,
  roleOptions: YongsinRoleOptions = DEFAULT_YONGSIN_ROLE_OPTIONS,
): EokbuJudgment {
  const special = specialStructuresOf(pillars, strength);
  if (special.length === 0) return eokbuYongsin(strength, roleOptions);
  return { status: 'held', special, groupScores: groupScoresOf(strength) };
}
