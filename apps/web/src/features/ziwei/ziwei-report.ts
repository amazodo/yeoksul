/**
 * 자미두수의 종합 풀이 (T14.5, FR-ZW-08): 점수, 힘이 되는 것과 살필 것, 재물·일·바깥 활동의 흐름, 참고 칸.
 * 근거와 단서는 모두 참고에만 적는다.
 */
import {
  HARSH_ZIWEI_STARS,
  HELPFUL_ZIWEI_STARS,
  palaceOf,
  readZiweiNote,
  scoreZiwei,
  ZIWEI_WEIGHTS,
  type FortuneGrade,
  type FortuneScore,
  type PlacedPalace,
  type ZiweiChart,
  type ZiweiScorePart,
} from '@yeoksul/engine';
import type { ZiweiPalace, ZiweiStar, ZiweiTransform } from '@yeoksul/knowledge';
import { getZiweiRows, listZiweiCards } from '@yeoksul/knowledge/ziwei';

import type { ViewMode } from '@/stores/view-mode-store';

import {
  referenceCardsOf,
  type ReferenceContent,
  type ReferenceNote,
} from '@/features/fortune/reference-view';
import { withSubject } from '@/features/saju/particles';

import {
  bodyReadingOf,
  lifeReadingOf,
  starLabelOf,
  transformReadingsOf,
  ZIWEI_LIGHTS,
} from './ziwei-view';

const CARDS = listZiweiCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));
const STAR_BY_ID = new Map(getZiweiRows('ziwei-stars').map((row) => [row.id, row]));
const PALACE_BY_ID = new Map(getZiweiRows('ziwei-palaces').map((row) => [row.id, row]));

/** 등급마다의 한 줄 풀이 */
export const ZIWEI_SUMMARIES: Readonly<Record<FortuneGrade, string>> = {
  great:
    '나와 재물, 일, 바깥 활동의 자리에 돕는 별이 가득해요. 혼자 애쓰기보다 곁의 도움을 잘 쓰면 힘이 크게 살아나요.',
  good: '중요한 자리에 돕는 별이 더 많아요. 잘하는 일을 꾸준히 밀고 가기 좋은 바탕이에요.',
  even: '돕는 별과 거친 별이 고루 섞여 있어요. 강한 자리는 살리고 거친 자리는 천천히 가면 균형이 맞아요.',
  bad: '거친 별이 중요한 자리에 더 놓였어요. 힘은 센데 부딪치기 쉬운 모양이라 속도를 늦출수록 편해져요.',
  terrible:
    '중요한 자리에 거친 별이 몰려 있어요. 타고난 추진력이 큰 만큼, 큰 결정은 한 번 더 살피고 나눠서 하는 편이 좋아요.',
};

/** 돕는 별과 거친 별, 네 변화가 그 자리에서 하는 일 */
const STAR_EFFECTS: Partial<Record<ZiweiStar, string>> = {
  munchang: '배우고 정리하는 힘을 보태요',
  mungok: '글재주와 말재주를 보태요',
  jwabo: '너그럽게 돕는 사람이 곁에 있어요',
  ubil: '뒤에서 챙겨 주는 도움이 있어요',
  nokjon: '모으고 지키는 힘을 줘요',
  cheonma: '부지런히 움직일수록 길이 열려요',
  gyeongyang: '밀어붙이는 힘이 세서 부딪치기 쉬워요',
  tara: '속으로 끙끙 앓으며 늦어지기 쉬워요',
  jigeop: '애써 모은 것이 새기 쉬워요',
  cheongong: '생각은 큰데 손에 잡히는 것이 비기 쉬워요',
  cheongoe: '앞에서 끌어 주는 어른을 만나기 쉬워요',
  cheonwol: '뒤에서 밀어 주는 사람이 있어요',
  hwaseong: '불같이 서두르다 식기 쉬워요',
  yeongseong: '속에 쌓인 것이 갑자기 터지기 쉬워요',
};
const TRANSFORM_EFFECTS: Readonly<Record<ViewMode, Readonly<Record<ZiweiTransform, string>>>> = {
  easy: {
    nok: '태어난 해의 복이 더해져요',
    gwon: '태어난 해의 힘이 실려 스스로 쥐고 결정하는 일이 많아요',
    gwa: '태어난 해의 빛이 더해져 이름과 글이 빛나요',
    gi: '태어난 해의 걱정이 붙어 마음이 자꾸 쓰여요',
  },
  expert: {
    nok: '화록이 붙어 복이 더해져요',
    gwon: '화권이 붙어 스스로 쥐고 결정하는 힘이 커져요',
    gwa: '화과가 붙어 이름과 글이 빛나요',
    gi: '화기가 붙어 마음이 자꾸 쓰여요',
  },
};

/** 자리의 쉬운 이름 */
function themeOf(palace: ZiweiPalace): string {
  return PALACE_BY_ID.get(palace)?.theme ?? palace;
}

