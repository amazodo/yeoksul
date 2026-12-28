/**
 * 바라는 특성마다의 이름 후보 (T11.7, FR-NM-11): 성과 내 사주에 맞춰 이름의 종합 점수가 높은 차례로 보인다.
 */
import { evaluateName, type FortuneScore, type NameOwner } from '@yeoksul/engine';
import type { NameCandidateRow, NameTrait, NameWho, SoundElementVariant } from '@yeoksul/knowledge';
import { getNamingRows } from '@yeoksul/knowledge/naming';

import { webfontText } from '@/lib/hanja-forms';

import { chosenHanjaOf, nameSubjectOf } from './name-letters';
import { NUMBER_ROWS } from './name-report';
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
  readonly result: FortuneScore;
}

/** 고를 사람에게 맞는 후보인지. 모두를 고르면 다 보인다 */
function suits(row: NameCandidateRow, who: NameWho): boolean {
  return who === 'both' || row.who === 'both' || row.who === who;
}

/** 성과 내 사주에 맞춘 이름 후보, 점수가 높은 차례 */
export function candidatesOf(
  props: { surname: string; surnameHanja: readonly string[]; trait: NameTrait; who: NameWho },
  owner: NameOwner | null,
  method: SoundElementVariant,
): CandidateView[] {
  const { surname, surnameHanja, trait, who } = props;
  return CANDIDATES.filter((row) => row.trait === trait && suits(row, who))
    .flatMap((row) => {
      const entry: NameEntry = { surname, givenName: row.name };
      const choice = [...surnameHanja, ...Array.from(row.hanja)];
      const evaluation = evaluateName(nameSubjectOf(entry, choice), owner, NUMBER_ROWS, method);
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
          result: evaluation.result,
        },
      ];
    })
    .sort((a, b) => b.result.score - a.result.score);
}
