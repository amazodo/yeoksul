/**
 * 바라는 특성마다의 이름 후보 (T11.7, FR-NM-11): 성과 사주, 부모님에 맞춰 종합 점수가 높은 차례로 보인다.
 */
import {
  evaluateName,
  type FortuneScore,
  type NameEvaluation,
  type NamePeople,
} from '@yeoksul/engine';
import type { NameCandidateRow, NameTrait, NameWho, SoundElementVariant } from '@yeoksul/knowledge';
import { getNamingRows } from '@yeoksul/knowledge/naming';

import { webfontText } from '@/lib/hanja-forms';

import { chosenHanjaOf, nameSubjectOf } from './name-letters';
import { NUMBER_ROWS } from './name-report';
import { plainElementOf } from './people-report';
import type { NameEntry } from './schema';

const CANDIDATES = getNamingRows('name-candidates');

/** 고를 수 있는 바람 */
export const TRAIT_CHOICES = getNamingRows('name-traits').map((row) => ({
  value: row.id,
  label: row.korean,
  text: row.text,
}));
/** 누구의 이름인지 */
export const WHO_CHOICES: readonly { value: NameWho; label: string }[] = [
  { value: 'both', label: '모두' },
  { value: 'boy', label: '아들' },
  { value: 'girl', label: '딸' },
];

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
  readonly result: FortuneScore;
}

/** 고를 사람에게 맞는 후보인지. 모두를 고르면 다 보인다 */
function suits(row: NameCandidateRow, who: NameWho): boolean {
  return who === 'both' || row.who === 'both' || row.who === who;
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

/** 성과 사주, 부모님에 맞춘 이름 후보. 필요한 기운을 담은 이름이 먼저, 그 안에서는 점수가 높은 차례 */
export function candidatesOf(
  props: { surname: string; surnameHanja: readonly string[]; trait: NameTrait; who: NameWho },
  people: NamePeople,
  method: SoundElementVariant,
): CandidateView[] {
  const { surname, surnameHanja, trait, who } = props;
  return CANDIDATES.filter((row) => row.trait === trait && suits(row, who))
    .flatMap((row) => {
      const entry: NameEntry = { surname, givenName: row.name };
      const choice = [...surnameHanja, ...Array.from(row.hanja)];
      const evaluation = evaluateName(nameSubjectOf(entry, choice), people, NUMBER_ROWS, method);
      if (evaluation === null) return [];
      const letters = chosenHanjaOf({ surname: '', givenName: row.name }, Array.from(row.hanja));
      const meaning = (letters ?? []).map((item) => item.meaning).join(' · ');
      return [
        {
          name: row.name,
          hanja: row.hanja,
          shownHanja: webfontText(row.hanja),
          meaning,
          wish: `${row.wish} 바라는 이름이에요.`,
          carries: carriesOf(evaluation),
          result: evaluation.result,
        },
      ];
    })
    .sort(
      (a, b) => Number(comesFirst(b)) - Number(comesFirst(a)) || b.result.score - a.result.score,
    );
}
