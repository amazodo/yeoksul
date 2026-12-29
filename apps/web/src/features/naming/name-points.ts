/**
 * 이 이름의 좋은 점과 아쉬운 점 (T18.8, FR-NM-15): 점수를 셈한 갈래마다의 값을 그대로 말로 옮긴다.
 * 점수가 다르면 말도 달라지게 하려는 것이라, 셈법에 없는 까닭은 지어내지 않는다.
 */
import {
  NAME_WEIGHTS,
  type NameEvaluation,
  type NamePeriod,
  type NameScorePart,
  type SoundRelation,
} from '@yeoksul/engine';

import { plainElementOf } from './people-report';

/** 좋은 점이나 아쉬운 점 하나 */
export interface NamePoint {
  readonly part: NameScorePart;
  readonly text: string;
}

/** 좋은 점과 아쉬운 점. 점수에 크게 보탠 것과 크게 깎은 것부터 */
export interface NamePoints {
  readonly goods: readonly NamePoint[];
  readonly lacks: readonly NamePoint[];
  /** 아쉬운 점을 바꿀 방법. 아쉬운 점이 없으면 null */
  readonly tip: string | null;
}

/** 이만큼 채웠으면 좋은 점 */
const GOOD_RATE = 0.8;
/** 백 점 가운데 이만큼 넘게 깎였을 때만 아쉬운 점 */
const LACK_FLOOR = 3;
const POINT_LIMIT = 3;
/** 여러 시기를 묶어 좋다고 말하는 가장 적은 수 */
const GOOD_PERIODS = 2;

const PERIOD_NAMES: Readonly<Record<NamePeriod, string>> = {
  early: '초년',
  youth: '청년',
  middle: '중년',
  late: '말년',
};

/** 고정 문장. 금지 표현 시험이 모두 읽는다 */
export const POINT_SENTENCES = {
  sound: '이웃한 소리가 부딪치지 않아 부드럽게 불려요.',
  balanced: '사주의 균형을 흔들지 않아요.',
  family: '부모님의 기운과 잘 어울려요.',
  sharedName: '부모님 이름과 같은 글자가 들어 있어요.',
  otherFamily: '부모님의 기운과는 결이 조금 달라요.',
  tone: '밝은 소리와 깊은 소리가 고루 섞였어요.',
  allPeriods: '네 시기의 수가 모두 좋아요.',
  mixedPeriods: '네 시기의 수는 좋은 뜻과 조심할 뜻이 반반이에요.',
  parity: '획수의 홀수와 짝수가 고루 섞였어요.',
  three: '성에서 이름까지 기운이 순하게 이어져요.',
  oppositeThree: '성과 이름의 기운이 조금 맞서요.',
} as const;
/** 아쉬운 점을 바꿀 방법 */
export const POINT_TIPS = {
  hanja: '한자를 고르거나 바꾸면 달라지는 점이 있어요. 위의 한자 칸에서 바로 견줘 보세요.',
  sound: '소리는 한자를 바꿔도 그대로예요. 여러 번 불러 보고 마음에 들면 그대로 써도 좋아요.',
} as const;
/** 한자에 따라 달라지는 갈래 */
const HANJA_PARTS: ReadonlySet<NameScorePart> = new Set([
  'need',
  'balance',
  'numbers',
  'parity',
  'three',
]);

type PartWriter = (evaluation: NameEvaluation) => string | null;

/** 그런 수가 나온 시기 ('초년·중년') */
function periodsOf({ periods }: NameEvaluation, wanted: 'good' | 'care'): string[] {
  return periods.filter(({ kind }) => kind === wanted).map(({ period }) => PERIOD_NAMES[period]);
}

/** 네 시기의 수의 좋은 점 */
function goodNumbers(evaluation: NameEvaluation): string | null {
  const names = periodsOf(evaluation, 'good');
  if (names.length === evaluation.periods.length) return POINT_SENTENCES.allPeriods;
  return names.length < GOOD_PERIODS ? null : `${names.join('·')}의 수가 좋아요.`;
}

/** 그런 사이인 이웃한 소리 ('서·윤') */
function pairsOf({ comparison }: NameEvaluation, wanted: SoundRelation): string {
  const { sounds, relations } = comparison;
  return relations
    .flatMap((relation, index) => {
      const [before, after] = [sounds[index], sounds[index + 1]];
      if (relation !== wanted || before === undefined || after === undefined) return [];
      return [`'${before.syllable}·${after.syllable}'`];
    })
    .join(', ');
}

/** 부딪치는 소리가 하나도 없거나, 서로 돕는 소리가 있다 */
function goodSound(evaluation: NameEvaluation): string | null {
  if (!evaluation.comparison.relations.includes('controlling')) return POINT_SENTENCES.sound;
  const pairs = pairsOf(evaluation, 'generating');
  return pairs === '' ? null : `${pairs}의 소리가 서로 도와요.`;
}

/** 필요한 기운을 담았거나 길러 준다 */
function goodNeed({ comparison, need }: NameEvaluation): string | null {
  if (comparison.needed === null) return null;
  const verb = need === 'fills' ? '담았어요' : '길러 줘요';
  return `사주에 필요한 ${plainElementOf(comparison.needed)}의 기운을 ${verb}.`;
}

