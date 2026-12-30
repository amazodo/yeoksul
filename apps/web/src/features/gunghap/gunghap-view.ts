/**
 * 궁합 화면의 재료 (T10.5): 두 계산 결과를 비교하고(엔진) 화면에 낼 이름과 문장을 만든다.
 * 점수·등급·개수를 내지 않는다 (FR-GH-06). 계산은 모두 브라우저에서 한다 (FR-GH-09).
 * 궁합 카드는 이 화면을 열 때만 받는다 (T10.3).
 */
import {
  ABUNDANT_ELEMENT_COUNT,
  comparableYongsinOf,
  compareGunghap,
  FILLING_ELEMENT_COUNT,
  gunghapLineKeyOf,
  PILLAR_POSITIONS,
  readGunghap,
  type CalculationResult,
  type EokbuJudgment,
  type GunghapComparison,
  type GunghapElements,
  type GunghapPerson,
  type GunghapPoint,
  type GunghapReading,
  type GunghapSide,
  type InterpretationMode,
  type PillarPosition,
} from '@yeoksul/engine';
import { getSchoolProfile, type FiveElement, type NeededElementGrade } from '@yeoksul/knowledge';
import { getGunghapRows, listGunghapCards } from '@yeoksul/knowledge/gunghap';

import { eokbuOf } from '@/features/saju/eokbu';
import { evidenceCardsOf, type EvidenceCard } from '@/features/saju/interpretation-view';
import {
  CHART_COLUMN_ORDER,
  easyPillarListLabel,
  elementLabel,
  pillarListLabel,
  plainElementName,
} from '@/features/saju/labels';
import { withSubject } from '@/features/saju/particles';
import { branchRelationName, stemRelationName } from '@/features/saju/reading';
import { webfontText } from '@/lib/hanja-forms';
import type { ViewMode } from '@/stores/view-mode-store';

const CARDS = listGunghapCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

/** 두 사람: 나와 상대 */
export type GunghapParty = 'mine' | 'partner';
export const GUNGHAP_PARTIES: readonly GunghapParty[] = ['mine', 'partner'];
/** 화면에 쓰는 이름 */
export const PARTY_NAMES: Readonly<Record<GunghapParty, string>> = { mine: '나', partner: '상대' };
/** 화면과 이미지 머리의 안내 (FR-GH-06) */
export const GUNGHAP_CAUTION =
  '궁합은 재미와 참고로 봐 주세요. 관계의 결정은 두 사람의 대화가 먼저예요.';
/** 문장 속 이름: '내 용신', '내가 채우는지', '내게 많은' */
const PARTY_WORDS: Readonly<Record<GunghapParty, { owner: string; subject: string; to: string }>> =
  {
    mine: { owner: '내', subject: '내가', to: '내게' },
    partner: { owner: '상대', subject: '상대가', to: '상대에게' },
  };
/** 맞은편 사람 */
const COUNTERPARTS: Readonly<Record<GunghapParty, GunghapParty>> = {
  mine: 'partner',
  partner: 'mine',
};

/** 두 사람의 계산 결과 */
export type GunghapResults = Readonly<Record<GunghapParty, CalculationResult>>;

/** 비교하는 한 사람 */
function personOf(result: CalculationResult): GunghapPerson {
  return { pillars: result.pillars, eokbu: eokbuOf(result) };
}

/** 두 사주를 비교한다. 첫째 사람이 '나'다 */
export function comparisonOf({ mine, partner }: GunghapResults): GunghapComparison {
  const { tableVariants } = getSchoolProfile(mine.options.profileId);
  return compareGunghap(personOf(mine), personOf(partner), tableVariants['branch-destructions']);
}

/** 비교 결과의 풀이 (잘 맞는 점·맞춰 갈 점·참고할 점) */
export function gunghapReadingOf(
  comparison: GunghapComparison,
  mode: InterpretationMode,
): GunghapReading {
  return readGunghap(CARDS, comparison, mode);
}

/** 두 사람 사이를 부르는 한 줄과 함께 해 볼 일 (T18.7) */
export interface GunghapLine {
  readonly headline: string;
  readonly tip: string;
}

/** 비교 결과의 한 줄. 아래 풀이와 같은 사실로 고른다. 점수나 등급이 아니다 (FR-GH-06) */
export function gunghapLineOf(comparison: GunghapComparison): GunghapLine {
  const { bond, give } = gunghapLineKeyOf(comparison);
  const line = getGunghapRows('gunghap-lines').find(
    (row) => row.bond === bond && row.give === give,
  );
  const tip = getGunghapRows('gunghap-bonds').find((row) => row.bond === bond);
  if (line === undefined || tip === undefined)
    throw new Error('궁합 한 줄 표에 맞는 행이 없습니다');
  return { headline: line.headline, tip: tip.tip };
}

