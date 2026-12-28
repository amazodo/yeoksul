/**
 * 이름 글자의 한자 (T11.5, FR-NM-08): 글자마다 고를 수 있는 인명용 한자와 뜻. 성은 가장 흔한 글자를 처음에 고른다.
 */
import type { NameSubject } from '@yeoksul/engine';
import { nameHanjaOf, type NameHanja } from '@yeoksul/knowledge/name-hanja';
import { getNamingRows } from '@yeoksul/knowledge/naming';

import type { NameEntry } from './schema';

const GLOSSES = new Map(
  getNamingRows('name-characters').map((row) => [`${row.reading}${row.hanja}`, row] as const),
);
const SURNAMES = new Map(
  getNamingRows('name-surnames').map((row) => [row.surname, row.hanja] as const),
);

/** 고른 한자. 성과 이름의 글자 차례이고, 고르지 않은 자리는 빈 문자열이다 */
export type HanjaChoice = readonly string[];

/** 한자 하나와 그 뜻 */
export interface HanjaOption extends NameHanja {
  /** '굳셀 건'. 뜻을 적어 두지 않은 글자면 null */
  readonly meaning: string | null;
  /** 뜻이 어두워 다른 글자를 권하는 글자 */
  readonly isCare: boolean;
}

/** 글자 하나가 고를 수 있는 한자 */
export interface HanjaOptions {
  readonly reading: string;
  readonly common: readonly HanjaOption[];
  readonly others: readonly HanjaOption[];
}

/** 한자에 뜻을 붙인다 */
function withMeaning(reading: string, item: NameHanja): HanjaOption {
  const row = GLOSSES.get(`${reading}${item.hanja}`);
  return {
    ...item,
    meaning: row === undefined ? null : `${row.gloss} ${reading}`,
    isCare: row?.care === true,
  };
}

/** 글자 하나의 한자들. 뜻을 적어 둔 글자를 앞에 둔다 */
export function hanjaOptionsOf(reading: string): HanjaOptions {
  const options = nameHanjaOf(reading).map((item) => withMeaning(reading, item));
  const isUsual = (item: HanjaOption) => item.common && !item.isCare;
  const known = options.filter((item) => isUsual(item) && item.meaning !== null);
  const rest = options.filter((item) => isUsual(item) && item.meaning === null);
  return {
    reading,
    common: [...known, ...rest],
    others: options.filter((item) => !isUsual(item)),
  };
}

/** '健 굳셀 건 (11획)' */
export function hanjaLabel({ hanja, meaning, strokes, isCare }: HanjaOption): string {
  const words = [hanja, ...(meaning === null ? [] : [meaning]), `(${String(strokes)}획)`];
  return `${words.join(' ')}${isCare ? ' · 뜻이 어두워요' : ''}`;
}

/** 처음 고른 한자: 성은 흔한 글자, 이름은 비워 둔다 */
export function initialChoiceOf({ surname, givenName }: NameEntry, givenHanja = ''): HanjaChoice {
  const family = SURNAMES.get(surname) ?? '';
  return [
    ...Array.from(surname, (_, index) => family.charAt(index)),
    ...Array.from(givenName, (_, index) => givenHanja.charAt(index)),
  ];
}

/** 고른 한자들. 하나라도 비었거나 목록에 없으면 null */
export function chosenHanjaOf(
  { surname, givenName }: NameEntry,
  choice: HanjaChoice,
): HanjaOption[] | null {
  const chosen = Array.from(`${surname}${givenName}`, (reading, index) => {
    const found = nameHanjaOf(reading).find((item) => item.hanja === choice[index]);
    return found === undefined ? null : withMeaning(reading, found);
  }).filter((item) => item !== null);
  return chosen.length === surname.length + givenName.length ? chosen : null;
}

/** 엔진에 넘길 이름 */
export function nameSubjectOf(entry: NameEntry, choice: HanjaChoice): NameSubject {
  const { surname, givenName } = entry;
  const chosen = chosenHanjaOf(entry, choice);
  return {
    surname,
    given: givenName,
    letters:
      chosen === null
        ? null
        : { surname: chosen.slice(0, surname.length), given: chosen.slice(surname.length) },
  };
}