/** 별의 이름 */
function starName(star: ZiweiStar): string {
  return STAR_BY_ID.get(star)?.korean ?? star;
}

/** 모드에 맞게 부르는 별의 이름 */
function starWord(star: ZiweiStar, mode: ViewMode): string {
  const row = STAR_BY_ID.get(star);
  return row === undefined ? star : starLabelOf(row, mode);
}

/** 까닭 하나의 풀이 */
export function ziweiEffectOf(
  { star, transform, light }: Pick<ZiweiScorePart, 'star' | 'transform' | 'light'>,
  mode: ViewMode,
): string {
  const name = starWord(star, mode);
  if (light !== null) {
    return `${withSubject(name)} ${light === 'bright' ? '밝은' : '그늘진'} 자리에 놓였어요`;
  }
  if (transform !== null) return `${name}에 ${TRANSFORM_EFFECTS[mode][transform]}`;
  return `${withSubject(name)} 놓여 ${STAR_EFFECTS[star] ?? ''}`;
}

/** 힘이 되는 것이나 살필 것 하나 */
export interface ZiweiFactor {
  readonly theme: string;
  readonly text: string;
}

/** 풀이할 세 자리의 흐름 */
export interface ZiweiArea {
  readonly id: ZiweiPalace;
  readonly title: string;
  readonly text: string;
}

/** 종합 풀이 */
export interface ZiweiReport {
  readonly result: FortuneScore;
  readonly parts: readonly ZiweiScorePart[];
  readonly good: readonly ZiweiFactor[];
  readonly care: readonly ZiweiFactor[];
  readonly areas: readonly ZiweiArea[];
}

/** 자리마다의 제목과 마무리 말 */
const AREA_WORDS = {
  wealth: {
    title: '재물',
    good: '들어온 것을 지키고 키우는 쪽에 힘을 쓰면 좋아요.',
    care: '큰돈이 오가는 일은 적어 두고 한 번 더 살펴보세요.',
    even: '크게 벌이기보다 꾸준히 쌓는 쪽이 어울려요.',
  },
  career: {
    title: '일',
    good: '맡은 일을 넓혀 가기 좋은 자리예요.',
    care: '일을 혼자 떠안지 말고 처음부터 나눠서 가세요.',
    even: '잘하는 한 가지를 깊게 파는 쪽이 어울려요.',
  },
  travel: {
    title: '바깥 활동과 사람',
    good: '밖으로 나가 사람을 만날수록 기회가 늘어요.',
    care: '낯선 자리에서는 약속을 서두르지 않는 편이 좋아요.',
    even: '아는 사람과의 인연을 오래 이어 가는 쪽이 어울려요.',
  },
} as const;
const AREA_IDS = ['wealth', 'career', 'travel'] as const;

/** 자리에 놓인 큰 별의 풀이 */
function majorTextOf({ stars }: PlacedPalace, mode: ViewMode): string {
  const majors = stars.filter(({ star }) => star.kind === 'major');
  if (majors.length === 0) {
    return '큰 별이 없어서 둘레의 분위기를 많이 따라가요.';
  }
  const words = majors.map(({ star }) => star.keyword).join(', ');
  if (mode === 'easy') return `${withSubject(words)} 힘이 되는 자리예요.`;
  const names = majors.map(({ star }) => star.korean).join('·');
  return `${withSubject(names)} 놓인 자리예요. ${words} 쪽으로 힘을 써요.`;
}

/** 한 자리의 흐름: 큰 별, 곁의 별과 변화, 마무리 말 */
function areaOf(
  chart: ZiweiChart,
  parts: readonly ZiweiScorePart[],
  id: (typeof AREA_IDS)[number],
  mode: ViewMode,
): ZiweiArea {
  const words = AREA_WORDS[id];
  const mine = parts.filter((part) => part.palace === id);
  const sum = mine.reduce((total, part) => total + part.points, 0);
  const closing = sum > 0 ? words.good : sum < 0 ? words.care : words.even;
  const effects = mine.map((part) => `${ziweiEffectOf(part, mode)}.`);
  const text = [majorTextOf(palaceOf(chart, id), mode), ...effects, closing].join(' ');
  return { id, title: words.title, text };
}

/** 명반의 종합 풀이 */
export function ziweiReportOf(chart: ZiweiChart, mode: ViewMode): ZiweiReport {
  const { result, parts } = scoreZiwei(chart, ZIWEI_LIGHTS);
  const factorsOf = (sign: number) =>
    parts
      .filter((part) => Math.sign(part.points) === sign)
      .map((part) => ({ theme: themeOf(part.palace), text: `${ziweiEffectOf(part, mode)}.` }));
  return {
    result,
    parts,
    good: factorsOf(1),
    care: factorsOf(-1),
    areas: AREA_IDS.map((id) => areaOf(chart, parts, id, mode)),
  };
}

