/**
 * 운과 원국의 상호작용 (FR-LUCK-06, T4.7).
 * - 운 간지(대운·세운·월운)와 원국 기둥마다 천간 합·충, 지지 육합·반합·충·형·파·해·원진 (원국 관계 표 재사용)
 * - 운 지지가 원국 두 지지와 새로 이루는 삼합·방합
 * - 운 천간·지지 오행이 원국 억부에서 맡는 역할 (T4.3 역할 정의)
 * - 세운과 대운 사이의 합·충 (『滴天髓』 「歲運論」 運沖歲·和好)
 * - 올해 운 사실 (T5.5): 운 글자의 십신 묶음, 원국 오행 분포에서의 자리, 그해 교운
 * 길흉 문장은 규칙 카드(luck-interaction)가 맡는다. 엔진은 사실만 낸다.
 */
import {
  CROWDED_ELEMENT_COUNT,
  DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
  type Branch,
  type BranchDestructionsVariant,
  type FiveElement,
  type LuckRole,
  type RuleFacts,
  type Stem,
} from '@yeoksul/knowledge';

import { eokbuRoleOf } from '../chart/facts';
import type { EokbuJudgment } from '../chart/special-structures';
import { branchAttributes, stemAttributes } from '../ganji/attributes';
import {
  branchRelationsOf,
  completeBranchGroupsIn,
  stemRelationsOf,
  type BranchGroup,
  type BranchRelation,
  type StemRelation,
} from '../ganji/relations';
import type { Ganji } from '../ganji/sexagenary';
import { tenGodGroupOfElement } from '../ganji/ten-gods';
import type { FourPillars, PillarPosition } from '../types/pillars';

/** 운 천간과 원국 기둥 천간의 관계 */
export interface LuckStemRelation {
  readonly position: PillarPosition;
  readonly stem: Stem;
  readonly relation: StemRelation;
}

/** 운 지지와 원국 기둥 지지의 관계 */
export interface LuckBranchRelation {
  readonly position: PillarPosition;
  readonly branch: Branch;
  readonly relation: BranchRelation;
}

/** 운 지지가 원국 지지와 새로 이룬 삼합·방합 (positions는 함께한 원국 기둥) */
export interface LuckGroupFound extends BranchGroup {
  readonly positions: readonly PillarPosition[];
}

/** 운 하나와 원국의 상호작용 */
export interface LuckInteraction {
  readonly luck: Ganji;
  readonly stemRelations: readonly LuckStemRelation[];
  readonly branchRelations: readonly LuckBranchRelation[];
  readonly groups: readonly LuckGroupFound[];
  /** 운 천간 오행의 억부 역할 (억부 보류면 none) */
  readonly stemRole: LuckRole;
  /** 운 지지 오행의 억부 역할 */
  readonly branchRole: LuckRole;
}

/** 세운과 대운 사이의 관계 */
export interface LuckPairRelation {
  readonly stemRelations: readonly StemRelation[];
  readonly branchRelations: readonly BranchRelation[];
}

const POSITIONS: readonly PillarPosition[] = ['year', 'month', 'day', 'hour'];

/** 아는 기둥만 자리와 함께 */
function knownPillarsOf(pillars: FourPillars): [PillarPosition, Ganji][] {
  return POSITIONS.flatMap((position) => {
    const ganji = pillars[position];
    return ganji === null ? [] : [[position, ganji] as [PillarPosition, Ganji]];
  });
}

/** 오행이 억부에서 맡는 역할. 억부가 용신을 정하지 않았으면 none */
export function luckRoleOf(eokbu: EokbuJudgment, element: FiveElement): LuckRole {
  return eokbuRoleOf(eokbu, element);
}

/** 묶음이 같은지 (종류·오행) */
function sameGroup(a: BranchGroup, b: BranchGroup): boolean {
  return a.kind === b.kind && a.element === b.element;
}

/** 운 지지가 참여해야 갖춰지는 삼합·방합 */
function groupsWithLuck(
  known: readonly [PillarPosition, Ganji][],
  luckBranch: Branch,
): LuckGroupFound[] {
  const branches = known.map(([, ganji]) => ganji.branch);
  const before = completeBranchGroupsIn(branches);
  return completeBranchGroupsIn([...branches, luckBranch])
    .filter((group) => group.branches.includes(luckBranch))
    .filter((group) => !before.some((item) => sameGroup(item, group)))
    .map((group) => ({
      ...group,
      positions: known
        .filter(([, ganji]) => ganji.branch !== luckBranch && group.branches.includes(ganji.branch))
        .map(([position]) => position),
    }));
}

/** 운 지지와 기둥마다의 관계. 운이 든 삼합 오행의 반합은 삼합으로만 본다 */
function branchRelationsWithLuck(
  known: readonly [PillarPosition, Ganji][],
  luckBranch: Branch,
  variant: BranchDestructionsVariant,
): LuckBranchRelation[] {
  const branches = [...known.map(([, ganji]) => ganji.branch), luckBranch];
  const absorbed = new Set(
    completeBranchGroupsIn(branches)
      .filter((group) => group.kind === 'three-combination' && group.branches.includes(luckBranch))
      .map((group) => group.element),
  );
  return known.flatMap(([position, ganji]) =>
    branchRelationsOf(luckBranch, ganji.branch, variant)
      .filter(
        (relation) => !(relation.kind === 'half-combination' && absorbed.has(relation.element)),
      )
      .map((relation) => ({ position, branch: ganji.branch, relation })),
  );
}

