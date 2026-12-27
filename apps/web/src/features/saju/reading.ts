import type {
  BranchPairRelation,
  BranchRelation,
  ChartAnalysis,
  PillarPosition,
  SinsalFound,
  SinsalSlot,
  StemPairRelation,
} from '@yeoksul/engine';
import {
  TEN_GODS,
  getTableRows,
  type FiveElement,
  type TenGod,
  type TwelveStage,
} from '@yeoksul/knowledge';

import { elementLabel } from './labels';

/** 기둥 이름 한 글자 (연간·월지 등을 만들 때) */
const POSITION_PREFIX: Readonly<Record<PillarPosition, string>> = {
  year: '연',
  month: '월',
  day: '일',
  hour: '시',
};

const TEN_GOD_ROWS = new Map(getTableRows('ten-gods').map((row) => [row.id, row]));
const STAGE_ROWS = new Map(getTableRows('twelve-stage-names').map((row) => [row.id, row]));

/** 십신 이름 (예: 편관) */
export function tenGodLabel(id: TenGod): string {
  return TEN_GOD_ROWS.get(id)?.korean ?? id;
}

/** 12운성 이름 (예: 장생) */
export function stageLabel(id: TwelveStage): string {
  return STAGE_ROWS.get(id)?.korean ?? id;
}

/** '연간'·'시지' */
export function slotLabel(position: PillarPosition, part: 'stem' | 'branch'): string {
  return `${POSITION_PREFIX[position]}${part === 'stem' ? '간' : '지'}`;
}

/** 풀이할 용어 하나: 용어집 ID와 원국에서 나온 자리 */
export interface TermUse {
  readonly glossaryId: string;
  /** 예: ['연간 庚', '월지 巳(정기 丙)'] */
  readonly where: readonly string[];
  /** 함께 알릴 짧은 표시 (예: 신살 2군의 '근거 한 곳') */
  readonly notice?: string;
}

/** 같은 용어의 자리를 모은다 (처음 나온 순서) */
export function groupUses(uses: readonly (readonly [string, string])[]): TermUse[] {
  const grouped = new Map<string, string[]>();
  for (const [glossaryId, where] of uses) {
    grouped.set(glossaryId, [...(grouped.get(glossaryId) ?? []), where]);
  }
  return [...grouped].map(([glossaryId, where]) => ({ glossaryId, where }));
}

/** 십신 자리: 일간을 뺀 천간과 지지(정기) */
function tenGodSlots(analysis: ChartAnalysis): (readonly [TenGod, string])[] {
  return analysis.pillars.flatMap((pillar) => {
    const { position, ganji } = pillar;
    const main = pillar.hiddenStems.find((hidden) => hidden.role === 'jeonggi');
    const branch = [
      pillar.branchTenGod,
      `${slotLabel(position, 'branch')} ${ganji.branch}(정기 ${main?.stem ?? ''})`,
    ] as const;
    return pillar.stemTenGod === null
      ? [branch]
      : [[pillar.stemTenGod, `${slotLabel(position, 'stem')} ${ganji.stem}`] as const, branch];
  });
}

/** 글자의 뜻: 일간과 원국에 있는 십신 (십신 순서) */
export function letterUses(analysis: ChartAnalysis): TermUse[] {
  const slots = tenGodSlots(analysis).sort(
    (a, b) => TEN_GODS.indexOf(a[0]) - TEN_GODS.indexOf(b[0]),
  );
  return [{ glossaryId: 'ilgan', where: [`일간 ${analysis.dayMaster}`] }, ...groupUses(slots)];
}

/** 12운성: 일간이 각 지지에서 맞는 단계 */
export function stageUses(analysis: ChartAnalysis): TermUse[] {
  return groupUses(
    analysis.pillars.map(
      (pillar) =>
        [
          `unseong-${pillar.twelveStage}`,
          `${slotLabel(pillar.position, 'branch')} ${pillar.ganji.branch}`,
        ] as const,
    ),
  );
}

/** 지지 관계 → 용어집 ID와 이름 (원진은 신살 영역에서 다룬다) */
export const BRANCH_RELATION_TERMS: Readonly<
  Record<BranchRelation['kind'], readonly [string, string]>
> = {
  'six-combination': ['yukhap', '육합'],
  'half-combination': ['banhap', '반합'],
  clash: ['chung', '충'],
  punishment: ['hyeong', '형'],
  destruction: ['pa', '파'],
  harm: ['hae', '해'],
  wonjin: ['wonjin', '원진'],
};

/** 관계 한 줄과 그 용어 */
export interface RelationLine {
  readonly glossaryId: string;
  readonly text: string;
}

/** 합화 오행 표기 '(화(火))' */
export function elementSuffix(element: FiveElement | undefined): string {
  return element === undefined ? '' : ` → ${elementLabel(element)}`;
}

/** 천간 관계 이름과 합화 오행 ('천간합 → 토(土)', 궁합의 두 일간도 같이 쓴다) */
export function stemRelationName(relation: StemPairRelation['relation']): string {
  return relation.kind === 'combination' ? `천간합${elementSuffix(relation.element)}` : '천간충';
}

