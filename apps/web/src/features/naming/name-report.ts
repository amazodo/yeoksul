/**
 * 이름의 종합 풀이 (T11.5·T11.6, FR-NM-08~10): 첫인상, 소리의 흐름, 필요한 기운, 뜻, 네 시기의 수를 화면의 말로 쓴다.
 * 본문에는 풀이만 내고 방법과 근거, 셈법은 참고로 모은다. 이름은 브라우저에서만 쓴다 (FR-NM-07).
 */
import {
  evaluateName,
  NAME_WEIGHTS,
  nameEndingToneOf,
  nameVowelToneOf,
  readName,
  readNameNote,
  type FortuneGrade,
  type NameEvaluation,
  type NameNumberKind,
  type NameOwner,
  type NamePeriod,
  type NameScorePart,
  type NameSound,
  type NamePoint,
} from '@yeoksul/engine';
import type {
  NameNote,
  NameTone,
  NeededElementGrade,
  SoundElementVariant,
} from '@yeoksul/knowledge';
import { getNamingRows, listNamingCards } from '@yeoksul/knowledge/naming';

import { referenceCardsOf, type ReferenceContent } from '@/features/fortune/reference-view';
import { elementLabel } from '@/features/saju/labels';
import { webfontText } from '@/lib/hanja-forms';

import { chosenHanjaOf, nameSubjectOf, type HanjaChoice, type HanjaOption } from './name-letters';
import type { NameEntry } from './schema';

const CARDS = listNamingCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));
export const NUMBER_ROWS = getNamingRows('name-numbers');
const FLOW_BY_PAIR = new Map(
  getNamingRows('name-flows').flatMap((row) => {
    const [first, second] = row.pair;
    return [[`${first} ${second}`, row] as const, [`${second} ${first}`, row] as const];
  }),
);
const ELEMENT_ROWS = new Map(getNamingRows('name-elements').map((row) => [row.element, row]));
const VOICES = new Map(getNamingRows('name-voices').map((row) => [row.soundClass, row.text]));
const TONES = new Map(getNamingRows('name-tones').map((row) => [row.tone, row.text]));

/** 종합의 첫 문장 */
export const NAME_SUMMARIES: Readonly<Record<FortuneGrade, string>> = {
  great: '소리와 뜻, 기운이 두루 잘 맞는 이름이에요. 자신 있게 불러 주세요.',
  good: '고르게 잘 지은 이름이에요. 좋은 점이 더 또렷해요.',
  even: '무난하고 부르기 편한 이름이에요. 한자를 바꿔 보면 더 좋은 짝을 찾을 수 있어요.',
  bad: '한두 가지가 어긋나는 이름이에요. 이름이 나쁘다는 뜻은 아니고, 한자를 바꾸면 달라져요.',
  terrible:
    '작명법의 눈으로는 아쉬운 점이 많아요. 그래도 부르는 사람의 마음이 이름을 키운다고 믿어요.',
};
/** 한자를 고르기 전의 안내 */
export const HANJA_HINT = '한자를 고르면 뜻과 획수, 인생 네 시기의 수까지 함께 풀어 드려요.';

const PERIOD_LABELS: Readonly<Record<NamePeriod, string>> = {
  early: '초년',
  youth: '청년',
  middle: '중년',
  late: '말년과 평생',
};
const KIND_LABELS: Readonly<Record<NameNumberKind, string>> = {
  good: '좋은 수',
  mixed: '반반인 수',
  care: '살필 수',
};
const NEED_SENTENCES: Readonly<Record<NeededElementGrade, string>> = {
  fills: '이름의 첫소리에 바로 그 기운이 들어 있어요. 부를 때마다 채워 주는, 잘 맞는 짝이에요.',
  supports:
    '이름의 첫소리에 그 기운을 길러 주는 소리가 있어요. 뒤에서 든든히 받쳐 주는 이름이에요.',
  assists: '똑같은 기운은 아니지만, 같은 편에서 거드는 소리가 들어 있어요.',
  none: '이름에는 그 기운이 뚜렷하지 않아요. 나쁜 이름이라는 뜻은 아니에요. 새로 짓는 중이라면 한자나 첫소리로 채워 볼 수 있어요.',
};
const NEED_FROM_HANJA = '소리에는 약하지만 한자가 그 기운을 채워 줘요.';
const NO_NEED_TEXT =
  '어느 한 기운을 꼭 채워야 하는 사주가 아니에요. 소리가 잘 어울리는지만 보면 돼요.';

/** 이웃한 두 글자의 울림 */
export interface FlowView {
  readonly letters: string;
  readonly title: string;
  readonly text: string;
}