/** 점수의 단서 */
const SCORE_BASIS =
  '자미두수의 옛 책에는 점수가 없어요. 점수는 이 서비스가 정한 기준이에요. 60점에서 시작해 나(명궁), 재물(재백궁), 일(관록궁), 바깥 활동(천이궁)의 네 자리에 놓인 별을 세요.';

/** 별 이름들을 이은 것 */
function starNames(stars: readonly ZiweiStar[]): string {
  return stars.map(starName).join('·');
}

/** 점수를 셈한 내역 */
function scorePartsOf(parts: readonly ZiweiScorePart[]): string[] {
  const { life, other, light: lightPoints } = ZIWEI_WEIGHTS;
  const lines = parts.map(({ palace, star, transform, light, points }) => {
    const own = light === null ? starName(star) : `${starName(star)}의 ${LIGHT_NAMES[light]}`;
    const name = transform === null ? own : TRANSFORM_NAMES[transform];
    const sign = points > 0 ? '+' : '-';
    return `${themeOf(palace)} — ${name}: ${sign}${String(Math.abs(points))}점`;
  });
  return [
    `더하는 것: ${starNames(HELPFUL_ZIWEI_STARS)}과 화록·화권·화과. 명궁은 ${String(life)}점, 나머지는 ${String(other)}점`,
    `빼는 것: ${starNames(HARSH_ZIWEI_STARS)}과 화기. 점수의 크기는 같아요`,
    `명궁의 큰 별이 밝은 자리면 ${String(lightPoints)}점을 더하고, 그늘진 자리면 그만큼 빼요`,
    ...lines,
  ];
}
const LIGHT_NAMES = { bright: '밝기', dim: '그늘' } as const;
const TRANSFORM_NAMES: Readonly<Record<ZiweiTransform, string>> = {
  nok: '화록',
  gwon: '화권',
  gwa: '화과',
  gi: '화기',
};

/** 이 방법을 읽을 때 알아 둘 것 (FR-ZW-07) */
const METHOD_NOTES: readonly ReferenceNote[] = [
  {
    title: '네 자리를 함께 보는 까닭',
    text: '명궁과 재백궁·관록궁·천이궁을 묶어 보는 것은 자미두수에서 널리 쓰는 읽는 법(삼방사정)이에요. 세 자리의 풀이 문장은 그 자리에 놓인 별의 뜻을 이 서비스가 이어서 쓴 것이에요.',
  },
  {
    title: '넣은 별과 뺀 별',
    text: '『자미두수전서』에서 놓는 법을 확인한 별 스물여덟을 썼어요. 천괴·천월은 책의 한 글자가 잘못 적힌 것으로 보고 다른 책을 따랐어요. 그 밖의 작은 별들은 넣지 않았어요.',
  },
  {
    title: '열 해마다의 운을 세는 법',
    text: '첫 열 해가 시작하는 나이는 오행국의 수이고, 명궁에서 시작해요. 책의 노래는 그다음 궁에서 시작한다고도 적었지만 지금 널리 쓰는 법을 따랐어요. 나이는 태어난 해를 한 살로 세요.',
  },
  {
    title: '다른 앱과 다를 수 있는 곳',
    text: '윤달에 태어난 사람의 명궁과 좌보·우필, 임년에 태어난 사람의 화과는 책과 앱마다 세는 법이 달라요. 한국과 중국의 음력이 다른 날도 있어요.',
  },
  {
    title: '옮기지 않은 말',
    text: '옛 책에는 수명, 병, 가난, 배우자의 흠을 정해 말하는 대목이 많아요. 그런 말은 옮기지 않았어요.',
  },
];

/** 큰 별이 없을 때의 단서 */
const EMPTY_NOTE: ReferenceNote = {
  title: '맞은편 별을 빌려 읽는 법',
  text: '요즘 널리 쓰는 방법이지만, 읽은 옛 책에서 그렇게 하라는 대목은 찾지 못했어요.',
};

/** 맨 아래 참고 칸 (FR-ZW-06) */
export function ziweiReferenceOf(chart: ZiweiChart, report: ZiweiReport): ReferenceContent {
  const life = lifeReadingOf(chart, 'expert');
  const method = readZiweiNote(CARDS, 'method', 'easy');
  const points = [
    ...life.majors,
    ...(life.empty === null ? [] : [life.empty.point]),
    ...life.helpers,
    ...transformReadingsOf(chart, 'easy').map(({ point }) => point),
    bodyReadingOf(chart, 'expert').point,
    method,
  ];
  return {
    basis: SCORE_BASIS,
    parts: scorePartsOf(report.parts),
    notes: [
      { title: method.title, text: method.text },
      ...(life.empty === null ? [] : [EMPTY_NOTE]),
      ...METHOD_NOTES,
    ],
    cards: referenceCardsOf(
      points.map((point) => point.cardId),
      CARD_BY_ID,
    ),
  };
}
