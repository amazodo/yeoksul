/**
 * 원국 분석 (T1.15): 4주에서 십신·지장간·12운성·합충·공망·신살 1군을 모은다 (FR-CHART-02~08).
 * 판단(강약·용신·해석)은 하지 않고, 지식 데이터 테이블로 정해지는 값만 돌려준다.
 * 시각을 모르면 시주는 빼고 세 기둥만 본다 (FR-CAL-12).
 */
import type { Branch, HiddenStem, Stem, TenGod, TwelveStage } from '@yeoksul/knowledge';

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
import { PILLAR_POSITIONS, type FourPillars, type PillarPosition } from '../types/pillars';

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

/**
 * 신살·공망의 기준: day 일간·일지(기본) / year 연간·연지(병기, 학파 프로파일 showAlternateBasis) /
 * pillar 기둥 자체(괴강은 일주, 백호는 네 기둥 각각)
 */
export type AnalysisBasis = 'day' | 'year' | 'pillar';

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

/** 원국에 있는 신살 하나 */
export interface SinsalFound {
  readonly kind: SinsalKind;
  readonly basis: AnalysisBasis;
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
  readonly sinsal: readonly SinsalFound[];
}

/** 아는 기둥 [위치, 간지] (연·월·일·시 순) */
type KnownPillar = readonly [PillarPosition, Ganji];

/** 시각을 모르면 시주를 뺀 기둥 목록 */
function knownPillars(pillars: FourPillars): KnownPillar[] {
  return PILLAR_POSITIONS.flatMap((position) => {
    const ganji = pillars[position];
    return ganji === null ? [] : [[position, ganji] as const];
  });
}

/** 기둥 하나: 십신·지장간·12운성 */
function analyzePillar(dayMaster: Stem, [position, ganji]: KnownPillar): PillarAnalysis {
  const hiddenStems = hiddenStemsOf(ganji.branch).map((hidden) => ({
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
    twelveStage: twelveStageOf(dayMaster, ganji.branch).id,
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

/** 지지 육합·충·형·파·해·원진 (같은 지지끼리는 자형) */
function branchRelations(known: readonly KnownPillar[]): BranchPairRelation[] {
  return pairsOf(known).flatMap(([[p1, g1], [p2, g2]]) =>
    branchRelationsOf(g1.branch, g2.branch).map((relation) => ({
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

/** 기준 기둥 말고, 지지가 목록에 든 기둥 */
function positionsWithBranch(
  known: readonly KnownPillar[],
  branches: readonly Branch[],
  except?: PillarPosition,
): PillarPosition[] {
  return known
    .filter(([position, ganji]) => position !== except && branches.includes(ganji.branch))
    .map(([position]) => position);
}

/** 공망: 일주 기준(기본)과 연주 기준(병기) (SJ-P39, 기본 프로파일) */
function gongmangFound(known: readonly KnownPillar[], pillars: FourPillars): GongmangFound[] {
  return (['day', 'year'] as const).map((basis) => {
    const branches = gongmangOf(pillars[basis]);
    return { basis, branches, positions: positionsWithBranch(known, branches, basis) };
  });
}

/** 결과에 넣을 신살 (붙은 기둥이 있을 때만) */
function found(kind: SinsalKind, basis: AnalysisBasis, positions: PillarPosition[]): SinsalFound[] {
  return positions.length === 0 ? [] : [{ kind, basis, positions }];
}

/** 일간·연간 기준 천을귀인, 일간 기준 양인 */
function stemBasedSinsal(known: readonly KnownPillar[], pillars: FourPillars): SinsalFound[] {
  const yangin = yanginOf(pillars.day.stem);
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
    ...found('goegang', 'pillar', isGoegang(pillars.day) ? ['day'] : []),
    ...found(
      'baekho',
      'pillar',
      known.filter(([, ganji]) => isBaekho(ganji)).map(([position]) => position),
    ),
  ];
}

/** 원국을 분석한다 (FR-CHART-02~08). 신살은 핵심 해석과 분리된 참고 정보다 (FR-CHART-08) */
export function analyzeChart(pillars: FourPillars): ChartAnalysis {
  const known = knownPillars(pillars);
  const dayMaster = pillars.day.stem;
  return {
    dayMaster,
    pillars: known.map((pillar) => analyzePillar(dayMaster, pillar)),
    stemRelations: stemRelations(known),
    branchRelations: branchRelations(known),
    branchGroups: branchGroups(known),
    gongmang: gongmangFound(known, pillars),
    sinsal: [
      ...stemBasedSinsal(known, pillars),
      ...branchBasedSinsal(known, pillars),
      ...pillarSinsal(known, pillars),
    ],
  };
}
