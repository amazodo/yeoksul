/**
 * 한눈에 보기 (T18.5): 쉬운 모드의 맨 위에 두는 세 줄. 나는 어떤 사람인지, 지금은 어떤 때인지, 오늘은 어떻게 보낼지.
 * 아래 칸들과 같은 판단을 쓰고(강약, 대운의 앞뒤, 오늘의 일진) 여기서는 말만 짧게 고른다. AI에 보내지 않는다.
 */
import { daeunHalfAt, luckToneOfRole, seunOf, type UtcInstant } from '@yeoksul/engine';
import type { LuckNext, LuckTone, SelfPower } from '@yeoksul/knowledge';
import { getLuckRows } from '@yeoksul/knowledge/luck';
import { getTopicRows } from '@yeoksul/knowledge/topics';

import { stemKorean } from './labels';
import { daeunReadingOf, type LuckContext } from './luck-view';
import { luckTextsOf, type MomentReading } from './moment-luck';
import { localClockOf } from './time-format';
import type { LuckTimeline } from './use-luck-timeline';

/** 세 줄의 재료 (결과 화면이 가진 값) */
export interface GlanceSource {
  readonly luck: LuckContext;
  readonly timeline: Pick<LuckTimeline, 'now' | 'view' | 'currentYear'>;
  readonly moments: readonly MomentReading[];
}

/** 한 줄: 이름과 작은 안내, 한마디, 이어지는 문장, 자세한 풀이로 가는 링크 */
export interface GlanceRow {
  readonly id: 'self' | 'now' | 'today';
  readonly label: string;
  /** 어느 글자인지, 언제까지인지, 며칠인지. 없으면 빈 글 */
  readonly note: string;
  readonly headline: string;
  readonly text: string;
  readonly link: { readonly label: string; readonly anchor: string };
}

/** 표에서 맞는 행 하나 (표가 빠짐없는지는 지식 시험이 본다) */
function rowOf<T>(rows: readonly T[], matches: (row: T) => boolean): T {
  const row = rows.find(matches);
  if (row === undefined) throw new Error('한눈에 보기 표에 맞는 행이 없습니다');
  return row;
}

/** 내 힘: 한 기운이 크게 모였거나 용신을 하나로 정하기 어려우면 special */
function powerOf({ eokbu, facts }: LuckContext): SelfPower {
  const plain = eokbu.status === 'decided' && !('special' in eokbu);
  return plain ? facts['chart.dayMaster.strength'] : 'special';
}

/** 나는: 태어난 날의 글자를 빗댄 한마디와 내 힘 */
function selfRowOf(luck: LuckContext): GlanceRow {
  const { stem } = luck.pillars.day;
  const power = powerOf(luck);
  return {
    id: 'self',
    label: '나는',
    note: `태어난 날의 글자 ${stemKorean(stem)}(${stem})`,
    headline: rowOf(getTopicRows('topic-self-stems'), (row) => row.stem === stem).headline,
    text: rowOf(getTopicRows('topic-self-powers'), (row) => row.power === power).text,
    link: { label: '성격 보기', anchor: 'interpretation-personality' },
  };
}

/** 'N년 N월까지'. 이미 지난 때면 적지 않는다 */
function untilLabel(until: UtcInstant, now: UtcInstant): string {
  if (until.epochMilliseconds <= now.epochMilliseconds) return '';
  const { year, month } = localClockOf(until);
  return `${String(year)}년 ${String(month)}월까지`;
}

/** 지금 지나는 다섯 해의 느낌과 이어질 다섯 해. 첫 대운 앞이거나 역할을 정하지 못했으면 null */
function currentHalfOf({ luck, timeline: { now, view } }: GlanceSource) {
  if (!view?.current) return null;
  const { stemRole, branchRole } = daeunReadingOf(luck, view.current).interaction;
  if (stemRole === 'none' || branchRole === 'none') return null;
  const [front, back] = [luckToneOfRole(stemRole), luckToneOfRole(branchRole)];
  const { half, until } = daeunHalfAt(view.calculation.primary.start, view.current, now);
  const tones: { now: LuckTone; next: LuckNext } =
    half === 'front' ? { now: front, next: back } : { now: back, next: 'last' };
  return { tones, until };
}

/** 지금은 (10년 운): 앞쪽과 뒤쪽 가운데 지금 지나는 다섯 해 */
function decadeRowOf(source: GlanceSource): GlanceRow | null {
  const current = currentHalfOf(source);
  if (current === null) return null;
  const { tones, until } = current;
  const { headline, text } = rowOf(
    getLuckRows('luck-now'),
    (row) => row.now === tones.now && row.next === tones.next,
  );
  return {
    id: 'now',
    label: '지금은',
    note: untilLabel(until, source.timeline.now),
    headline,
    text,
    link: { label: '10년 운 보기', anchor: 'daeun-title' },
  };
}

/** 지금은 (한 해): 첫 대운이 들기 전의 아이와, 도움이 되는 기운을 하나로 정하기 어려운 사주는 한 해의 운으로 말한다 */
function yearRowOf({ luck, timeline }: GlanceSource): GlanceRow | null {
  const { now, currentYear } = timeline;
  if (currentYear === null) return null;
  const { headline, tip } = luckTextsOf(luck, seunOf(currentYear).ganji, 'year');
  return {
    id: 'now',
    label: '지금은',
    note: untilLabel(seunOf(currentYear + 1).start.instant, now),
    headline,
    text: tip,
    link: { label: '한 해의 운 보기', anchor: 'interpretation-year' },
  };
}

/** 오늘은: 오늘의 한마디와 해 볼 일 */
function todayRowOf(moments: readonly MomentReading[]): GlanceRow | null {
  const today = moments.find((item) => item.span === 'day');
  if (today === undefined) return null;
  return {
    id: 'today',
    label: '오늘은',
    note: today.period,
    headline: today.headline,
    text: today.tip,
    link: { label: '오늘의 운 보기', anchor: 'moment-day' },
  };
}

/** 세 줄. 대운을 구할 수 없는 입력이면 '지금은'이 빠진다 */
export function glanceRowsOf(source: GlanceSource): GlanceRow[] {
  const rows = [
    selfRowOf(source.luck),
    decadeRowOf(source) ?? yearRowOf(source),
    todayRowOf(source.moments),
  ];
  return rows.filter((row) => row !== null);
}