/** 궁합 카드 ID들의 근거 카드 */
export function gunghapEvidenceOf(cardIds: readonly string[]): EvidenceCard[] {
  return evidenceCardsOf(cardIds, CARD_BY_ID);
}

/** 한 점의 문장 가운데 풀이(reading) 또는 해 볼 방법(remedy). 없으면 빈 글 */
export function pointTextOf(point: GunghapPoint, role: 'reading' | 'remedy'): string {
  const texts = point.sentences.filter((item) => item.role === role).map((item) => item.text);
  return webfontText(texts.join(' '));
}

/** 화면의 말: 쉬운 모드는 '불', 전문가 모드는 '화(火)' (T20.2) */
function elementNamerOf(mode: ViewMode): (element: FiveElement) => string {
  return mode === 'easy' ? plainElementName : elementLabel;
}

/**
 * 한 점이 말하는 오행. 카드 문장은 '필요한 기운'이라고만 해서 이름을 함께 보인다 (T10.4).
 * mine 방향은 내가 상대에게서 받는 쪽이라 '상대가 가진 기운'이다
 */
export function elementNotesOf(elements: GunghapElements, mode: ViewMode): string[] {
  const elementNames = (items: readonly FiveElement[]) => items.map(elementNamerOf(mode)).join('·');
  return [
    ...(elements.mine.length > 0 ? [`상대가 가진 기운: ${elementNames(elements.mine)}`] : []),
    ...(elements.partner.length > 0 ? [`내가 가진 기운: ${elementNames(elements.partner)}`] : []),
  ];
}

/** 한 사람에게 필요한 기운: 견주는 데 쓴 오행, 또는 쓰지 않은 까닭 */
export interface NeededElementView {
  readonly party: GunghapParty;
  /** 오행 이름, 정하지 않았으면 null */
  readonly element: string | null;
  /** 쓰지 않은 까닭 (정했으면 null) */
  readonly reason: string | null;
}

/** 용신을 비교에 쓰지 않은 까닭 (T10.2: 보류한 사주의 잠정 용신과 전왕 순세 용신은 쓰지 않는다) */
function unusedReason(eokbu: EokbuJudgment, party: GunghapParty): string {
  const { subject } = PARTY_WORDS[COUNTERPARTS[party]];
  const lead =
    eokbu.status === 'undecided'
      ? '필요한 기운을 하나로 정하지 못한 사주예요.'
      : '사주의 힘이 한쪽으로 크게 치우쳐, 필요한 기운을 보통의 방법으로 정하지 않은 사주예요.';
  return `${lead} 그래서 ${subject} 이 기운을 채우는지는 견주지 않았어요. 나쁘다는 뜻은 아니에요.`;
}

/** 두 사람에게 필요한 기운(용신) */
export function neededElementsOf(results: GunghapResults, mode: ViewMode): NeededElementView[] {
  return GUNGHAP_PARTIES.map((party) => {
    const eokbu = eokbuOf(results[party]);
    const needed = comparableYongsinOf(eokbu);
    if (needed !== null) return { party, element: elementNamerOf(mode)(needed), reason: null };
    return { party, element: null, reason: unusedReason(eokbu, party) };
  });
}

/** 태어난 시각을 모르는 사람이 있을 때의 안내 (모두 알면 null) */
export function hourUnknownNote({ mine, partner }: GunghapResults, mode: ViewMode): string | null {
  if (mine.hourKnown && partner.hourKnown) return null;
  const one = mine.hourKnown ? '상대의' : '내';
  const owner = mine.hourKnown === partner.hourKnown ? '두 사람의' : one;
  return mode === 'easy'
    ? `${owner} 태어난 시각을 몰라 시의 글자를 빼고 봤어요. 시각을 알면 풀이가 조금 달라질 수 있어요.`
    : `${owner} 태어난 시각을 몰라 시주를 빼고 견줬어요. 시각을 알면 필요한 기운과 오행을 견준 결과가 달라질 수 있어요.`;
}

/** 경계 근처 출생이라 달라질 수 있는 기둥의 안내 (없으면 null, FR-CAL-11) */
export function pillarChangeNote(
  result: CalculationResult,
  party: GunghapParty,
  mode: ViewMode,
): string | null {
  const affected = new Set<PillarPosition>(result.boundaries.flatMap((item) => [...item.affects]));
  if (affected.size === 0) return null;
  const easy = mode === 'easy';
  const pillars = easy
    ? easyPillarListLabel(PILLAR_POSITIONS.filter((position) => affected.has(position)))
    : pillarListLabel(CHART_COLUMN_ORDER.filter((position) => affected.has(position)));
  const near = easy ? '글자가 바뀌는 때 가까이에 태어나' : '시간 경계 가까이에 태어나';
  const reason = result.hourKnown ? near : '태어난 시각에 따라';
  return `${reason} ${PARTY_WORDS[party].owner} ${withSubject(pillars)} 달라질 수 있어요. 달라지면 궁합 풀이도 달라져요.`;
}

