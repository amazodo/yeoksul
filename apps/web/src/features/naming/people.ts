/**
 * 이름과 함께 볼 사람 (T11.9·T11.10, FR-NM-13·14): 이름 주인, 아버지, 어머니. 모두 넣지 않아도 된다.
 */
import {
  nameSoundsOf,
  type CalculationResult,
  type NameParent,
  type NamePeople,
  type ParentRole,
  type Sex,
} from '@yeoksul/engine';
import type { SoundElementVariant } from '@yeoksul/knowledge';

import { nameOwnerOf } from './naming-view';
import type { NameInput } from './schema';

/** 사주를 넣을 수 있는 사람 */
export const PERSON_ROLES = ['owner', 'father', 'mother'] as const;
export type PersonRole = (typeof PERSON_ROLES)[number];

export const PERSON_LABELS: Readonly<Record<PersonRole, string>> = {
  owner: '이름 주인',
  father: '아버지',
  mother: '어머니',
};

/** 부모의 성별은 묻지 않고 정해 둔다 */
export const PARENT_SEX: Readonly<Record<ParentRole, Sex>> = { father: 'male', mother: 'female' };

/** 사람마다의 계산 결과. 넣지 않았거나 계산하지 못했으면 null */
export type PersonResults = Readonly<Record<PersonRole, CalculationResult | null>>;

/** 성을 뺀 부모의 이름 */
export type ParentNames = Pick<NameInput, 'fatherName' | 'motherName'>;
/** 부모의 이름을 넣지 않았을 때 */
export const NO_PARENT_NAMES: ParentNames = { fatherName: '', motherName: '' };

/** 부모 한 사람. 사주도 이름도 없으면 빈 배열 */
function parentOf(
  role: ParentRole,
  result: CalculationResult | null,
  name: string,
  method: SoundElementVariant,
): NameParent[] {
  const sounds = nameSoundsOf(name, method) ?? [];
  if (result === null && sounds.length === 0) return [];
  return [{ role, saju: result === null ? null : nameOwnerOf(result), sounds }];
}

/** 넣은 만큼만 견줄 사람들로 만든다 */
export function namePeopleOf(
  results: PersonResults,
  names: ParentNames,
  method: SoundElementVariant,
): NamePeople {
  const { owner, father, mother } = results;
  return {
    owner: owner === null ? null : nameOwnerOf(owner),
    parents: [
      ...parentOf('father', father, names.fatherName, method),
      ...parentOf('mother', mother, names.motherName, method),
    ],
  };
}

/** 이름을 추천하는 차례의 말: 성과 넣은 사람, 필요한 기운을 담은 이름이 앞에 오는지 */
export function orderTextOf({ owner, parents }: NamePeople, hasCarrier: boolean): string {
  const withParents = parents.length > 0;
  if (owner === null && !withParents) return '성과 잘 어울리는 차례로 보여 드려요.';
  const words = [...(owner === null ? [] : ['사주']), ...(withParents ? ['부모님'] : [])];
  const particle = withParents ? '을' : '를';
  const order = hasCarrier
    ? '필요한 기운을 담은 이름부터 보여 드려요.'
    : '잘 어울리는 차례로 보여 드려요.';
  return `성과 ${words.join(', ')}${particle} 함께 보고 ${order}`;
}
