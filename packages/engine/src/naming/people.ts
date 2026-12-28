/**
 * 이름과 사람들 (T11.9·T11.10, FR-NM-13·14): 이름 주인의 사주에 이름이 무엇을 보태는지, 부모의 사주·이름과는 어떻게 어울리는지.
 * 부모의 사주를 함께 보는 작명소는 있으나 셈법을 밝힌 곳은 찾지 못했다. 여기의 셈법은 이 서비스가 정한 기준이다 (화면의 참고 칸에 적는다).
 * '많은 기운이 필요한 기운을 채운다'는 견줌은 궁합과 같은 옛 방법(neededElementGradeOf)을 쓴다.
 */
import {
  FIVE_ELEMENTS,
  type FiveElement,
  type NameBond,
  type NeededElementGrade,
} from '@yeoksul/knowledge';

import { generatedElement } from '../ganji/attributes';
import {
  ABUNDANT_ELEMENT_COUNT,
  comparableYongsinOf,
  neededElementGradeOf,
} from '../gunghap/needed-element';
import type { NameOwner } from './compare';
import { soundRelationOf, type NameSound, type SoundRelation } from './sounds';

/** 부모 */
export const PARENT_ROLES = ['father', 'mother'] as const;
export type ParentRole = (typeof PARENT_ROLES)[number];

/** 부모 한 사람. 사주와 이름 가운데 하나만 있어도 된다 */
export interface NameParent {
  readonly role: ParentRole;
  readonly saju: NameOwner | null;
  /** 성을 뺀 이름의 소리. 넣지 않았으면 빈 배열 */
  readonly sounds: readonly NameSound[];
}

/** 이름을 함께 볼 사람들 */
export interface NamePeople {
  /** 이름 주인의 사주. 아직 모르면 null */
  readonly owner: NameOwner | null;
  readonly parents: readonly NameParent[];
}

/** 이름만 볼 때 */
export const NO_PEOPLE: NamePeople = { owner: null, parents: [] };

/** 이름 주인의 사주에 이름이 더하는 것 */
export interface NameBalance {
  /** 이미 많은데 필요하지도 않은 기운을 또 더하는 것 */
  readonly loads: readonly FiveElement[];
  /** 사주에 없던 기운을 더하는 것 (필요한 기운은 뺀다) */
  readonly gains: readonly FiveElement[];
  readonly rate: number;
}

/** 부모의 이름과 이름 주인의 이름 */
export interface ParentNameFit {
  readonly name: string;
  /** 겹치는 글자 */
  readonly shared: readonly string[];
  readonly isSame: boolean;
  /** 첫 글자의 첫소리끼리의 사이 */
  readonly relation: SoundRelation;
}

/** 부모 한 사람과 이름의 어울림 */
export interface ParentFit {
  readonly role: ParentRole;
  /** 부모를 나타내는 기운. 사주가 없으면 null */
  readonly element: FiveElement | null;
  readonly toName: NameBond | null;
  /** 이름 주인의 사주도 있을 때만 있다 */
  readonly toChild: NameBond | null;
  /** 부모에게 많은 기운 가운데 아이의 필요한 기운을 가장 잘 돕는 것 */
  readonly support: { readonly element: FiveElement; readonly grade: NeededElementGrade } | null;
  readonly name: ParentNameFit | null;
}

/** 부모와 이름의 어울림 */
export interface NameFamily {
  readonly parents: readonly ParentFit[];
  /** 부모의 사주를 모아 가장 적은 기운. 이름 주인의 사주가 있으면 필요한 기운을 따로 보므로 비운다 */
  readonly scarce: readonly FiveElement[];
  /** 이름이 담은 적은 기운 */
  readonly filled: readonly FiveElement[];
  /** 이름에 달린 것이 없으면 null (이름을 아직 넣지 않았을 때) */
  readonly rate: number | null;
}

/** 이름에서 어울림을 볼 것 */
export interface NameTraits {
  /** 성을 뺀 이름의 소리 */
  readonly sounds: readonly NameSound[];
  /** 이름 글자마다의 한자 오행. 고르지 않았거나 붙이지 않은 글자는 null */
  readonly hanja: readonly (FiveElement | null)[];
}

const BOND_RATES: Readonly<Record<NameBond, number>> = {
  feeds: 1,
  fed: 0.9,
  same: 0.8,
  guides: 0.55,
  tempers: 0.45,
};
const RELATION_RATES: Readonly<Record<SoundRelation, number>> = {
  generating: 1,
  same: 0.8,
  controlling: 0.6,
};
const FULL_RATE = 1;
/** 부모의 이름과 글자가 겹칠 때 */
const SHARED_RATE = 0.3;
/** 적은 기운을 담지 못했을 때 */
const UNFILLED_RATE = 0.5;
/** 더하는 기운이 모두 이미 많은 것일 때, 일부가 그럴 때, 어느 쪽도 아닐 때 */
const LOADED_RATE = 0.3;
const PARTLY_LOADED_RATE = 0.65;
const NEUTRAL_RATE = 0.8;