/** 사주에 없던 기운을 보탠다 */
function goodBalance({ balance }: NameEvaluation): string {
  const gains = (balance?.gains ?? []).map(plainElementOf).join('·');
  return gains === ''
    ? POINT_SENTENCES.balanced
    : `사주에 보이지 않던 ${gains}의 기운을 보태 줘요.`;
}

/** 갈래마다의 좋은 점. 말할 것이 없으면 null */
const GOOD_WRITERS: Readonly<Record<NameScorePart, PartWriter>> = {
  sound: goodSound,
  need: goodNeed,
  balance: goodBalance,
  family: () => POINT_SENTENCES.family,
  tone: () => POINT_SENTENCES.tone,
  numbers: goodNumbers,
  parity: () => POINT_SENTENCES.parity,
  three: () => POINT_SENTENCES.three,
};

/** 서로 누르는 이웃한 소리 */
function lackSound(evaluation: NameEvaluation): string | null {
  const pairs = pairsOf(evaluation, 'controlling');
  return pairs === '' ? null : `${pairs}의 소리가 서로 눌러요.`;
}

/** 필요한 기운이 모자라다 */
function lackNeed({ comparison, need }: NameEvaluation): string | null {
  if (comparison.needed === null) return null;
  const degree = need === 'assists' ? '곁에서 거드는 정도예요' : '뚜렷하지 않아요';
  return `사주에 필요한 ${plainElementOf(comparison.needed)}의 기운은 ${degree}.`;
}

/** 이미 넉넉한 기운을 더 얹는다 */
function lackBalance({ balance }: NameEvaluation): string | null {
  const loads = (balance?.loads ?? []).map(plainElementOf).join('·');
  return loads === '' ? null : `사주에 이미 넉넉한 ${loads}의 기운을 더 얹어요.`;
}

/** 부모님과의 사이 */
function lackFamily({ family }: NameEvaluation): string | null {
  if (family === null) return null;
  if (family.parents.some(({ name }) => (name?.shared.length ?? 0) > 0)) {
    return POINT_SENTENCES.sharedName;
  }
  return POINT_SENTENCES.otherFamily;
}

/** 네 시기의 수의 아쉬운 점 */
function lackNumbers(evaluation: NameEvaluation): string {
  const names = periodsOf(evaluation, 'care');
  return names.length === 0
    ? POINT_SENTENCES.mixedPeriods
    : `${names.join('·')}의 수가 조금 아쉬워요.`;
}

/** 갈래마다의 아쉬운 점. 말할 것이 없으면 null */
const LACK_WRITERS: Readonly<Record<NameScorePart, PartWriter>> = {
  sound: lackSound,
  need: lackNeed,
  balance: lackBalance,
  family: lackFamily,
  tone: () => null,
  numbers: lackNumbers,
  parity: () => null,
  three: () => POINT_SENTENCES.oppositeThree,
};

/** 갈래들을 말로 옮겨 앞의 몇 개만 남긴다 */
function writePoints(
  parts: readonly NameScorePart[],
  writers: Readonly<Record<NameScorePart, PartWriter>>,
  evaluation: NameEvaluation,
): NamePoint[] {
  return parts
    .flatMap((part) => {
      const text = writers[part](evaluation);
      return text === null ? [] : [{ part, text }];
    })
    .slice(0, POINT_LIMIT);
}

/** 좋은 대목과 아쉬운 대목이 따로 있는 갈래 (글자 사이마다의 소리, 시기마다의 수) */
const SPLIT_PARTS: ReadonlySet<NameScorePart> = new Set(['sound', 'numbers']);

/** 점수를 셈한 값 → 좋은 점과 아쉬운 점 */
export function namePointsOf(evaluation: NameEvaluation): NamePoints {
  const keys = Object.keys(NAME_WEIGHTS) as NameScorePart[];
  const scored = keys.flatMap((part) => {
    const rate = evaluation.parts[part];
    if (rate === undefined) return [];
    const weight = NAME_WEIGHTS[part];
    const isGood = rate >= GOOD_RATE;
    return [{ part, isGood, earned: weight * rate, lost: weight * (1 - rate) }];
  });
  const isSplit = ({ part }: { part: NameScorePart }) => SPLIT_PARTS.has(part);
  const strong = scored
    .filter((item) => item.isGood || isSplit(item))
    .sort((a, b) => b.earned - a.earned);
  const weak = scored
    .filter((item) => item.lost >= LACK_FLOOR && (!item.isGood || isSplit(item)))
    .sort((a, b) => b.lost - a.lost);
  const goods = writePoints(
    strong.map(({ part }) => part),
    GOOD_WRITERS,
    evaluation,
  );
  const lacks = writePoints(
    weak.map(({ part }) => part),
    LACK_WRITERS,
    evaluation,
  );
  const byHanja = lacks.some(({ part }) => HANJA_PARTS.has(part));
  return { goods, lacks, tip: lacks.length === 0 ? null : POINT_TIPS[byHanja ? 'hanja' : 'sound'] };
}