/** 한 시기의 수 */
export interface PeriodView {
  readonly label: string;
  readonly number: number;
  readonly kind: string;
  readonly title: string;
  readonly text: string;
}

/** 이름의 종합 풀이 */
export interface NameReport {
  readonly evaluation: NameEvaluation;
  /** '김건우 (金健宇)' */
  readonly title: string;
  readonly impression: string;
  readonly flows: readonly FlowView[];
  /** 소리가 부딪칠 때 해 볼 방법 */
  readonly flowTip: string | null;
  /** 사주 없이 열었으면 null */
  readonly need: string | null;
  /** 한자를 모두 골랐을 때만 있다 */
  readonly meaning: string | null;
  readonly periods: readonly PeriodView[];
  /** 획수의 홀짝과 삼원오행. 한자를 고르지 않았으면 null */
  readonly balance: string | null;
}

/** 첫인상: 첫소리, 홀소리, 끝소리의 느낌 */
function impressionOf(given: string, first: NameSound | undefined): string {
  const tones: readonly NameTone[] = [nameVowelToneOf(given), nameEndingToneOf(given)];
  const voice = first === undefined ? undefined : VOICES.get(first.soundClass);
  return [voice, ...tones.map((tone) => TONES.get(tone))]
    .filter((text) => text !== undefined)
    .join(' ');
}

/** 이웃한 글자마다의 울림 */
function flowsOf(sounds: readonly NameSound[]): FlowView[] {
  return sounds.slice(1).flatMap((sound, index) => {
    const before = sounds[index];
    const row = before && FLOW_BY_PAIR.get(`${before.element} ${sound.element}`);
    if (before === undefined || row === undefined) return [];
    return [{ letters: `${before.syllable}·${sound.syllable}`, title: row.title, text: row.text }];
  });
}

/** 필요한 기운과 이름 */
function needTextOf({ comparison, need, isNeedFromHanja }: NameEvaluation): string {
  const { needed } = comparison;
  if (needed === null || need === null) return NO_NEED_TEXT;
  const lead = `내 사주에는 ${elementLabel(needed)}의 기운이 더해지면 좋아요.`;
  const power = ELEMENT_ROWS.get(needed)?.text ?? '';
  return `${lead} ${power} ${isNeedFromHanja ? NEED_FROM_HANJA : NEED_SENTENCES[need]}`;
}

/** 한자가 지닌 기운의 말 ('河에 깊이 흐르는 물') */
function elementImageOf({ hanja, element }: HanjaOption): string[] {
  const image = element === null ? undefined : ELEMENT_ROWS.get(element)?.image;
  return image === undefined ? [] : [`${hanja}에는 '${image}'의 모습이 담겨 있어요.`];
}

/** 이 서비스가 지은 후보면 담은 바람 */
function wishOf(name: string, hanja: string): string[] {
  const row = getNamingRows('name-candidates').find(
    (item) => item.name === name && item.hanja === hanja,
  );
  return row === undefined ? [] : [`${row.wish} 바라는 이름이에요.`];
}

/** 이름 글자의 뜻 */
function meaningOf(name: string, given: readonly HanjaOption[]): string {
  const words = given.map(({ hanja, meaning }) => `${hanja}(${meaning ?? '뜻은 자전에서'})`);
  const cares = given.filter((item) => item.isCare).map((item) => item.hanja);
  return [
    `${words.join(', ')} 글자로 이룬 이름이에요.`,
    ...wishOf(name, given.map((item) => item.hanja).join('')),
    ...given.flatMap(elementImageOf),
    ...(cares.length === 0 ? [] : [`${cares.join(', ')} 글자는 뜻이 어두워서 다른 글자를 권해요.`]),
  ].join(' ');
}

/** 삼원오행이 잘 이어졌다고 보는 정도 */
const SMOOTH_RATE = 0.8;

/** 획수의 균형 */
function balanceOf({ parts }: NameEvaluation): string | null {
  if (parts.parity === undefined || parts.three === undefined) return null;
  const parity =
    parts.parity === 1
      ? '획수의 홀수와 짝수가 섞여 음과 양의 균형이 맞아요.'
      : '획수가 홀짝 한쪽으로 몰려 한 가지 색이 뚜렷한 이름이에요.';
  const three =
    parts.three >= SMOOTH_RATE
      ? '성과 이름의 기운도 위에서 아래로 순하게 이어져요.'
      : '성과 이름의 기운은 조금 맞서는 모양이라, 부드러운 별명을 함께 써도 좋아요.';
  return `${parity} ${three}`;
}

