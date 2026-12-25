/**
 * 원국 분석 (T1.15): 4주에서 십신·지장간·12운성·합충·공망·신살 1군·2군을 모은다 (FR-CHART-02~08).
 * 판단(강약·용신·해석)은 하지 않고, 지식 데이터 테이블로 정해지는 값만 돌려준다.
 * 시각을 모르면 시주는 빼고 세 기둥만 본다 (FR-CAL-12).
 */
import {
  DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
  DEFAULT_HIDDEN_STEMS_VARIANT,
  DEFAULT_TWELVE_STAGES_VARIANT,
  DEFAULT_YANGIN_VARIANT,
  DEFAULT_YONGSIN_ROLES_VARIANT,
  DEFAULT_EOKBU_YONGSIN_VARIANT,
  DEFAULT_GYEOKGUK_SELECTION_VARIANT,
  type Branch,
  type ExtendedSinsalId,
  type FiveElement,
  type HiddenStem,
  type ProfileTableVariants,
  type Stem,
  type TenGod,
  type TwelveStage,
} from '@yeoksul/knowledge';

import { gongmangOf } from '../ganji/gongmang';
import { hiddenStemsOf } from '../ganji/hidden-stems';
import {
  branchRelationsOf,
  completeBranchGroupsIn,
  stemRelationsOf,
  type BranchGroup,
  type BranchRelation,
  type StemRelation,
} from '../ganji/relations';
import type { Ganji } from '../ganji/sexagenary';
import {
  cheoneulGwiinOf,
  isBaekho,
  isGoegang,
  threeCombinationSinsalOf,
  wonjinOf,
  yanginOf,
} from '../ganji/sinsal';
import { tenGodOf } from '../ganji/ten-gods';
import { twelveStageOf } from '../ganji/twelve-stages';
import type { FourPillars, PillarPosition } from '../types/pillars';
import { extendedSinsalOf } from './extended-sinsal';
import { found, knownPillars, positionsWithBranch, type KnownPillar } from './known-pillars';

/** 신살 1군 8종 (Q6). 지식 데이터 용어 ID와 같다 */
export const SINSAL_KINDS = [
  'cheoneul-gwiin',
  'yeokma',
  'dohwa',
  'hwagae',
  'yangin',
  'goegang',
  'baekho',
  'wonjin',
] as const;
export type SinsalKind = (typeof SINSAL_KINDS)[number];

/** 신살 2군 18종 (Q6, T2.3). 지식 데이터 용어 ID와 같다 */
export type ExtendedSinsalKind = ExtendedSinsalId;

/**
 * 신살·공망의 기준: day 일간·일지(기본) / year 연간·연지(병기, 학파 프로파일 showAlternateBasis) /
 * pillar 기둥 자체(괴강·음착양차·십악대패는 일주, 백호는 네 기둥 각각) / month 월지(천덕·월덕, T2.3)
 */
export type AnalysisBasis = 'day' | 'year' | 'pillar' | 'month';

/** 신살이 붙은 자리: 천간 / 지지 / 기둥 전체 */
export type SinsalSlot = 'stem' | 'branch' | 'pillar';

/** 지장간 하나와 그 십신 */
export interface HiddenStemAnalysis extends HiddenStem {
  readonly tenGod: TenGod;
}

/** 기둥 하나의 분석 */
export interface PillarAnalysis {
  readonly position: PillarPosition;
  readonly ganji: Ganji;
  /** 천간의 십신. 일간 자신은 null */
  readonly stemTenGod: TenGod | null;
  /** 지지의 십신: 정기(본기) 천간 기준 (CM-D07) */
  readonly branchTenGod: TenGod;
  /** 지장간 (여기·중기·정기 순)과 각 십신 */
  readonly hiddenStems: readonly HiddenStemAnalysis[];
  /** 일간이 이 지지에서 맞는 12운성 */
  readonly twelveStage: TwelveStage;
}

/** 두 기둥의 천간 관계 */
export interface StemPairRelation {
  readonly positions: readonly [PillarPosition, PillarPosition];
  readonly stems: readonly [Stem, Stem];
  readonly relation: StemRelation;
}

/** 두 기둥의 지지 관계 */
export interface BranchPairRelation {
  readonly positions: readonly [PillarPosition, PillarPosition];
  readonly branches: readonly [Branch, Branch];
  readonly relation: BranchRelation;
}

/** 원국 안에 세 글자가 갖춰진 삼합·방합 */
export interface BranchGroupFound extends BranchGroup {
  readonly positions: readonly PillarPosition[];
}

/** 공망: 기준 기둥의 순(旬)에서 빠진 두 지지와, 원국에서 그 지지가 있는 기둥 */
export interface GongmangFound {
  readonly basis: 'day' | 'year';
  readonly branches: readonly [Branch, Branch];
  readonly positions: readonly PillarPosition[];
}