/** 천간 합·충 줄 */
function stemLine(item: StemPairRelation): RelationLine {
  const [p1, p2] = item.positions;
  const [s1, s2] = item.stems;
  return {
    glossaryId: item.relation.kind === 'combination' ? 'cheongan-hap' : 'chung',
    text: `${slotLabel(p1, 'stem')} ${s1} · ${slotLabel(p2, 'stem')} ${s2}: ${stemRelationName(item.relation)}`,
  };
}

/** 지지 관계의 오행과 덧붙임 (반합에 왕지가 없으면 그 사실을 적는다) */
export function branchRelationDetail(relation: BranchPairRelation['relation']): string {
  if (relation.kind === 'six-combination') return elementSuffix(relation.element);
  if (relation.kind !== 'half-combination') return '';
  return `${elementSuffix(relation.element)}${relation.hasCardinal ? '' : ' (왕지 없음)'}`;
}

/** 지지 관계 이름과 덧붙임 ('육합 → 토(土)', 궁합의 두 일지도 같이 쓴다) */
export function branchRelationName(relation: BranchPairRelation['relation']): string {
  const [, name] = BRANCH_RELATION_TERMS[relation.kind];
  return `${name}${branchRelationDetail(relation)}`;
}

/** 지지 관계 줄 */
function branchLine(item: BranchPairRelation): RelationLine {
  const [p1, p2] = item.positions;
  const [b1, b2] = item.branches;
  const [glossaryId] = BRANCH_RELATION_TERMS[item.relation.kind];
  return {
    glossaryId,
    text: `${slotLabel(p1, 'branch')} ${b1} · ${slotLabel(p2, 'branch')} ${b2}: ${branchRelationName(item.relation)}`,
  };
}

/** 합·충·형·파·해와 삼합·방합 (FR-CHART-06) */
export function relationLines(analysis: ChartAnalysis): RelationLine[] {
  const groups = analysis.branchGroups.map((group) => {
    const isThree = group.kind === 'three-combination';
    const where = group.positions.map((position) => slotLabel(position, 'branch')).join('·');
    return {
      glossaryId: isThree ? 'samhap' : 'banghap',
      text: `${group.branches.join('')} (${where}): ${isThree ? '삼합' : '방합'}${elementSuffix(group.element)}`,
    };
  });
  return [
    ...analysis.stemRelations.map(stemLine),
    ...analysis.branchRelations.filter((item) => item.relation.kind !== 'wonjin').map(branchLine),
    ...groups,
  ];
}

/** 공망 문장 (FR-CHART-07): 기준마다 빠진 두 지지와 원국에서의 자리 */
export function gongmangLines(analysis: ChartAnalysis): string[] {
  return analysis.gongmang.map((item) => {
    const basis = item.basis === 'day' ? '일주' : '연주';
    const pair = item.branches.join('');
    if (item.positions.length === 0) return `${basis} 기준 공망 ${pair}: 원국에 없음`;
    const where = item.positions.map((position) => slotLabel(position, 'branch')).join('·');
    return `${basis} 기준 공망 ${pair}: ${where}에 있음`;
  });
}

/** 신살 기준 표기 */
const SINSAL_BASIS_LABELS: Readonly<Record<SinsalFound['basis'], string>> = {
  day: '일간·일지 기준',
  year: '연간·연지 기준',
  pillar: '기둥 자체',
  month: '월지 기준',
};

/** 신살이 붙은 자리의 끝 글자 (연간·연지·연주) */
const SINSAL_SLOT_SUFFIX: Readonly<Record<SinsalSlot, string>> = {
  stem: '간',
  branch: '지',
  pillar: '주',
};

/** 신살 2군 가운데 산출표 근거가 한 곳뿐인 종류 (T2.3) */
const SINGLE_SOURCE_SINSAL = new Set<string>(
  getTableRows('sinsal')
    .filter((row) => row.singleSource === true)
    .map((row) => row.id),
);

/** 근거 한 곳 표시 문구 */
export const SINGLE_SOURCE_NOTICE = '근거 한 곳';

/** 신살 자리 표기 '시지 (일간·일지 기준)' */
export function sinsalWhere(item: SinsalFound<string>): string {
  const part = SINSAL_SLOT_SUFFIX[item.slot];
  const where = item.positions.map((position) => `${POSITION_PREFIX[position]}${part}`).join('·');
  return `${where} (${SINSAL_BASIS_LABELS[item.basis]})`;
}

/** 관계 줄을 용어별로 묶는다 (예: 육합 — '연지 午 · 시지 未: 육합 → 화(火)') */
export function relationUses(analysis: ChartAnalysis): TermUse[] {
  return groupUses(relationLines(analysis).map((line) => [line.glossaryId, line.text] as const));
}

/** 신살을 종류별로 묶는다 (용어집 ID = 신살 종류) */
export function sinsalUses(analysis: ChartAnalysis): TermUse[] {
  return groupUses(analysis.sinsal.map((item) => [item.kind, sinsalWhere(item)] as const));
}

/** 신살 2군을 종류별로 묶고, 근거가 한 곳뿐인 종류에 표시를 붙인다 (T2.3) */
export function extendedSinsalUses(analysis: ChartAnalysis): TermUse[] {
  const uses = groupUses(
    analysis.extendedSinsal.map((item) => [item.kind, sinsalWhere(item)] as const),
  );
  return uses.map((use) =>
    SINGLE_SOURCE_SINSAL.has(use.glossaryId) ? { ...use, notice: SINGLE_SOURCE_NOTICE } : use,
  );
}
