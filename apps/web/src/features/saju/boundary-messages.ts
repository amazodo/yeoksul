import { jeolOnOrBefore, type BoundaryNotice } from '@yeoksul/engine';
import type { JasiRule } from '@yeoksul/knowledge';

import { BOUNDARY_LABELS, JASI_RULE_LABELS, pillarListLabel, solarTermLabel } from './labels';
import { formatClock, formatDuration, formatLocal, localClockOf } from './time-format';

/** 경계 안내 한 건의 제목과 문장 */
export interface BoundaryText {
  readonly title: string;
  readonly body: string;
}

/** 안내 문장을 만들 때 필요한 계산 조건 */
export interface BoundaryContext {
  readonly hourKnown: boolean;
  readonly jasiRule: JasiRule;
}

const HANGUL_FIRST = 0xac00;
const HANGUL_LAST = 0xd7a3;
const JONGSEONG_COUNT = 28;

/** 받침이 있으면 true (한글이 아니면 false) */
function hasFinalConsonant(word: string): boolean {
  const code = word.charCodeAt(word.length - 1);
  if (code < HANGUL_FIRST || code > HANGUL_LAST) return false;
  return (code - HANGUL_FIRST) % JONGSEONG_COUNT !== 0;
}

/** 주격 조사를 붙인다 (예: 시주가, 절입이) */
export function withSubject(word: string): string {
  return `${word}${hasFinalConsonant(word) ? '이' : '가'}`;
}

/** 시각을 알 때: 무엇의 경계인지 */
function eventName(notice: BoundaryNotice): string {
  if (notice.kind === 'solar-term')
    return `${solarTermLabel(jeolOnOrBefore(notice.at).term.id)} 절입`;
  if (notice.kind === 'hour-branch') return '시진이 바뀌는 시각';
  return '일진이 바뀌는 시각';
}

/** 시각을 알 때: 절입·시진·일진 경계와의 차이 */
function nearEventBody(notice: BoundaryNotice): string {
  const when = formatLocal(localClockOf(notice.at));
  const side = notice.minutesFromBoundary < 0 ? '앞' : '뒤';
  const reason =
    notice.kind === 'solar-term'
      ? '절입 시각 자료의 오차 범위 안이라'
      : '출생지 좌표와 시각 기록의 오차 범위 안이라';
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
    ? { title, body: nearEventBody(notice) }
    : { title: UNKNOWN_TIME_TITLE, body: unknownTimeBody(notice) };
}