/** 원국에 있는 신살 하나 (K: 1군 SinsalKind 또는 2군 ExtendedSinsalKind) */
export interface SinsalFound<K extends string = SinsalKind> {
  readonly kind: K;
  readonly basis: AnalysisBasis;
  /** positions가 가리키는 자리 (천간·지지·기둥 전체) */
  readonly slot: SinsalSlot;
  /** 신살이 붙은 기둥 */
  readonly positions: readonly PillarPosition[];
}

/** 원국 분석 결과 */
export interface ChartAnalysis {
  readonly dayMaster: Stem;
  /** 아는 기둥만 연·월·일·시 순서 */
  readonly pillars: readonly PillarAnalysis[];
  readonly stemRelations: readonly StemPairRelation[];
  readonly branchRelations: readonly BranchPairRelation[];
  readonly branchGroups: readonly BranchGroupFound[];
  readonly gongmang: readonly GongmangFound[];
  /** 신살 1군 (기본 표시) */
  readonly sinsal: readonly SinsalFound[];
  /** 신살 2군 (전문가 모드 '전체 신살', T2.3). 종류 순서(EXTENDED_SINSAL_IDS)대로 */
  readonly extendedSinsal: readonly SinsalFound<ExtendedSinsalKind>[];
}

/** 기본 프로파일의 표 변형 (analyzeChart의 기본값, 기본 프로파일 tableVariants와 같다) */
export const DEFAULT_TABLE_VARIANTS: ProfileTableVariants = {
  'hidden-stems': DEFAULT_HIDDEN_STEMS_VARIANT,
  'twelve-stages': DEFAULT_TWELVE_STAGES_VARIANT,
  'branch-destructions': DEFAULT_BRANCH_DESTRUCTIONS_VARIANT,
  'sinsal-yangin': DEFAULT_YANGIN_VARIANT,
  'yongsin-roles': DEFAULT_YONGSIN_ROLES_VARIANT,
  'eokbu-yongsin': DEFAULT_EOKBU_YONGSIN_VARIANT,
  'gyeokguk-selection': DEFAULT_GYEOKGUK_SELECTION_VARIANT,
};

/** 기둥 하나: 십신·지장간·12운성 (지장간·12운성 표는 프로파일의 변형) */
function analyzePillar(
  dayMaster: Stem,
  [position, ganji]: KnownPillar,
  variants: ProfileTableVariants,
): PillarAnalysis {
  const hiddenStems = hiddenStemsOf(ganji.branch, variants['hidden-stems']).map((hidden) => ({
    ...hidden,
    tenGod: tenGodOf(dayMaster, hidden.stem).id,
  }));
  const main = hiddenStems.find((hidden) => hidden.role === 'jeonggi');
  if (main === undefined) throw new Error(`정기가 없는 지지입니다: ${ganji.branch}`);
  return {
    position,
    ganji,
    stemTenGod: position === 'day' ? null : tenGodOf(dayMaster, ganji.stem).id,
    branchTenGod: main.tenGod,
    hiddenStems,
    twelveStage: twelveStageOf(dayMaster, ganji.branch, variants['twelve-stages']).id,
  };
}

/** 기둥 두 개씩 모든 쌍 (앞 기둥이 먼저) */
function pairsOf(known: readonly KnownPillar[]): (readonly [KnownPillar, KnownPillar])[] {
  return known.flatMap((first, index) =>
    known.slice(index + 1).map((second) => [first, second] as const),
  );
}

/** 천간 합·충 */
function stemRelations(known: readonly KnownPillar[]): StemPairRelation[] {
  return pairsOf(known).flatMap(([[p1, g1], [p2, g2]]) =>
    stemRelationsOf(g1.stem, g2.stem).map((relation) => ({
      positions: [p1, p2] as const,
      stems: [g1.stem, g2.stem] as const,
      relation,
    })),
  );
}

/** 원국에 세 글자가 다 있는 삼합의 오행들 (그 국의 반합은 삼합으로만 본다) */
function completeThreeCombinationElements(known: readonly KnownPillar[]): Set<FiveElement> {
  return new Set(
    completeBranchGroupsIn(known.map(([, ganji]) => ganji.branch))
      .filter((group) => group.kind === 'three-combination')
      .map((group) => group.element),
  );
}

/**
 * 지지 육합·반합·충·형·파·해·원진 (같은 지지끼리는 자형). 파는 프로파일의 변형.
 * 삼합 세 글자가 다 있으면 그 국의 반합은 빼고 삼합(branchGroups)으로만 본다 (T2.2)
 */