/** 네 시기의 수를 화면의 말로 */
function periodViewsOf({ periods }: NameEvaluation): PeriodView[] {
  return periods.map(({ period, number, kind, row }) => ({
    label: PERIOD_LABELS[period],
    number,
    kind: KIND_LABELS[kind],
    title: row.title,
    text: row.text,
  }));
}

/** 한자를 모두 골랐을 때의 제목과 뜻 */
function hanjaViewOf(entry: NameEntry, choice: HanjaChoice) {
  const name = `${entry.surname}${entry.givenName}`;
  const chosen = chosenHanjaOf(entry, choice);
  if (chosen === null) return { title: name, meaning: null };
  const hanja = chosen.map((item) => item.hanja).join('');
  const given = chosen.slice(entry.surname.length);
  return {
    title: `${name} (${webfontText(hanja)})`,
    meaning: webfontText(meaningOf(entry.givenName, given)),
  };
}

/** 이름을 살펴본다. 이름을 비웠으면 null */
export function nameReportOf(
  entry: NameEntry,
  choice: HanjaChoice,
  owner: NameOwner | null,
  method: SoundElementVariant,
): NameReport | null {
  const evaluation = evaluateName(nameSubjectOf(entry, choice), owner, NUMBER_ROWS, method);
  if (evaluation === null) return null;
  const { sounds } = evaluation.comparison;
  const points = readName(CARDS, evaluation.comparison);
  return {
    evaluation,
    ...hanjaViewOf(entry, choice),
    impression: impressionOf(entry.givenName, sounds[entry.surname.length]),
    flows: flowsOf(sounds),
    flowTip: points.find((point) => point.remedy !== null)?.remedy ?? null,
    need: owner === null ? null : needTextOf(evaluation),
    periods: periodViewsOf(evaluation),
    balance: balanceOf(evaluation),
  };
}

const PART_LABELS: Readonly<Record<NameScorePart, string>> = {
  sound: '소리의 흐름',
  need: '필요한 기운',
  tone: '홀소리의 어울림',
  numbers: '네 시기의 수',
  parity: '획수의 홀짝',
  three: '삼원오행',
};
const SCORE_BASIS =
  '작명법에는 정해진 점수가 없어요. 여러 작명법이 함께 보는 것을 모았고, 무게와 셈법은 이 서비스가 정한 기준이에요. 한자나 사주를 넣지 않으면 그 몫은 빼고 셈해요.';
/** 필요한 기운을 견주지 않았다는 카드 */
const UNREAD_CARD_ID = 'naming-needed-unread';
/** 한자를 골랐을 때만 붙이는 설명 */
const HANJA_NOTES: readonly NameNote[] = ['numbers', 'strokes', 'three-elements', 'hanja-element'];

/** 점수를 셈한 내역 */
function scorePartsOf({ parts }: NameEvaluation): string[] {
  const keys = Object.keys(NAME_WEIGHTS) as NameScorePart[];
  return keys.flatMap((key) => {
    const rate = parts[key];
    if (rate === undefined) return [];
    const weight = NAME_WEIGHTS[key];
    return [`${PART_LABELS[key]}: ${String(weight)}점 가운데 ${(weight * rate).toFixed(1)}점`];
  });
}

/** 이름의 근거 카드. 사주 없이 열었으면 '필요한 기운을 정하지 않은 사주'라는 카드를 뺀다 */
function reportCardsOf({ evaluation, need }: NameReport): NamePoint[] {
  const points = readName(CARDS, evaluation.comparison);
  return need === null ? points.filter(({ cardId }) => cardId !== UNREAD_CARD_ID) : points;
}

/** 맨 아래 참고 칸. 이름을 비웠으면 설명만 있다 */
export function namingReferenceOf(report: NameReport | null): ReferenceContent {
  const evaluation = report?.evaluation ?? null;
  const notes: readonly NameNote[] = [
    'tone',
    ...(evaluation !== null && evaluation.periods.length > 0 ? HANJA_NOTES : []),
    'candidates',
    'avoided',
  ];
  const points = [
    ...(report === null ? [] : reportCardsOf(report)),
    ...notes.map((note) => readNameNote(CARDS, note)),
  ];
  return {
    basis: evaluation === null ? null : SCORE_BASIS,
    parts: evaluation === null ? [] : scorePartsOf(evaluation),
    notes: points
      .filter(({ cardId }) => /-(?:note|method|needed-tentative)/u.test(cardId))
      .map(({ title, text }) => ({ title, text: webfontText(text) })),
    cards: referenceCardsOf(
      points.map((point) => point.cardId),
      CARD_BY_ID,
    ),
  };
}
