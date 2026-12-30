/**
 * 기문둔갑의 때와 국 (T19.1, FR-QM-02): 날과 시에서 양둔·음둔과 국수를 정한다.
 * 절기는 그 순간에 실제로 든 절기, 원은 일진의 부두(甲·己로 시작하는 닷새의 첫날)로 정한다(拆補).
 */
import { type Branch, type QimenTermRow } from '@yeoksul/knowledge';
import { BRANCHES } from '@yeoksul/knowledge';

import { termOnOrBefore } from '../calendar';
import { epochDayOf } from '../calendar/gregorian';
import { ganjiAt, type Ganji } from '../ganji';
import { dayPillarOf, hourPillarOf } from '../pillars/four-pillars';
import type { CalendarDate, UtcInstant } from '../types';
import { itemAt, positiveModulo } from '../util/math';

const HOUR_MS = 3_600_000;
const HOURS_PER_DAY = 24;
const HOURS_PER_BRANCH = 2;
/** 한국 표준시 */
const KOREA_OFFSET_HOURS = 9;
/** 시의 가운데: 子시는 밤 12시 30분, 丑시는 새벽 2시 30분 */
const FIRST_MIDDLE_HOUR = 0.5;
/** 한 원은 닷새 */
const YUAN_DAYS = 5;

/** 다섯 날을 이끄는 첫날의 지지마다의 원 */
const YUANS = ['upper', 'middle', 'lower'] as const;
export type QimenYuan = (typeof YUANS)[number];

/** 판을 펴는 국 */
export interface QimenBureau {
  /** 양둔이면 참 */
  readonly forward: boolean;
  /** 1~9국 */
  readonly number: number;
}

/** 어느 날 어느 시의 국 */
export interface QimenHourBureau extends QimenBureau {
  readonly term: QimenTermRow;
  readonly yuan: QimenYuan;
  readonly day: Ganji;
  readonly hour: Ganji;
}

/** 일진이 드는 원: 子午卯酉는 상원, 寅申巳亥는 중원, 辰戌丑未는 하원 */
export function qimenYuanOf(day: Pick<Ganji, 'index'>): QimenYuan {
  const head = ganjiAt(day.index - positiveModulo(day.index, YUAN_DAYS));
  // 子·卯·午·酉는 0, 寅·巳·申·亥는 2, 丑·辰·未·戌은 1로 나뉜다
  const group = BRANCHES.indexOf(head.branch) % YUANS.length;
  return group === 0 ? 'upper' : group === 1 ? 'lower' : 'middle';
}

/** 날과 시의 가운데 순간. 子시는 그날이 시작되는 밤이다 */
export function qimenInstantOf(date: CalendarDate, branch: Branch): UtcInstant {
  const hours =
    epochDayOf(date) * HOURS_PER_DAY +
    BRANCHES.indexOf(branch) * HOURS_PER_BRANCH +
    FIRST_MIDDLE_HOUR -
    KOREA_OFFSET_HOURS;
  return { epochMilliseconds: hours * HOUR_MS };
}

/** 어느 날 어느 시의 국 */
export function qimenBureauOf(
  date: CalendarDate,
  branch: Branch,
  terms: readonly QimenTermRow[],
): QimenHourBureau {
  const { term } = termOnOrBefore(qimenInstantOf(date, branch));
  const row = itemAt(
    terms.filter(({ id }) => id === term.id),
    0,
  );
  const day = dayPillarOf(date);
  const yuan = qimenYuanOf(day);
  return {
    term: row,
    yuan,
    forward: row.forward,
    number: row[yuan],
    day,
    hour: hourPillarOf(day, branch),
  };
}