function branchRelations(
  known: readonly KnownPillar[],
  variants: ProfileTableVariants,
): BranchPairRelation[] {
  const complete = completeThreeCombinationElements(known);
  const isAbsorbed = (relation: BranchRelation): boolean =>
    relation.kind === 'half-combination' && complete.has(relation.element);
  return pairsOf(known).flatMap(([[p1, g1], [p2, g2]]) =>
    branchRelationsOf(g1.branch, g2.branch, variants['branch-destructions'])
      .filter((relation) => !isAbsorbed(relation))
      .map((relation) => ({
        positions: [p1, p2] as const,
        branches: [g1.branch, g2.branch] as const,
        relation,
      })),
  );
}

/** 삼합·방합: 세 글자가 원국에 모두 있을 때 */
function branchGroups(known: readonly KnownPillar[]): BranchGroupFound[] {
  return completeBranchGroupsIn(known.map(([, ganji]) => ganji.branch)).map((group) => ({
    ...group,
    positions: known
      .filter(([, ganji]) => group.branches.includes(ganji.branch))
      .map(([position]) => position),
  }));
}

/** 공망: 일주 기준(기본)과 연주 기준(병기) (SJ-P39, 기본 프로파일) */
function gongmangFound(known: readonly KnownPillar[], pillars: FourPillars): GongmangFound[] {
  return (['day', 'year'] as const).map((basis) => {
    const branches = gongmangOf(pillars[basis]);
    return { basis, branches, positions: positionsWithBranch(known, branches, basis) };
  });
}

/** 일간·연간 기준 천을귀인, 일간 기준 양인 (양인 표는 프로파일의 변형) */
function stemBasedSinsal(
  known: readonly KnownPillar[],
  pillars: FourPillars,
  variants: ProfileTableVariants,
): SinsalFound[] {
  const yangin = yanginOf(pillars.day.stem, variants['sinsal-yangin']);
  return [
    ...found(
      'cheoneul-gwiin',
      'day',
      positionsWithBranch(known, cheoneulGwiinOf(pillars.day.stem)),
    ),
    ...found(
      'cheoneul-gwiin',
      'year',
      positionsWithBranch(known, cheoneulGwiinOf(pillars.year.stem)),
    ),
    ...found('yangin', 'day', yangin === undefined ? [] : positionsWithBranch(known, [yangin])),
  ];
}

/** 일지·연지 기준 역마·도화·화개·원진 (기준 기둥 자신은 빼고 다른 기둥에서 찾는다) */
function branchBasedSinsal(known: readonly KnownPillar[], pillars: FourPillars): SinsalFound[] {
  return (['day', 'year'] as const).flatMap((basis) => {
    const base = pillars[basis].branch;
    const { yeokma, dohwa, hwagae } = threeCombinationSinsalOf(base);
    return [
      ...found('yeokma', basis, positionsWithBranch(known, [yeokma], basis)),
      ...found('dohwa', basis, positionsWithBranch(known, [dohwa], basis)),
      ...found('hwagae', basis, positionsWithBranch(known, [hwagae], basis)),
      ...found('wonjin', basis, positionsWithBranch(known, [wonjinOf(base)], basis)),
    ];
  });
}

/** 기둥 자체로 정해지는 괴강(일주)·백호(각 기둥) */
function pillarSinsal(known: readonly KnownPillar[], pillars: FourPillars): SinsalFound[] {
  return [
    ...found('goegang', 'pillar', isGoegang(pillars.day) ? ['day'] : [], 'pillar'),
    ...found(
      'baekho',
      'pillar',
      known.filter(([, ganji]) => isBaekho(ganji)).map(([position]) => position),
      'pillar',
    ),
  ];
}

/**
 * 원국을 분석한다 (FR-CHART-02~08). 신살은 핵심 해석과 분리된 참고 정보다 (FR-CHART-08).
 * 표 변형(지장간·12운성·파·양인)은 학파 프로파일의 tableVariants를 넘긴다 (T2.6, 기본은 기본 프로파일).
 */
export function analyzeChart(
  pillars: FourPillars,
  variants: ProfileTableVariants = DEFAULT_TABLE_VARIANTS,
): ChartAnalysis {
  const known = knownPillars(pillars);
  const dayMaster = pillars.day.stem;
  return {
    dayMaster,
    pillars: known.map((pillar) => analyzePillar(dayMaster, pillar, variants)),
    stemRelations: stemRelations(known),
    branchRelations: branchRelations(known, variants),
    branchGroups: branchGroups(known),
    gongmang: gongmangFound(known, pillars),
    sinsal: [
      ...stemBasedSinsal(known, pillars, variants),
      ...branchBasedSinsal(known, pillars),
      ...pillarSinsal(known, pillars),
    ],
    extendedSinsal: extendedSinsalOf(known, pillars),
  };
}
