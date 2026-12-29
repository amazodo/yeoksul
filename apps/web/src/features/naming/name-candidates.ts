/**
 * 바라는 특성마다의 이름 후보 (T11.7, FR-NM-11): 성과 사주, 부모님에 맞춰 종합 점수가 높은 차례로 보인다.
 * 성과 첫 글자가 겹치는 이름(정정은)과 부모와 똑같은 이름은 권하지 않는다 (T18.8).
 */
import {
  evaluateName,
  type FortuneScore,
  type NameEvaluation,
  type NamePeople,
  type Sex,
} from '@yeoksul/engine';
import type { NameCandidateRow, NameTrait, NameWho, SoundElementVariant } from '@yeoksul/knowledge';
import { getNamingRows } from '@yeoksul/knowledge/naming';

import { webfontText } from '@/lib/hanja-forms';

import { chosenHanjaOf, nameSubjectOf } from './name-letters';
import { NUMBER_ROWS } from './name-report';
import { namePointsOf, type NamePoints } from './name-points';
import { plainElementOf } from './people-report';
import type { NameEntry } from './schema';

const CANDIDATES = getNamingRows('name-candidates');

/** 이름에 담을 바람. 고르기 전에는 전체 */
export type TraitChoice = NameTrait | 'all';

/** 고를 수 있는 바람 */
export const TRAIT_CHOICES: readonly { value: TraitChoice; label: string; text: string }[] = [
  { value: 'all', label: '전체', text: '모든 바람을 함께 모은 이름' },
  ...getNamingRows('name-traits').map((row) => ({
    value: row.id,
    label: row.korean,
    text: row.text,
  })),
];
/** 누구의 이름인지 */
export const WHO_CHOICES: readonly { value: NameWho; label: string }[] = [
  { value: 'both', label: '모두' },
  { value: 'boy', label: '아들' },
  { value: 'girl', label: '딸' },
];

/** 처음에 고를 사람: 이름 주인의 성별을 따르고, 모르면 모두 */
export function whoOf(sex: Sex | null): NameWho {
  if (sex === null) return 'both';
  return sex === 'male' ? 'boy' : 'girl';
}

/** 이름 후보 하나 */
export interface CandidateView {
  readonly name: string;
  readonly hanja: string;
  /** 화면에 낼 글꼴로 바꾼 한자 */
  readonly shownHanja: string;
  /** '굳셀 건 · 집 우' */
  readonly meaning: string;
  readonly wish: string;
  /** 담은 기운 ('이 사주에 필요한 물의 기운을 담았어요'). 해당하지 않으면 null */
  readonly carries: string | null;
  readonly points: NamePoints;
  readonly result: FortuneScore;
}

/** 고를 사람에게 맞는 후보인지. 모두를 고르면 다 보인다 */
function suits(row: NameCandidateRow, who: NameWho): boolean {
  return who === 'both' || row.who === 'both' || row.who === who;
}

/** 성의 끝 글자와 이름의 첫 글자가 같아 부르기 어색한지 (정정은) */
function repeatsSurname(surname: string, name: string): boolean {
  return surname.endsWith(name.charAt(0));
}

/** 부모와 똑같은 이름인지. 출생신고가 받아들여지지 않는다 */
function isParentName({ family }: NameEvaluation): boolean {
  return family?.parents.some(({ name }) => name?.isSame === true) ?? false;
}

/** 이 이름이 담은 기운: 사주에 필요한 것, 사주를 모르면 부모님에게 적은 것 */
function carriesOf({ comparison, need, family }: NameEvaluation): string | null {
  if (comparison.needed !== null && need === 'fills') {
    return `이 사주에 필요한 ${plainElementOf(comparison.needed)}의 기운을 담았어요.`;
  }
  const filled = (family?.filled ?? []).map(plainElementOf);
  return filled.length === 0 ? null : `부모님에게 적은 ${filled.join('·')}의 기운을 담았어요.`;
}

/** 필요한 기운을 담았고 점수도 '길' 이상이면 앞에 보인다 */
function comesFirst({ carries, result }: CandidateView): boolean {
  return carries !== null && (result.grade === 'great' || result.grade === 'good');
}

/** 고른 바람과 사람 */
interface CandidateQuery {
  readonly surname: string;
  readonly surnameHanja: readonly string[];
  readonly trait: TraitChoice;
  readonly who: NameWho;
}

/** 고른 바람과 사람에 맞고, 성과 겹치지 않는 후보 */
function rowsOf({ surname, trait, who }: CandidateQuery): readonly NameCandidateRow[] {
  return CANDIDATES.filter(
    (row) =>
      (trait === 'all' || row.trait === trait) &&
      suits(row, who) &&
      !repeatsSurname(surname, row.name),
  );
}

/** 후보의 한 줄 */
function viewOf(row: NameCandidateRow, evaluation: NameEvaluation): CandidateView {
  const letters = chosenHanjaOf({ surname: '', givenName: row.name }, Array.from(row.hanja));
  return {
    name: row.name,
    hanja: row.hanja,
    shownHanja: webfontText(row.hanja),
    meaning: (letters ?? []).map((item) => item.meaning).join(' · '),
    wish: `${row.wish} 바라는 이름이에요.`,
    carries: carriesOf(evaluation),
    points: namePointsOf(evaluation),
    result: evaluation.result,
  };
}

/** 성과 사주, 부모님에 맞춘 이름 후보. 필요한 기운을 담은 이름이 먼저, 그 안에서는 점수가 높은 차례 */
export function candidatesOf(
  query: CandidateQuery,
  people: NamePeople,
  method: SoundElementVariant,
): CandidateView[] {
  const { surname, surnameHanja } = query;
  return rowsOf(query)
    .flatMap((row) => {
      const entry: NameEntry = { surname, givenName: row.name };
      const choice = [...surnameHanja, ...Array.from(row.hanja)];
      const evaluation = evaluateName(nameSubjectOf(entry, choice), people, NUMBER_ROWS, method);
      return evaluation === null || isParentName(evaluation) ? [] : [viewOf(row, evaluation)];
    })
    .sort(
      (a, b) => Number(comesFirst(b)) - Number(comesFirst(a)) || b.result.score - a.result.score,
    );
}