/** 평균 */
function averageOf(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** 부모의 기운이 상대의 기운을 낳는지, 받는지, 같은지, 누르는지, 눌리는지 */
export function nameBondOf(parent: FiveElement, other: FiveElement): NameBond {
  if (parent === other) return 'same';
  if (generatedElement(parent) === other) return 'feeds';
  if (generatedElement(other) === parent) return 'fed';
  return generatedElement(generatedElement(parent)) === other ? 'guides' : 'tempers';
}

/** 이름이 담은 오행: 소리와 한자 */
export function nameElementsOf({ sounds, hanja }: NameTraits): FiveElement[] {
  return [...sounds.map((sound) => sound.element), ...hanja.filter((item) => item !== null)];
}

/** 사주에 많은 기운 (여덟 글자 가운데 셋부터) */
export function abundantOf({ counts }: NameOwner): FiveElement[] {
  return FIVE_ELEMENTS.filter((element) => counts[element] >= ABUNDANT_ELEMENT_COUNT);
}

/** 사주에 보이지 않는 기운 */
export function missingOf({ counts }: NameOwner): FiveElement[] {
  return FIVE_ELEMENTS.filter((element) => counts[element] === 0);
}

/** 얼마나 고르게 더하는지 */
function balanceRate(added: number, loads: number, gains: number): number {
  if (loads === added) return LOADED_RATE;
  if (loads > 0) return PARTLY_LOADED_RATE;
  return gains > 0 ? FULL_RATE : NEUTRAL_RATE;
}

/** 이름이 사주에 보태는 기운이 고른지. 필요한 기운과 그것을 낳는 기운은 많아도 짐으로 보지 않는다 */
export function nameBalanceOf(owner: NameOwner, traits: NameTraits): NameBalance {
  const added = nameElementsOf(traits);
  const needed = comparableYongsinOf(owner.eokbu);
  const abundant = abundantOf(owner);
  const missing = missingOf(owner);
  const isHelpful = (element: FiveElement) =>
    needed !== null && (element === needed || generatedElement(element) === needed);
  const loads = added.filter((element) => abundant.includes(element) && !isHelpful(element));
  const gains = added.filter((element) => missing.includes(element));
  const hasHelp = added.some(isHelpful);
  return {
    loads: FIVE_ELEMENTS.filter((element) => loads.includes(element)),
    gains: FIVE_ELEMENTS.filter((element) => gains.includes(element) && element !== needed),
    rate: balanceRate(added.length, loads.length, gains.length + (hasHelp ? 1 : 0)),
  };
}

/** 부모의 사주를 모아 가장 적은 기운들 */
export function scarceElementsOf(people: readonly NameOwner[]): FiveElement[] {
  if (people.length === 0) return [];
  const sums = FIVE_ELEMENTS.map((element) =>
    people.reduce((sum, { counts }) => sum + counts[element], 0),
  );
  const least = Math.min(...sums);
  return FIVE_ELEMENTS.filter((_, index) => sums[index] === least);
}

/** 부모에게 많은 기운이 아이의 필요한 기운을 돕는지 */
function supportOf(parent: NameOwner, child: NameOwner | null): ParentFit['support'] {
  const needed = child === null ? null : comparableYongsinOf(child.eokbu);
  if (child === null || needed === null) return null;
  const graded = abundantOf(parent).map((element) => ({
    element,
    grade: neededElementGradeOf(child.dayElement, needed, element),
  }));
  return (
    graded.find((item) => item.grade === 'fills') ??
    graded.find((item) => item.grade === 'supports') ??
    null
  );
}

/** 부모의 이름과 견준다 */
function parentNameFitOf(
  parent: readonly NameSound[],
  child: readonly NameSound[],
): ParentNameFit | null {
  const [parentFirst] = parent;
  const [childFirst] = child;
  if (parentFirst === undefined || childFirst === undefined) return null;
  const textOf = (sounds: readonly NameSound[]) => sounds.map((sound) => sound.syllable).join('');
  const letters = new Set(child.map((sound) => sound.syllable));
  return {
    name: textOf(parent),
    shared: [...new Set(parent.map((sound) => sound.syllable))].filter((item) => letters.has(item)),
    isSame: textOf(parent) === textOf(child),
    relation: soundRelationOf(parentFirst.element, childFirst.element),
  };
}

/** 이름을 대표하는 기운: 첫 글자의 한자, 없으면 첫소리 */
function leadElementOf({ sounds, hanja }: NameTraits): FiveElement | null {
  return hanja[0] ?? sounds[0]?.element ?? null;
}

/** 부모 한 사람과 이름 */
function parentFitOf(parent: NameParent, child: NameOwner | null, traits: NameTraits): ParentFit {
  const { role, saju, sounds } = parent;
  const lead = leadElementOf(traits);
  return {
    role,
    element: saju?.dayElement ?? null,
    toName: saju === null || lead === null ? null : nameBondOf(saju.dayElement, lead),
    toChild: saju === null || child === null ? null : nameBondOf(saju.dayElement, child.dayElement),
    support: saju === null ? null : supportOf(saju, child),
    name: parentNameFitOf(sounds, traits.sounds),
  };
}

/** 이름을 고르면 바뀌는 것만 점수로 센다: 부모와 아이의 사주끼리는 세지 않는다 */
function fitRates({ toName, name }: ParentFit): number[] {
  const nameRate =
    name === null ? [] : [name.shared.length > 0 ? SHARED_RATE : RELATION_RATES[name.relation]];
  if (name?.isSame === true) return [0];
  return [...(toName === null ? [] : [BOND_RATES[toName]]), ...nameRate];
}

/** 부모와 이름의 어울림. 부모를 넣지 않았으면 null */
export function nameFamilyOf(people: NamePeople, traits: NameTraits): NameFamily | null {
  const { owner, parents } = people;
  if (parents.length === 0) return null;
  const fits = parents.map((parent) => parentFitOf(parent, owner, traits));
  const known = parents.flatMap(({ saju }) => (saju === null ? [] : [saju]));
  const scarce = owner === null ? scarceElementsOf(known) : [];
  const added = new Set(nameElementsOf(traits));
  const filled = scarce.filter((element) => added.has(element));
  const scarceRates = scarce.length === 0 ? [] : [filled.length > 0 ? FULL_RATE : UNFILLED_RATE];
  const rates = [...fits.flatMap(fitRates), ...scarceRates];
  return { parents: fits, scarce, filled, rate: rates.length === 0 ? null : averageOf(rates) };
}
