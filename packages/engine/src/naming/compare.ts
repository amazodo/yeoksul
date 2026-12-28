/**
 * 이름의 소리와 내 사주를 견준다 (T11.2, FR-NM-03~05). 점수는 evaluate.ts가 낸다. 용신은 궁합과 같이 억부로 확정한 것만 쓴다.
 */
import {
  DEFAULT_SOUND_ELEMENT_VARIANT,
  FIVE_ELEMENTS,
  type FiveElement,
  type NeededElementGrade,
  type SoundElementVariant,
} from '@yeoksul/knowledge';

import type { EokbuJudgment } from '../chart/special-structures';
import { comparableYongsinOf, neededElementGradeOf } from '../gunghap/needed-element';
import {
  nameSoundsOf,
  soundRelationOf,
  soundRelationsOf,
  type NameSound,
  type SoundRelation,
} from './sounds';

/** 이름을 견줄 내 사주 */
export interface NameOwner {
  readonly dayElement: FiveElement;
  /** 여덟 글자(시각을 모르면 여섯)의 오행마다의 글자 수 */
  readonly counts: Readonly<Record<FiveElement, number>>;
  readonly eokbu: EokbuJudgment;
}

/** 이름과 내 사주를 견준 결과 */
export interface NameComparison {
  readonly variant: SoundElementVariant;
  readonly sounds: readonly NameSound[];
  /** 이웃한 소리의 관계 (글자 수보다 하나 적다) */
  readonly relations: readonly SoundRelation[];
  /** 내 용신 오행. 견주지 않으면 null */
  readonly needed: FiveElement | null;
  /** 경계(중화) 사주의 잠정 용신인지 */
  readonly provisional: boolean;
  /** 이름 글자마다 용신을 채우는 등급. 성은 고를 수 없어 이름이 있으면 뺀다. 견주지 않으면 빈 배열 */
  readonly grades: readonly NeededElementGrade[];
}

/** 필요한 기운과 글자마다의 등급. 사주가 없으면 견주지 않는다 */
function neededPartOf(
  owner: NameOwner | null,
  sounds: readonly NameSound[],
): Pick<NameComparison, 'needed' | 'provisional' | 'grades'> {
  const needed = owner === null ? null : comparableYongsinOf(owner.eokbu);
  if (owner === null || needed === null) return { needed: null, provisional: false, grades: [] };
  const { dayElement, eokbu } = owner;
  return {
    needed,
    provisional: eokbu.status === 'decided' && eokbu.provisional,
    grades: sounds.map((sound) => neededElementGradeOf(dayElement, needed, sound.element)),
  };
}

/**
 * 이름과 내 사주를 견준다. 사주가 없으면(null) 소리만 본다. 한글이 아닌 글자가 있으면 null.
 * surnameLength를 주면 필요한 기운은 성 다음의 글자에서만 찾는다
 */
export function compareName(
  name: string,
  owner: NameOwner | null,
  variant: SoundElementVariant = DEFAULT_SOUND_ELEMENT_VARIANT,
  surnameLength = 0,
): NameComparison | null {
  const sounds = nameSoundsOf(name, variant);
  if (sounds === null) return null;
  return {
    variant,
    sounds,
    relations: soundRelationsOf(sounds),
    ...neededPartOf(owner, sounds.slice(surnameLength)),
  };
}

/** 이 오행과 부딪치지 않는 오행 (같은 것, 낳는 것, 낳아 주는 것) */
export function harmoniousElements(element: FiveElement): FiveElement[] {
  return FIVE_ELEMENTS.filter((other) => soundRelationOf(element, other) !== 'controlling');
}

/** 이름 두 글자의 소리 차례 */
export type SoundOrder = readonly [first: FiveElement, second: FiveElement];

/**
 * 성 다음에 올 이름 두 글자의 소리 차례: 이웃한 소리가 부딪치지 않고, 필요한 기운이 한 번은 들어간다.
 * 어느 성과 어느 용신이든 하나 이상 있다 (오행이 다섯이라 부딪치는 두 오행 사이에 둘을 잇는 오행이 하나 있다)
 */
export function soundOrdersFor(surname: FiveElement, needed: FiveElement): SoundOrder[] {
  return harmoniousElements(surname).flatMap((first) =>
    harmoniousElements(first)
      .filter((second) => first === needed || second === needed)
      .map((second): SoundOrder => [first, second]),
  );
}
