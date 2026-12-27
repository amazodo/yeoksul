/**
 * 쉬운 모드 풀이 문단의 낱말 풀이 (T8.5 RV-027·054): 문단 글에 나온 용어를 용어집 항목으로 잇는다.
 * 카드 쉬운 문장에서 그 뜻으로만 쓰이는 낱말만 둔다 ('세운'은 '공을 세운다'로도 쓰여 뺀다).
 */
import type { GlossaryEntry } from '@yeoksul/knowledge';

import { glossaryEntry } from './glossary';

/** 문단에서 찾을 낱말과 용어집 ID */
const PARAGRAPH_WORDS: readonly (readonly [string, string])[] = [
  ['일간', 'ilgan'],
  ['일지', 'ilji'],
  ['원국', 'wonguk'],
  ['오행', 'ohaeng'],
  ['격국', 'gyeokguk'],
  ['대운', 'daeun'],
  ['비겁', 'bigeop'],
  ['식상', 'siksang'],
  ['재성', 'jaeseong'],
  ['관성', 'gwanseong'],
  ['관살', 'gwanseong'],
  ['인성', 'inseong'],
  ['인수', 'inseong'],
  ['겁재', 'geopjae'],
  ['식신', 'siksin'],
  ['상관', 'sanggwan'],
  ['정관', 'jeonggwan'],
  ['편관', 'pyeongwan'],
  ['양인', 'yangin'],
  ['용신', 'yongsin'],
  ['희신', 'huisin'],
  ['충(', 'chung'],
];

/** 문단 글에 나온 용어집 항목 (처음 나온 순서, 같은 항목은 한 번) */
export function paragraphTermsOf(text: string): GlossaryEntry[] {
  const found = PARAGRAPH_WORDS.map(([word, id]) => ({ id, at: text.indexOf(word) }))
    .filter((item) => item.at >= 0)
    .sort((a, b) => a.at - b.at);
  const ids = [...new Set(found.map((item) => item.id))];
  return ids.map(glossaryEntry);
}
