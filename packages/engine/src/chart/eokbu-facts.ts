/**
 * 억부 규칙 행의 원국 조건 (T4.4, AI 자문 교차 검증 2026-12-25).
 * 투출·통근·본기 같은 글자 사실을 십신 묶음으로 모아, 규칙 행의 조건 필드(revealed·revealedTenGod·rooted·rootedFree·seen·unseen·monthStemNot)를 따진다.
 */
import {
  DEFAULT_HIDDEN_STEMS_VARIANT,
  FIVE_ELEMENTS,
  type Branch,
  type BorderOutputRule,
  type BorderRowStep,
  type EokbuYongsinRow,
  type HiddenStemsVariant,
  type Stem,
  type TenGod,
  type TenGodGroup,
} from '@yeoksul/knowledge';

import { stemAttributes } from '../ganji/attributes';
import { hiddenStemsOf, mainStemOf } from '../ganji/hidden-stems';
import { completeBranchGroupsIn, halfCombinationOf } from '../ganji/relations';
import { tenGodGroupOfElement, tenGodOf } from '../ganji/ten-gods';
import type { FourPillars } from '../types/pillars';
import { DEFAULT_STRENGTH_ROOTS, rootOf } from './strength';

/** 원국 글자를 일간에서 본 십신 묶음으로 모은 것 */
export interface EokbuChartFacts {
  /** 연·월·시간에 투출한 묶음 */
  readonly revealed: ReadonlySet<TenGodGroup>;
  /** 연·월·시간에 투출한 십신 (정관·편관을 나눌 때, T7.4) */
  readonly revealedTenGods: ReadonlySet<TenGod>;
  /** 네 지지(시각 모름이면 셋)의 지장간에 있는 묶음 */
  readonly rooted: ReadonlySet<TenGodGroup>;
  /** 녹왕·장생·여기·묘고 뿌리(강약 셈과 같은 뿌리)가 일간을 돕는 오행의 합에 묶이지 않은 지지에 있는 묶음 (T8.3) */
  readonly rootedFree: ReadonlySet<TenGodGroup>;
  /** 일간 밖 천간이나 지지 본기에 보이는 묶음 */
  readonly seen: ReadonlySet<TenGodGroup>;
  /** 월간의 묶음 */
  readonly monthStem: TenGodGroup;
}

/** 경계 단계마다 그 단계를 켜는 borderOutput 설정 */
const BORDER_STEP_RULES: Readonly<Record<BorderRowStep, readonly BorderOutputRule[]>> = {
  bigeop: ['bigeop', 'bigeop-wealth'],
  wealth: ['bigeop-wealth'],
};

/** 일간에서 본 천간들의 십신 묶음 */
function groupsOf(dayStem: Stem, stems: readonly Stem[]): Set<TenGodGroup> {
  return new Set(stems.map((stem) => tenGodOf(dayStem, stem).group));
}

/** 돕는 묶음 (비겁·인성) */
const HELPING: ReadonlySet<TenGodGroup> = new Set(['bigeop', 'inseong']);

/** 지지가 다른 지지와 일간을 돕는 오행으로 반합하거나, 그런 삼합·방합에 드는지 (「奋郁」 例1 子辰拱水) */
function boundToDaySide(branch: Branch, branches: readonly Branch[], dayStem: Stem): boolean {
  const dayElement = stemAttributes(dayStem).element;
  const helping = (element: Parameters<typeof tenGodGroupOfElement>[1]) =>
    HELPING.has(tenGodGroupOfElement(dayElement, element));
  const half = branches.some((other) => {
    const relation = halfCombinationOf(branch, other);
    return relation !== undefined && helping(relation.element);
  });
  const group = completeBranchGroupsIn(branches).some(
    (item) => item.branches.includes(branch) && helping(item.element),
  );
  return half || group;
}

/** 녹왕·장생·여기·묘고 뿌리가 일간 쪽 합에 묶이지 않은 지지에 있는 십신 묶음 (rootedFree) */
function rootedFreeOf(
  branches: readonly Branch[],
  dayStem: Stem,
  variant: HiddenStemsVariant,
): Set<TenGodGroup> {
  const dayElement = stemAttributes(dayStem).element;
  const table = { variant, roots: DEFAULT_STRENGTH_ROOTS };
  const free = branches.filter((branch) => !boundToDaySide(branch, branches, dayStem));
  return new Set(
    free.flatMap((branch) =>
      FIVE_ELEMENTS.filter((element) => rootOf(element, branch, table) !== null).map((element) =>
        tenGodGroupOfElement(dayElement, element),
      ),
    ),
  );
}

/** 원국에서 규칙 행 조건에 쓰는 사실을 모은다 */
export function eokbuChartFactsOf(
  pillars: FourPillars,
  variant: HiddenStemsVariant = DEFAULT_HIDDEN_STEMS_VARIANT,
): EokbuChartFacts {
  const dayStem = pillars.day.stem;
  const others = [pillars.year, pillars.month, pillars.hour].flatMap((ganji) =>
    ganji === null ? [] : [ganji.stem],
  );
  const branches = [pillars.year, pillars.month, pillars.day, pillars.hour].flatMap((ganji) =>
    ganji === null ? [] : [ganji.branch],
  );
  const hidden = branches.flatMap((branch) => hiddenStemsOf(branch, variant).map((h) => h.stem));
  return {
    revealed: groupsOf(dayStem, others),
    revealedTenGods: new Set(others.map((stem) => tenGodOf(dayStem, stem).id)),
    rooted: groupsOf(dayStem, hidden),
    rootedFree: rootedFreeOf(branches, dayStem, variant),
    seen: groupsOf(dayStem, [...others, ...branches.map((branch) => mainStemOf(branch))]),
    monthStem: tenGodOf(dayStem, pillars.month.stem).group,
  };
}

/** 묶음 조건 하나: 조건이 없으면 통과 */
function within(group: TenGodGroup | undefined, set: ReadonlySet<TenGodGroup>): boolean {
  return group === undefined || set.has(group);
}

/** 규칙 행의 원국 조건이 맞는지. 원국 사실이 없으면 원국 조건이 있는 행은 쓰지 않는다 */
export function factsHold(row: EokbuYongsinRow, facts: EokbuChartFacts | null): boolean {
  const needed =
    row.revealed ??
    row.revealedTenGod ??
    row.rooted ??
    row.rootedFree ??
    row.seen ??
    row.unseen ??
    row.monthStemNot;
  if (facts === null) return needed === undefined;
  return (
    within(row.revealed, facts.revealed) &&
    (row.revealedTenGod === undefined || facts.revealedTenGods.has(row.revealedTenGod)) &&
    within(row.rooted, facts.rooted) &&
    within(row.rootedFree, facts.rootedFree) &&
    within(row.seen, facts.seen) &&
    (row.unseen === undefined || !facts.seen.has(row.unseen)) &&
    (row.monthStemNot === undefined || facts.monthStem !== row.monthStemNot)
  );
}

/** 경계 단계 행을 쓸 수 있는지: 잠정 용신이고 borderOutput 설정이 그 단계를 켤 때만 */
export function borderStepHolds(
  row: EokbuYongsinRow,
  provisional: boolean,
  rule: BorderOutputRule,
): boolean {
  if (row.border === undefined) return true;
  return provisional && BORDER_STEP_RULES[row.border].includes(rule);
}
