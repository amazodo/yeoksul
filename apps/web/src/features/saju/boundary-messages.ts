import { jeolOnOrBefore, type BoundaryNotice } from '@yeoksul/engine';
import type { JasiRule } from '@yeoksul/knowledge';

import { isWideReach } from '@/features/birth-form/place-choices';

import { BOUNDARY_LABELS, JASI_RULE_LABELS, pillarListLabel, solarTermLabel } from './labels';
import { withSubject } from './particles';
import { formatClock, formatDuration, formatLocal, localClockOf } from './time-format';

/** 경계 안내 한 건의 제목과 문장 */
export interface BoundaryText {
  readonly title: string;
  readonly body: string;
}

/** 안내 문장을 만들 때 필요한 계산 조건 */
export interface BoundaryContext {
  readonly hourKnown: boolean;
  /** 시각을 대략(±10분)으로 넣었는지 (T2.5) */
  readonly timeApproximate: boolean;
  /** 출생지를 넓게 골라 사주 시계가 달라지는 폭 (분, T18.10) */
  readonly placeReachMinutes: number;
  readonly jasiRule: JasiRule;
}

/** 폭을 보여 줄 소수 자릿수 */
const REACH_DIGITS = 1;

/** 출생지를 넓게 골라 달라질 수 있는 경계인지. 절기가 드는 순간은 어디서나 같다 */
export function dependsOnPlace(
  { kind }: BoundaryNotice,
  { hourKnown, placeReachMinutes }: BoundaryContext,
): boolean {
  return hourKnown && isWideReach(placeReachMinutes) && (kind === 'hour-branch' || kind === 'jasi');
}

/** 시각을 알 때 경계 안내의 이유: 출생지가 넓거나 시각이 대략이면 그 사실, 아니면 자료 오차 */
function nearEventReason(notice: BoundaryNotice, context: BoundaryContext): string {
  const { timeApproximate, placeReachMinutes } = context;
  if (dependsOnPlace(notice, context)) {
    const place = `출생지를 넓게 골라(그 안에서 ±${placeReachMinutes.toFixed(REACH_DIGITS)}분)`;
    return timeApproximate ? `입력한 시각이 대략(±10분)이고 ${place}` : place;
  }
  if (timeApproximate) return '입력한 시각이 대략(±10분)이라';
  return notice.kind === 'solar-term'
    ? '절입 시각 자료의 오차 범위 안이라'
    : '출생지 좌표와 시각 기록의 오차 범위 안이라';
}

/** 시각을 알 때: 무엇의 경계인지 */
function eventName(notice: BoundaryNotice): string {
  if (notice.kind === 'solar-term')
    return `${solarTermLabel(jeolOnOrBefore(notice.at).term.id)} 절입`;
  if (notice.kind === 'hour-branch') return '시진이 바뀌는 시각';
  return '일진이 바뀌는 시각';
}

/** 시각을 알 때: 절입·시진·일진 경계와의 차이 */
function nearEventBody(notice: BoundaryNotice, context: BoundaryContext): string {
  const when = formatLocal(localClockOf(notice.at));
  const side = notice.minutesFromBoundary < 0 ? '앞' : '뒤';
  const reason = nearEventReason(notice, context);
  const affects = withSubject(pillarListLabel(notice.affects));
  return `${eventName(notice)}(시계로 ${when})보다 ${formatDuration(notice.minutesFromBoundary)} ${side}에 태어났습니다. ${reason} ${affects} 달라질 수 있습니다.`;
}

/** 표준시 변경·서머타임: 같은 시계 시각의 다른 해석 */
function interpretationBody(notice: BoundaryNotice): string {
  const period =
    notice.kind === 'standard-time'
      ? '표준시가 바뀌던 때'
      : '서머타임이 시작·끝나던 때(자료마다 날짜가 다른 때 포함)';
  const affects = withSubject(pillarListLabel(notice.affects));
  return `${period}라 같은 시계 시각을 ${formatDuration(notice.minutesFromBoundary)} 다르게 볼 수 있습니다. 그렇게 보면 ${affects} 달라집니다.`;
}

/** 시각을 모를 때: 정오 기준과 다른 구간의 시작·끝 */
function unknownTimeBody(notice: BoundaryNotice): string {
  const clock = formatClock(localClockOf(notice.at));
  const side = notice.minutesFromBoundary < 0 ? '이후' : '이전';
  const affects = withSubject(pillarListLabel(notice.affects));
  return `시계로 ${clock} ${side}에 태어났다면 ${affects} 달라집니다.`;
}

/** 자시 규칙: 23시대(사주 시계) 출생이면 규칙에 따라 일주가 다르다 */
function jasiRuleBody(notice: BoundaryNotice, context: BoundaryContext): string {
  const rule = JASI_RULE_LABELS[context.jasiRule];
  const when = context.hourKnown
    ? '사주 시계로 23시~0시(자시 전반)에 태어나'
    : `시계로 ${formatClock(localClockOf(notice.at))}부터 자정 사이에 태어났다면`;
  return `${when} 자시 규칙에 따라 일주가 달라집니다. 이 결과는 ${rule} 기준입니다.`;
}

/** 시각을 모를 때의 제목: 경계 종류보다 '언제 태어났는지'가 중요하다 */
const UNKNOWN_TIME_TITLE = '태어난 시각에 따라';

/** 경계 안내 문장 (FR-CAL-11). 화면 문구는 웹이 만들고 엔진은 값만 준다 */
export function boundaryText(notice: BoundaryNotice, context: BoundaryContext): BoundaryText {
  const title = BOUNDARY_LABELS[notice.kind];
  if (notice.kind === 'standard-time' || notice.kind === 'daylight-saving') {
    return { title, body: interpretationBody(notice) };
  }
  if (notice.kind === 'jasi-rule') return { title, body: jasiRuleBody(notice, context) };
  return context.hourKnown
    ? { title, body: nearEventBody(notice, context) }
    : { title: UNKNOWN_TIME_TITLE, body: unknownTimeBody(notice) };
}
