/**
 * 이름의 종합 (T11.6·T11.9, FR-NM-10·13): 소리·사주·부모·홀소리·81수·획수 음양·삼원오행을 한 점수로 모은다.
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
import {
  nameBalanceOf,
  nameFamilyOf,
  type NameBalance,
  type NameFamily,
  type NamePeople,
  type NameTraits,
} from './people';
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
  sound: 20,
  need: 25,
  balance: 10,
  family: 10,
  tone: 5,
  numbers: 20,
  parity: 5,
  three: 5,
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
  /** 사주에 고르게 보태는지. 사주가 없으면 null */
  readonly balance: NameBalance | null;
  /** 부모와의 어울림. 부모를 넣지 않았으면 null */
  readonly family: NameFamily | null;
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

/** 고른 한자의 획수로 본 네 시기의 수 */
function periodsOf(
  letters: NameSubject['letters'],
  rows: readonly NameNumberRow[],
): readonly PeriodNumber[] {
  if (letters === null) return [];
  const strokesOf = (items: readonly NameLetter[]) => items.map((letter) => letter.strokes);
  return periodNumbersOf(
    { surname: strokesOf(letters.surname), given: strokesOf(letters.given) },
    rows,
  );
}

/** 사람들과 견줘 얻은 것 */
function peopleParts(people: NamePeople, traits: NameTraits) {
  const { owner } = people;
  return {
    balance: owner === null ? null : nameBalanceOf(owner, traits),
    family: nameFamilyOf(people, traits),
  };
}

/** 이름의 종합. 넣지 않은 사람은 빼고 셈한다. 한글이 아닌 글자가 있거나 이름이 비었으면 null */
export function evaluateName(
  subject: NameSubject,
  people: NamePeople,
  rows: readonly NameNumberRow[],
  variant?: SoundElementVariant,
): NameEvaluation | null {
  const { surname, given, letters } = subject;
  const comparison = compareName(`${surname}${given}`, people.owner, variant, surname.length);
  if (comparison === null || given === '') return null;
  const periods = periodsOf(letters, rows);
  const { need, isNeedFromHanja } = needOf(comparison, subject, people.owner);
  const { balance, family } = peopleParts(people, {
    sounds: comparison.sounds.slice(surname.length),
    hanja: letters?.given.map((letter) => letter.element) ?? [],
  });
  const parts: NameScoreParts = {
    sound: relationRate(comparison.sounds.map((sound) => sound.element)),
    ...(need === null ? {} : { need: NEED_RATES[need] }),
    ...(balance === null ? {} : { balance: balance.rate }),
    ...(typeof family?.rate === 'number' ? { family: family.rate } : {}),
    tone: nameVowelToneOf(given) === 'mixed' ? BALANCED_RATE : LEANING_RATE,
    ...strokeParts(subject, periods),
  };
  const result = nameScoreOf(parts);
  return { comparison, periods, need, isNeedFromHanja, balance, family, parts, result };
}