/** 전문가 모드의 비교한 글자 한 줄 */
export interface ComparedRow {
  readonly label: string;
  readonly lines: readonly string[];
}

/** 필요한 기운 네 등급의 이름 (FR-GH-02) */
const GRADE_LABELS: Readonly<Record<NeededElementGrade, string>> = {
  fills: '채워 줌',
  supports: '북돋움',
  assists: '조금 도움',
  none: '뚜렷하지 않음',
};

/** 관계 이름이 없을 때의 글 */
function namesOr(names: readonly string[], empty: string): string {
  return names.length > 0 ? names.join(', ') : empty;
}

/** 일간끼리 */
function dayStemRow({ mine, partner }: GunghapResults, { dayStems }: GunghapComparison) {
  const names = [
    ...(dayStems.same ? ['같은 글자'] : []),
    ...dayStems.relations.map(stemRelationName),
  ];
  const letters = `나 ${mine.pillars.day.stem} · 상대 ${partner.pillars.day.stem}`;
  return { label: '일간', lines: [`${letters}: ${namesOr(names, '합·충 없음')}`] };
}

/** 일지끼리. 파·해·원진은 이름만 보인다 (FR-GH-03) */
function dayBranchRow({ mine, partner }: GunghapResults, { dayBranches }: GunghapComparison) {
  const { same, relations, nameOnly } = dayBranches;
  const names = [...(same ? ['같은 글자'] : []), ...relations.map(branchRelationName)];
  const letters = `나 ${mine.pillars.day.branch} · 상대 ${partner.pillars.day.branch}`;
  const extra =
    nameOnly.length === 0
      ? []
      : [`${nameOnly.map(branchRelationName).join('·')} (이름만 보이고 풀이하지 않아요)`];
  return {
    label: '일지 (배우자 자리)',
    lines: [`${letters}: ${namesOr(names, '합·충·형 없음')}`, ...extra],
  };
}

/** 내 용신과 상대에게 많은 오행 */
function neededRow(side: GunghapSide, party: GunghapParty): ComparedRow {
  const label = `필요한 기운 (${PARTY_NAMES[party]})`;
  const { neededElement } = side;
  if (neededElement === null) return { label, lines: ['견줄 용신을 정하지 않음'] };
  const { needed, provisional, abundant } = neededElement;
  const own = `${PARTY_WORDS[party].owner} 용신 ${elementLabel(needed)}${provisional ? ' (경계 사주)' : ''}`;
  const { to } = PARTY_WORDS[COUNTERPARTS[party]];
  if (abundant.length === 0) {
    return { label, lines: [own, `${to} ${String(ABUNDANT_ELEMENT_COUNT)}글자 이상인 오행 없음`] };
  }
  const offers = abundant.map(
    ({ element, count, grade }) =>
      `${to} 많은 ${elementLabel(element)} ${String(count)}글자: ${GRADE_LABELS[grade]}`,
  );
  return { label, lines: [own, ...offers] };
}

/** 나에게 없고 상대에게 있는 오행 */
function filledRow(side: GunghapSide, party: GunghapParty): ComparedRow {
  const label = `없는 오행 (${PARTY_NAMES[party]})`;
  const { subject, to } = PARTY_WORDS[COUNTERPARTS[party]];
  if (side.filledElements.length === 0) {
    const count = String(FILLING_ELEMENT_COUNT);
    return { label, lines: [`${subject} ${count}글자 이상 가진 것 없음`] };
  }
  const lines = side.filledElements.map(({ element, count, hiddenInMine, grade }) => {
    const hidden = hiddenInMine ? ' (지장간에는 있음)' : '';
    const fit = grade === null ? '' : `: ${GRADE_LABELS[grade]}`;
    return `${elementLabel(element)}${hidden}, ${to} ${String(count)}글자${fit}`;
  });
  return { label, lines };
}

/** 전문가 모드: 비교한 글자와 관계, 등급 */
export function comparedRowsOf(
  results: GunghapResults,
  comparison: GunghapComparison,
): ComparedRow[] {
  const { forFirst, forSecond } = comparison;
  return [
    neededRow(forFirst, 'mine'),
    neededRow(forSecond, 'partner'),
    dayBranchRow(results, comparison),
    dayStemRow(results, comparison),
    filledRow(forFirst, 'mine'),
    filledRow(forSecond, 'partner'),
  ];
}