/**
 * 운 간지 하나와 원국의 상호작용 (FR-LUCK-06).
 * 역할은 원국의 억부 판단(T4.3 역할 정의·프로파일)에서 운 오행을 찾는다. 지지 오행은 지지 자체의 오행이다.
 */
export function luckInteractionOf(
  pillars: FourPillars,
  luck: Ganji,
  eokbu: EokbuJudgment,
  destructionVariant: BranchDestructionsVariant = DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
): LuckInteraction {
  const known = knownPillarsOf(pillars);
  const stemRelations = known.flatMap(([position, ganji]) =>
    stemRelationsOf(luck.stem, ganji.stem).map((relation) => ({
      position,
      stem: ganji.stem,
      relation,
    })),
  );
  return {
    luck,
    stemRelations,
    branchRelations: branchRelationsWithLuck(known, luck.branch, destructionVariant),
    groups: groupsWithLuck(known, luck.branch),
    stemRole: luckRoleOf(eokbu, stemAttributes(luck.stem).element),
    branchRole: luckRoleOf(eokbu, branchAttributes(luck.branch).element),
  };
}

/** 세운과 대운 사이의 합·충·형·파·해 (「歲運論」 運沖歲) */
export function luckPairRelationOf(
  daeun: Ganji,
  seun: Ganji,
  destructionVariant: BranchDestructionsVariant = DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
): LuckPairRelation {
  return {
    stemRelations: stemRelationsOf(daeun.stem, seun.stem),
    branchRelations: branchRelationsOf(daeun.branch, seun.branch, destructionVariant),
  };
}

/** 세운을 올해 운으로 볼 때 넘기는 것 (T5.5) */
export interface YearLuck {
  /** 그해(입춘부터 다음 입춘 전까지) 안에 대운이 바뀌는지 (daeunHandoverIn) */
  readonly handover: boolean;
}

/** 필요한 기운(용신·희신)인지 */
function isNeeded(role: LuckRole): boolean {
  return role === 'yongsin' || role === 'huisin';
}

/**
 * 운 천간·지지 오행이 일간에게 무슨 십신 묶음이고, 원국 오행 분포에서 어떤 자리인지 (T5.5).
 * 비어 있던 오행이 들어올 때 그 오행이 필요한 기운인지도 본다 (T8.5, 「疾病」 缺者宜缺)
 */
function luckElementFacts(base: RuleFacts, interaction: LuckInteraction) {
  const { luck } = interaction;
  const dayElement = base['chart.dayMaster.element'];
  const stemElement = stemAttributes(luck.stem).element;
  const branchElement = branchAttributes(luck.branch).element;
  const [stemCount = 0, branchCount = 0] = [stemElement, branchElement].map(
    (element) => base[`chart.elements.${element}`],
  );
  const counts = [stemCount, branchCount];
  return {
    'luck.stem.tenGodGroup': tenGodGroupOfElement(dayElement, stemElement),
    'luck.branch.tenGodGroup': tenGodGroupOfElement(dayElement, branchElement),
    'luck.element.crowded': counts.some((count) => count >= CROWDED_ELEMENT_COUNT),
    'luck.element.fills': counts.some((count) => count === 0),
    'luck.element.fillsNeeded':
      (stemCount === 0 && isNeeded(interaction.stemRole)) ||
      (branchCount === 0 && isNeeded(interaction.branchRole)),
  } as const;
}

/** 지지 관계가 한 자리에서 이 종류인지 */
function branchAt(
  interaction: LuckInteraction,
  position: PillarPosition,
  kind: BranchRelation['kind'],
): boolean {
  return interaction.branchRelations.some(
    (item) => item.position === position && item.relation.kind === kind,
  );
}

/**
 * 원국 사실에 운 사실을 덮어 규칙 카드(luck-interaction, 올해 운)에 넘긴다.
 * 세운을 대운과 함께 볼 때만 versus(세운과 대운 관계)를, 세운을 올해 운으로 볼 때만 year를 넘긴다.
 */
export function luckFacts(
  base: RuleFacts,
  interaction: LuckInteraction,
  versus: LuckPairRelation | null = null,
  year: YearLuck | null = null,
): RuleFacts {
  const stemAt = (kind: StemRelation['kind']) =>
    interaction.stemRelations.some(
      (item) => item.position === 'day' && item.relation.kind === kind,
    );
  const versusHas = (stem: StemRelation['kind'], branch: BranchRelation['kind']) =>
    versus !== null &&
    (versus.stemRelations.some((item) => item.kind === stem) ||
      versus.branchRelations.some((item) => item.kind === branch));
  return {
    ...base,
    'luck.stem.role': interaction.stemRole,
    'luck.branch.role': interaction.branchRole,
    'luck.clash.day': branchAt(interaction, 'day', 'clash'),
    'luck.clash.month': branchAt(interaction, 'month', 'clash'),
    'luck.combination.dayMaster': stemAt('combination'),
    'luck.group': interaction.groups.length > 0,
    'luck.versus.clash': versusHas('clash', 'clash'),
    'luck.versus.combination': versusHas('combination', 'six-combination'),
    ...luckElementFacts(base, interaction),
    'luck.year': year !== null,
    'luck.handover': year?.handover ?? false,
  };
}
