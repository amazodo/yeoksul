/**
 * 이름의 종합 (T11.6, FR-NM-10): 소리·필요한 기운·홀소리·81수·획수 음양·삼원오행을 한 점수로 모은다.
 * 무엇을 보는지는 널리 쓰는 작명법을 모았고, 무게와 셈법은 이 서비스가 정한 기준이다 (화면의 참고 칸에 적는다).
 */
import type {
  FiveElement,
  NameNumberRow,
  NeededElementGrade,
  SoundElementVariant,
} from '@yeoksul/knowledge';

import { fortuneScoreOf, MAX_SCORE, type FortuneScore } from '../fortune/score';
import { neededElementGradeOf } from '../gunghap/needed-element';
import { compareName, type NameComparison, type NameOwner } from './compare';
import { nameVowelToneOf } from './letters';
import {
  hasMixedParity,
  periodNumbersOf,
  threeElementsOf,
  type NameNumberKind,
  type PeriodNumber,
} from './numbers';
import { soundRelationOf, type SoundRelation } from './sounds';

/** 점수에 넣는 갈래와 무게. 다 있으면 100이고, 없는 갈래는 빼고 다시 나눈다 */
export const NAME_WEIGHTS = {
  sound: 25,
  need: 25,
  tone: 10,
  numbers: 25,
  parity: 5,
  three: 10,
} as const;
export type NameScorePart = keyof typeof NAME_WEIGHTS;

/** 갈래마다 얼마나 채웠는지 (0~1) */
export type NameScoreParts = Readonly<Partial<Record<NameScorePart, number>>>;

const RELATION_RATES: Readonly<Record<SoundRelation, number>> = {
  generating: 1,
  same: 0.8,
  controlling: 0.35,
};
const NEED_RATES: Readonly<Record<NeededElementGrade, number>> = {
  fills: 1,
  supports: 0.8,
  assists: 0.65,
  none: 0.35,
};
const NUMBER_RATES: Readonly<Record<NameNumberKind, number>> = { good: 1, mixed: 0.65, care: 0.3 };
const BALANCED_RATE = 1;
const LEANING_RATE = 0.6;

/** 이름 글자에 고른 한자 */
export interface NameLetter {
  readonly strokes: number;
  readonly element: FiveElement | null;
}

/** 살펴볼 이름. 한자를 모두 고르지 않았으면 letters는 null */
export interface NameSubject {
  readonly surname: string;
  readonly given: string;
  readonly letters: {
    readonly surname: readonly NameLetter[];
    readonly given: readonly NameLetter[];
  } | null;
}

/** 이름의 종합 */
export interface NameEvaluation {
  readonly comparison: NameComparison;
  /** 네 시기의 수. 한자를 고르지 않았으면 빈 배열 */
  readonly periods: readonly PeriodNumber[];
  /** 필요한 기운을 채우는 가장 좋은 등급. 견주지 않으면 null */
  readonly need: NeededElementGrade | null;
  /** 그 기운을 한자가 채웠는지 */
  readonly isNeedFromHanja: boolean;
  readonly parts: NameScoreParts;
  readonly result: FortuneScore;
}

/** 평균 */
function averageOf(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** 등급들 가운데 가장 좋은 것 */
function bestGrade(grades: readonly NeededElementGrade[]): NeededElementGrade | null {
  return [...grades].sort((a, b) => NEED_RATES[b] - NEED_RATES[a])[0] ?? null;
}

/** 이웃한 오행의 관계가 얼마나 순한지 */
function relationRate(elements: readonly FiveElement[]): number {
  const relations = elements
    .slice(1)
    .map((element, index) => soundRelationOf(elements[index] ?? element, element));
  return averageOf(relations.map((relation) => RELATION_RATES[relation]));
}

/** 필요한 기운: 소리와 한자(부수) 가운데 나은 쪽 */
function needOf(comparison: NameComparison, subject: NameSubject, owner: NameOwner | null) {
  const { needed, grades } = comparison;
  if (owner === null || needed === null) return { need: null, isNeedFromHanja: false };
  const bySound = bestGrade(grades);
  const byHanja = bestGrade(
    (subject.letters?.given ?? []).flatMap(({ element }) =>
      element === null ? [] : [neededElementGradeOf(owner.dayElement, needed, element)],
    ),
  );
  const isNeedFromHanja = byHanja !== null && NEED_RATES[byHanja] > NEED_RATES[bySound ?? 'none'];
  return { need: isNeedFromHanja ? byHanja : bySound, isNeedFromHanja };
}

/** 한자를 골랐을 때만 보는 갈래 */
function strokeParts(subject: NameSubject, periods: readonly PeriodNumber[]): NameScoreParts {
  if (subject.letters === null) return {};
  const strokes = {
    surname: subject.letters.surname.map((letter) => letter.strokes),
    given: subject.letters.given.map((letter) => letter.strokes),
  };
  return {
    numbers: averageOf(periods.map(({ kind }) => NUMBER_RATES[kind])),
    parity: hasMixedParity(strokes) ? BALANCED_RATE : LEANING_RATE,
    three: relationRate(threeElementsOf(strokes)),
  };
}

/** 갈래마다 채운 만큼을 무게로 모은 점수 */
export function nameScoreOf(parts: NameScoreParts): FortuneScore {
  const keys = Object.keys(NAME_WEIGHTS) as NameScorePart[];
  const used = keys.filter((key) => parts[key] !== undefined);
  const total = used.reduce((sum, key) => sum + NAME_WEIGHTS[key], 0);
  const earned = used.reduce((sum, key) => sum + NAME_WEIGHTS[key] * (parts[key] ?? 0), 0);
  return fortuneScoreOf((earned / total) * MAX_SCORE);
}

/** 이름의 종합. 사주가 없으면(owner가 null) 필요한 기운을 빼고 셈한다. 한글이 아닌 글자가 있거나 이름이 비었으면 null */
export function evaluateName(
  subject: NameSubject,
  owner: NameOwner | null,
  rows: readonly NameNumberRow[],
  variant?: SoundElementVariant,
): NameEvaluation | null {
  const comparison = compareName(`${subject.surname}${subject.given}`, owner, variant);
  if (comparison === null || subject.given === '') return null;
  const { letters } = subject;
  const periods =
    letters === null
      ? []
      : periodNumbersOf(
          {
            surname: letters.surname.map((letter) => letter.strokes),
            given: letters.given.map((letter) => letter.strokes),
          },
          rows,
        );
  const { need, isNeedFromHanja } = needOf(comparison, subject, owner);
  const parts: NameScoreParts = {
    sound: relationRate(comparison.sounds.map((sound) => sound.element)),
    ...(need === null ? {} : { need: NEED_RATES[need] }),
    tone: nameVowelToneOf(subject.given) === 'mixed' ? BALANCED_RATE : LEANING_RATE,
    ...strokeParts(subject, periods),
  };
  return { comparison, periods, need, isNeedFromHanja, parts, result: nameScoreOf(parts) };
}
