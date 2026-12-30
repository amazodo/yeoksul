/**
 * 쉬운 모드의 경계 근처 출생 안내 (FR-CAL-11, T18.9). 절입·시진·일진 같은 말과 한자 없이
 * 무엇이 달라지고 어떻게 정하면 되는지 말한다. 전문가 모드의 문장은 boundary-messages.ts
 */
import { jeolOnOrBefore, type BoundaryKind, type BoundaryNotice } from '@yeoksul/engine';
import { getTableRows, type JasiRule } from '@yeoksul/knowledge';

import { dependsOnPlace, type BoundaryContext, type BoundaryText } from './boundary-messages';
import { easyPillarListLabel } from './labels';
import { withSubject } from './particles';
import { formatDuration, localClockOf, spokenClock } from './time-format';

/** 안내의 제목 */
const EASY_TITLES: Readonly<Record<BoundaryKind, string>> = {
  'solar-term': '절기가 바뀌는 때',
  'hour-branch': '사주의 시가 바뀌는 때',
  jasi: '사주의 날이 바뀌는 때',
  'jasi-rule': '밤 11시가 넘어 태어남',
  'standard-time': '나라의 표준시가 바뀌던 때',
  'daylight-saving': '서머타임이 시작하거나 끝나던 때',
};

/** 밤 11시 넘어 태어난 사람의 날을 어느 쪽으로 봤는지 */
const JASI_DAYS: Readonly<Record<JasiRule, string>> = { jeongJasi: '다음 날', yaJasi: '그날' };

/** 시각을 조금 옮기면 달라지는 경계 */
const NEAR_KINDS: readonly BoundaryKind[] = ['solar-term', 'hour-branch', 'jasi'];

/** 절기의 한글 이름 */
function termName(notice: BoundaryNotice): string {
  const { id } = jeolOnOrBefore(notice.at).term;
  return getTableRows('solar-terms').find((row) => row.id === id)?.korean ?? '절기';
}

/** 시각을 알 때: 무엇이 언제 바뀌는지. 출생지를 넓게 골랐으면 그 때도 지역마다 달라 '쯤'으로 */
function changeWords(notice: BoundaryNotice, byPlace: boolean): string {
  const local = localClockOf(notice.at);
  const clock = `${spokenClock(local)}${byPlace ? '쯤' : ''}`;
  if (notice.kind === 'hour-branch') return `사주의 시는 ${clock}에 바뀌는데`;
  if (notice.kind === 'jasi') return `사주의 날은 ${clock}에 바뀌는데`;
  return `${withSubject(termName(notice))} ${String(local.month)}월 ${String(local.day)}일 ${clock}에 들어 달이 바뀌는데`;
}

/** 시각을 알 때: 경계와의 차이와 달라지는 글자 */
function nearBody(notice: BoundaryNotice, context: BoundaryContext): string {
  const byPlace = dependsOnPlace(notice, context);
  const side = notice.minutesFromBoundary < 0 ? '앞' : '뒤';
  const affects = withSubject(easyPillarListLabel(notice.affects));
  const why = byPlace ? '출생지를 넓게 골라서, 어느 시나 군인지에 따라' : '시각이 조금만 달라도';
  return `${changeWords(notice, byPlace)}, 그보다 ${formatDuration(notice.minutesFromBoundary)} ${side}에 태어났어요. ${why} ${affects} 바뀔 수 있어요.`;
}

/** 시각을 모를 때: 언제부터(언제까지) 태어났으면 달라지는지 */
function unknownBody(notice: BoundaryNotice): string {
  const clock = spokenClock(localClockOf(notice.at));
  const when = notice.minutesFromBoundary < 0 ? `${clock}이 지나` : `${clock}이 되기 전에`;
  return `${when} 태어났다면 ${withSubject(easyPillarListLabel(notice.affects))} 달라져요.`;
}

/** 안내 한 건의 문장 */
function bodyOf(notice: BoundaryNotice, context: BoundaryContext): string {
  const affects = withSubject(easyPillarListLabel(notice.affects));
  if (notice.kind === 'jasi-rule') {
    return `다음 날로 치는 사람도, 그날로 치는 사람도 있어서 ${affects} 달라져요. 여기서는 ${JASI_DAYS[context.jasiRule]}로 봤어요.`;
  }
  if (!NEAR_KINDS.includes(notice.kind)) {
    return `같은 시계 시각을 ${formatDuration(notice.minutesFromBoundary)} 다르게 볼 수 있어요. 그렇게 보면 ${affects} 달라져요.`;
  }
  return context.hourKnown ? nearBody(notice, context) : unknownBody(notice);
}

/** 제목을 정하는 종류. 절기 뒤에 날까지 바뀌는 때는 날이 바뀌는 때다 */
function titleKindOf({ kind, affects }: BoundaryNotice): BoundaryKind {
  return kind === 'solar-term' && affects.includes('day') ? 'jasi' : kind;
}

/** 쉬운 모드의 안내 한 건 */
export function easyBoundaryText(notice: BoundaryNotice, context: BoundaryContext): BoundaryText {
  return { title: EASY_TITLES[titleKindOf(notice)], body: bodyOf(notice, context) };
}

/** 어떻게 하면 되는지. 시각을 고쳐 볼 일이 아니면 null */
export function easyBoundaryAdvice(
  notices: readonly BoundaryNotice[],
  context: BoundaryContext,
): string | null {
  if (!context.hourKnown) return "태어난 시각을 알게 되면 위의 '입력 고치기'에서 넣어 주세요.";
  if (notices.some((notice) => dependsOnPlace(notice, context))) {
    return "아래 풀이는 고른 지역의 가운데에서 태어난 것으로 본 거예요. 태어난 시·군을 알면 '입력 고치기'에서 골라 주세요.";
  }
  if (!notices.some((notice) => NEAR_KINDS.includes(notice.kind))) return null;
  return "아래 풀이는 넣은 시각 그대로 본 거예요. 시각이 확실하지 않으면 '입력 고치기'에서 몇 분 앞이나 뒤로 바꿔 견줘 보세요.";
}
