/**
 * 조후 용신 (T3.5, FR-YS-02): 일간 × 월지로 『窮通寶鑑』 120칸 표(johu-yongsin)를 찾고,
 * 그 천간이 원국 어디에 있는지 붙인다. 중기 앞뒤로 나뉜 칸은 보름을 알면 그 보름의 값을 쓴다 (T3.8).
 */
import {
  DEFAULT_HIDDEN_STEMS_VARIANT,
  type Branch,
  type FiveElement,
  type HiddenStemsVariant,
  type JohuYongsinRow,
  type MonthHalf,
  type Stem,
  type TenGodGroup,
} from '@yeoksul/knowledge';
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';

import { stemAttributes } from '../ganji/attributes';
import { hiddenStemsOf } from '../ganji/hidden-stems';
import { tenGodGroupOfElement } from '../ganji/ten-gods';
import type { FourPillars } from '../types/pillars';

/** 원국에서의 자리: 일간 밖의 천간에 드러남(stem), 지장간에만 있음(hidden), 없음(absent) */
export type JohuPresence = 'stem' | 'hidden' | 'absent';

/** 조후 용신 천간 하나 */
export interface JohuStem {
  readonly stem: Stem;
  readonly element: FiveElement;
  /** 일간에서 본 십신 묶음 */
  readonly tenGodGroup: TenGodGroup;
  readonly presence: JohuPresence;
}

/** 조후 용신 결과: 표의 한 칸과 원국 대조 */
export interface JohuYongsin {
  readonly dayStem: Stem;
  readonly monthBranch: Branch;
  readonly primary: readonly JohuStem[];
  readonly auxiliary: readonly JohuStem[];
  /** 원문이 순위를 밝혔는지 (좋은 조합만 든 칸은 false) */
  readonly ranked: boolean;
  /** 보름별 값을 쓴 경우 그 보름. 나뉘지 않은 칸이거나 보름을 모르면 null */
  readonly half: MonthHalf | null;
  readonly row: JohuYongsinRow;
}

/** 일간·월지의 조후 용신 표 칸 */
export function johuRowOf(dayStem: Stem, monthBranch: Branch): JohuYongsinRow {
  const row = getJudgmentRows('johu-yongsin').find(
    (item) => item.dayStem === dayStem && item.monthBranch === monthBranch,
  );
  if (row === undefined) throw new Error(`조후 용신 표에 없는 칸입니다: ${dayStem} ${monthBranch}`);
  return row;
}

/** 원국에서 천간이 있는 자리 (일간 자신은 세지 않는다) */
export function johuPresenceOf(
  pillars: FourPillars,
  stem: Stem,
  variant: HiddenStemsVariant = DEFAULT_HIDDEN_STEMS_VARIANT,
): JohuPresence {
  const others = [pillars.year, pillars.month, pillars.hour];
  if (others.some((pillar) => pillar?.stem === stem)) return 'stem';
  const branches = [pillars.year, pillars.month, pillars.day, pillars.hour].flatMap((pillar) =>
    pillar === null ? [] : [pillar.branch],
  );
  const hidden = branches.some((branch) =>
    hiddenStemsOf(branch, variant).some((item) => item.stem === stem),
  );
  return hidden ? 'hidden' : 'absent';
}

/**
 * 사주의 조후 용신: 일간 × 월지 칸의 주·보조 천간과 원국에서의 자리.
 * monthHalf(그달 중기 앞/뒤)를 주면 보름으로 나뉜 칸은 그 보름의 값을 쓴다.
 */
export function johuYongsin(
  pillars: FourPillars,
  variant: HiddenStemsVariant = DEFAULT_HIDDEN_STEMS_VARIANT,
  monthHalf?: MonthHalf,
): JohuYongsin {
  const dayStem = pillars.day.stem;
  const dayElement = stemAttributes(dayStem).element;
  const row = johuRowOf(dayStem, pillars.month.branch);
  const toJohuStem = (stem: Stem): JohuStem => {
    const element = stemAttributes(stem).element;
    return {
      stem,
      element,
      tenGodGroup: tenGodGroupOfElement(dayElement, element),
      presence: johuPresenceOf(pillars, stem, variant),
    };
  };
  const halfRow = monthHalf === undefined ? undefined : row.halves?.[monthHalf];
  const chosen = halfRow ?? row;
  return {
    dayStem,
    monthBranch: pillars.month.branch,
    primary: chosen.primary.map(toJohuStem),
    auxiliary: chosen.auxiliary.map(toJohuStem),
    ranked: row.unranked !== true,
    half: halfRow === undefined ? null : (monthHalf ?? null),
    row,
  };
}
