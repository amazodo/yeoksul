/**
 * 원국의 신살 2군 (Q6, T2.3). 전문가 모드 '전체 신살'에서만 보이는 참고 정보다 (FR-CHART-08).
 * 기준은 1군과 같다: 지지 기준은 일지(기본)·연지(병기)이고 기준 기둥 자신은 뺀다,
 * 천간 기준은 일간·연간, 천덕·월덕은 월지, 음착양차·십악대패는 일주 자체.
 */
import { EXTENDED_SINSAL_IDS, type Branch } from '@yeoksul/knowledge';

import {
  cheondeokOf,
  geumyeoOf,
  gojinGwasukOf,
  gwimungwanOf,
  isEumchakYangcha,
  isSibakDaepae,
  munchangOf,
  TWELVE_SPIRIT_KINDS,
  twelveSpiritsOf,
  woldeokOf,
} from '../ganji/sinsal-extended';
import type { FourPillars } from '../types/pillars';
import type { ExtendedSinsalKind, SinsalFound } from './analyze';
import { found, positionsWithBranch, positionsWithStem, type KnownPillar } from './known-pillars';

type ExtendedFound = SinsalFound<ExtendedSinsalKind>[];

/** 일지·연지 기준 12신살 9종·고진·과숙·귀문관 (기준 기둥 자신은 빼고 다른 기둥에서 찾는다) */
function branchBased(known: readonly KnownPillar[], pillars: FourPillars): ExtendedFound {
  return (['day', 'year'] as const).flatMap((basis) => {
    const base = pillars[basis].branch;
    const spirits = twelveSpiritsOf(base);
    const { gojin, gwasuk } = gojinGwasukOf(base);
    const targets: (readonly [ExtendedSinsalKind, Branch])[] = [
      ...TWELVE_SPIRIT_KINDS.map((kind) => [kind, spirits[kind]] as const),
      ['gojin', gojin],
      ['gwasuk', gwasuk],
      ['gwimungwan', gwimungwanOf(base)],
    ];
    return targets.flatMap(([kind, branch]) =>
      found(kind, basis, positionsWithBranch(known, [branch], basis)),
    );
  });
}

/** 일간·연간 기준 문창귀인·금여록 (네 기둥의 지지에서 찾는다) */
function stemBased(known: readonly KnownPillar[], pillars: FourPillars): ExtendedFound {
  return (['day', 'year'] as const).flatMap((basis) => {
    const base = pillars[basis].stem;
    return [
      ...found('munchang-gwiin', basis, positionsWithBranch(known, [munchangOf(base)])),
      ...found('geumyeo', basis, positionsWithBranch(known, [geumyeoOf(base)])),
    ];
  });
}

/** 월지 기준 천덕·월덕 (네 기둥의 천간에서, 子卯午酉월 천덕은 지지에서 찾는다) */
function monthBased(known: readonly KnownPillar[], pillars: FourPillars): ExtendedFound {
  const month = pillars.month.branch;
  const cheondeok = cheondeokOf(month);
  const cheondeokPositions =
    cheondeok.slot === 'stem'
      ? positionsWithStem(known, cheondeok.stem)
      : positionsWithBranch(known, [cheondeok.branch], 'month');
  return [
    ...found('cheondeok-gwiin', 'month', cheondeokPositions, cheondeok.slot),
    ...found('woldeok-gwiin', 'month', positionsWithStem(known, woldeokOf(month)), 'stem'),
  ];
}

/** 일주 자체로 정해지는 음착양차·십악대패 */
function dayPillarBased(pillars: FourPillars): ExtendedFound {
  return [
    ...found('eumchak-yangcha', 'pillar', isEumchakYangcha(pillars.day) ? ['day'] : [], 'pillar'),
    ...found('sibak-daepae', 'pillar', isSibakDaepae(pillars.day) ? ['day'] : [], 'pillar'),
  ];
}

/** 원국의 신살 2군을 종류 순서(EXTENDED_SINSAL_IDS)대로 모은다. 같은 종류는 일 → 연 기준 순 */
export function extendedSinsalOf(
  known: readonly KnownPillar[],
  pillars: FourPillars,
): ExtendedFound {
  const all = [
    ...branchBased(known, pillars),
    ...stemBased(known, pillars),
    ...monthBased(known, pillars),
    ...dayPillarBased(pillars),
  ];
  const order = (item: SinsalFound<ExtendedSinsalKind>) => EXTENDED_SINSAL_IDS.indexOf(item.kind);
  return all.sort((a, b) => order(a) - order(b));
}
