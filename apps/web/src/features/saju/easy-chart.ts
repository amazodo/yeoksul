/**
 * 쉬운 모드의 여덟 글자 (T20.1): 위 글자는 자연에 빗댄 모습('무쇠'), 아래 글자는 띠 동물('말')로 적는다.
 * 칸마다 사주에서 맡는 자리(집안, 일터, 나와 짝, 앞날)를 곁들인다. 한자와 기둥 이름은 전문가 모드의 원국표에 있다.
 */
import {
  PILLAR_POSITIONS,
  type FourPillars,
  type Ganji,
  type PillarPosition,
} from '@yeoksul/engine';
import { getTableRows, type FiveElement } from '@yeoksul/knowledge';
import { getTopicRows } from '@yeoksul/knowledge/topics';

import { chartColumns, elementCounts, type ChartGlyph } from './chart';
import { EASY_PILLAR_LABELS, plainElementName } from './labels';
import { withSubject, withTopic } from './particles';

/** 한 칸: 글자, 읽는 말, 기운 */
export interface EasyGlyph {
  readonly char: string;
  readonly word: string;
  readonly element: FiveElement;
  readonly elementName: string;
}

/** 한 열: 태어난 해·달·날·시. 시각을 모르면 시의 칸은 null */
export interface EasyColumn {
  readonly position: PillarPosition;
  readonly label: string;
  /** 사주에서 맡는 자리 */
  readonly area: string;
  readonly stem: EasyGlyph | null;
  readonly branch: EasyGlyph | null;
}

/** 자리의 뜻 (luck-meetings 표의 궁위를 따른다) */
const AREAS: Readonly<Record<PillarPosition, (owner: string) => string>> = {
  year: () => '집안 어른',
  month: () => '일터·가족',
  day: (owner) => `${owner}·배우자`,
  hour: () => '자녀·앞날',
};

const STEM_WORDS = new Map<string, string>(
  getTopicRows('topic-self-stems').map((row) => [row.stem, row.image]),
);
const BRANCH_WORDS = new Map<string, string>(
  getTableRows('earthly-branches').map((row) => [row.branch, row.animal]),
);

/** 글자 하나를 읽는 말로 (예: '무쇠', '용') */
export function glyphWord(char: string): string {
  return STEM_WORDS.get(char) ?? BRANCH_WORDS.get(char) ?? '';
}

/** 기둥 하나를 읽는 말로 (예: '무쇠·용') */
export function ganjiWords({ stem, branch }: Ganji): string {
  return `${glyphWord(stem)}·${glyphWord(branch)}`;
}

/** 표의 한 칸 */
function easyGlyph(glyph: ChartGlyph | null): EasyGlyph | null {
  if (glyph === null) return null;
  const { char, element } = glyph;
  return { char, word: glyphWord(char), element, elementName: plainElementName(element) };
}

/** 여덟 글자를 읽는 차례(해·달·날·시)로. owner는 사주의 주인을 부르는 말 ('나', '상대') */
export function easyColumnsOf(pillars: FourPillars, owner = '나'): EasyColumn[] {
  const columns = new Map(chartColumns(pillars).map((column) => [column.position, column]));
  return PILLAR_POSITIONS.map((position) => ({
    position,
    label: EASY_PILLAR_LABELS[position],
    area: AREAS[position](owner),
    stem: easyGlyph(columns.get(position)?.stem ?? null),
    branch: easyGlyph(columns.get(position)?.branch ?? null),
  }));
}

/** 다섯 기운의 많고 적음을 한 문장으로 */
export function elementBalanceText(pillars: FourPillars): string {
  const counts = elementCounts(pillars);
  const namesOf = (count: number) =>
    counts.filter((item) => item.count === count).map((item) => plainElementName(item.element));
  const max = Math.max(...counts.map((item) => item.count));
  const [most, missing] = [namesOf(max), namesOf(0)];
  const each = most.length > 1 ? ' 똑같이' : '';
  const lead = `${withSubject(most.join('·'))}${each} ${String(max)}개로 가장 많고`;
  const tail =
    missing.length === 0 ? '빠진 기운은 없어요' : `${withTopic(missing.join('·'))} 하나도 없어요`;
  return `${lead}, ${tail}.`;
}
