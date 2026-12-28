/**
 * 자미두수 화면의 재료 (T14.4): 내 사주 결과에서 명반을 세우고(엔진) 화면에 낼 이름표와 문장을 만든다.
 * 표와 카드는 이 화면을 열 때만 받는다.
 */
import {
  palaceOf,
  readZiweiNote,
  readZiweiStar,
  readZiweiTransform,
  ziweiBirthOf,
  ziweiChartOf,
  type CalculationResult,
  type InterpretationMode,
  type PlacedPalace,
  type PlacedStar,
  type ZiweiBureau,
  type ZiweiChart,
  type ZiweiPoint,
  type ZiweiTables,
} from '@yeoksul/engine';
import {
  ZIWEI_TRANSFORMS,
  type Branch,
  type FiveElement,
  type Stem,
  type ZiweiTransform,
} from '@yeoksul/knowledge';
import { getZiweiRows, listZiweiCards } from '@yeoksul/knowledge/ziwei';

import { evidenceCardsOf, type EvidenceCard } from '@/features/saju/interpretation-view';

const TABLES: ZiweiTables = {
  palaces: getZiweiRows('ziwei-palaces'),
  stars: getZiweiRows('ziwei-stars'),
  yearStems: getZiweiRows('ziwei-year-stems'),
  nayin: getZiweiRows('nayin'),
};
const CARDS = listZiweiCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

/** 화면 머리의 안내 */
export const ZIWEI_CAUTION =
  '음력 생일과 태어난 시로 열두 자리에 별을 놓아 보는 옛 방법이에요. 사주와는 다른 방법이라 풀이가 서로 다를 수 있어요. 재미와 참고로 봐 주세요.';

/** 시각을 모를 때의 안내 */
export const ZIWEI_NO_HOUR =
  '자미두수는 태어난 시로 첫 자리를 정해서, 시각을 모르면 볼 수 없어요. 시각을 알게 되면 생년월일을 다시 넣어 주세요.';

/** 오행국의 이름 */
const BUREAU_LABELS: Readonly<Record<FiveElement, string>> = {
  water: '수이국',
  wood: '목삼국',
  metal: '금사국',
  earth: '토오국',
  fire: '화육국',
};

/** 사화의 한 글자 표시 */
export const TRANSFORM_MARKS: Readonly<Record<ZiweiTransform, string>> = {
  nok: '록',
  gwon: '권',
  gwa: '과',
  gi: '기',
};

/** 천간과 지지의 한글 */
const GANJI_READINGS: Readonly<Record<Stem | Branch, string>> = {
  甲: '갑',
  乙: '을',
  丙: '병',
  丁: '정',
  戊: '무',
  己: '기',
  庚: '경',
  辛: '신',
  壬: '임',
  癸: '계',
  子: '자',
  丑: '축',
  寅: '인',
  卯: '묘',
  辰: '진',
  巳: '사',
  午: '오',
  未: '미',
  申: '신',
  酉: '유',
  戌: '술',
  亥: '해',
};

/** 천간이나 지지 한 글자의 한글 */
export function ganjiReading(character: Stem | Branch): string {
  return GANJI_READINGS[character];
}

/** 내 명반. 태어난 시각을 모르면 null */
export function ziweiChartFrom(result: CalculationResult): ZiweiChart | null {
  const birth = ziweiBirthOf(result);
  return birth === null ? null : ziweiChartOf(birth, TABLES);
}

/** '갑자년 음력 윤2월 15일 자시' */
export function ziweiBirthLabel({ birth }: ZiweiChart): string {
  const { lunar, yearStem, yearBranch, hourBranch } = birth;
  const month = `${lunar.isLeapMonth ? '윤' : ''}${String(lunar.month)}월`;
  const year = `${ganjiReading(yearStem)}${ganjiReading(yearBranch)}년`;
  return `${year} 음력 ${month} ${String(lunar.day)}일 ${ganjiReading(hourBranch)}시`;
}

/** 오행국 이름. 전문가 모드는 납음까지 */
export function bureauLabel(bureau: ZiweiBureau, mode: InterpretationMode): string {
  const label = BUREAU_LABELS[bureau.element];
  return mode === 'expert' ? `${label} (${bureau.nayin.hanja})` : label;
}

/** 이름표: 전문가 모드는 한자를 붙인다 */
export function namedLabel(
  item: { readonly korean: string; readonly hanja: string },
  mode: InterpretationMode,
): string {
  return mode === 'expert' ? `${item.korean}(${item.hanja})` : item.korean;
}

/** 해를 나누는 기준과 윤달, 경계 출생 때문에 알려야 할 것들 (FR-ZW-02) */
export function ziweiBirthNotes(result: CalculationResult, { birth }: ZiweiChart): string[] {
  const notes: string[] = [];
  if (result.pillars.year.stem !== birth.yearStem) {
    notes.push(
      '사주는 입춘에, 자미두수는 음력 설에 해가 바뀌는 것으로 봐서 태어난 해가 서로 달라요.',
    );
  }
  if (birth.lunar.isLeapMonth) {
    notes.push(
      '윤달에 태어나서 명궁과 신궁은 옛 책의 말대로 다음 달로 셌어요. 좌보와 우필은 책에 말이 없어 태어난 달로 셌어요.',
    );
  }
  const affected = new Set(result.boundaries.flatMap((item) => [...item.affects]));
  if (affected.has('hour') || affected.has('day')) {
    notes.push('시간 경계 가까이에 태어나서, 시가 달라지면 별자리가 모두 달라질 수 있어요.');
  }
  return notes;
}

/** 궁의 주성들 */
function majorStarsOf(palace: PlacedPalace): PlacedStar[] {
  return palace.stars.filter(({ star }) => star.kind === 'major');
}

/** 명궁 풀이 */
export interface LifeReading {
  readonly majors: readonly ZiweiPoint[];
  /** 명궁에 주성이 없을 때의 안내와 맞은편 자리의 별 이름 */
  readonly empty: { readonly point: ZiweiPoint; readonly opposite: string } | null;
  readonly helpers: readonly ZiweiPoint[];
}

/** 명궁의 별 풀이 (FR-ZW-04) */
export function lifeReadingOf(chart: ZiweiChart, mode: InterpretationMode): LifeReading {
  const life = palaceOf(chart, 'ming');
  const read = ({ star }: PlacedStar) => readZiweiStar(CARDS, star.id, mode);
  const majors = majorStarsOf(life).map(read);
  const opposite = majorStarsOf(palaceOf(chart, 'travel'));
  return {
    majors,
    empty:
      majors.length > 0
        ? null
        : {
            point: readZiweiNote(CARDS, 'empty', mode),
            opposite: opposite.map(({ star }) => namedLabel(star, mode)).join(', '),
          },
    helpers: life.stars.filter(({ star }) => star.kind === 'minor').map(read),
  };
}

/** 사화 한 줄 */
export interface TransformReading {
  readonly point: ZiweiPoint;
  /** '염정 · 부모궁(부모와 윗사람)' */
  readonly place: string;
}

/** 네 가지 변화가 어느 별과 자리에 있는지 (FR-ZW-05) */
export function transformReadingsOf(
  chart: ZiweiChart,
  mode: InterpretationMode,
): TransformReading[] {
  return ZIWEI_TRANSFORMS.flatMap((transform) =>
    chart.palaces.flatMap(({ palace, stars }) =>
      stars
        .filter((item) => item.transform === transform)
        .map(({ star }) => ({
          point: readZiweiTransform(CARDS, transform, mode),
          place: `${namedLabel(star, mode)} · ${palace.korean}(${palace.theme})`,
        })),
    ),
  );
}

/** 신궁의 자리와 뜻 */
export function bodyReadingOf(chart: ZiweiChart, mode: InterpretationMode) {
  const found = chart.palaces.find((item) => item.isBody);
  if (found === undefined) throw new Error('신궁이 없습니다');
  return { palace: found.palace, point: readZiweiNote(CARDS, 'body', mode) };
}

/** 별 하나로 정하지 않는다는 안내 */
export function methodPointOf(mode: InterpretationMode): ZiweiPoint {
  return readZiweiNote(CARDS, 'method', mode);
}

/** 명궁이 아닌 열한 자리 */
export function otherPalacesOf(chart: ZiweiChart): PlacedPalace[] {
  return chart.palaces.filter(({ palace }) => palace.id !== 'ming');
}

/** 한 자리의 별과 핵심 말: '무곡 — 굳센 결단과 재물' */
export function palaceKeywordsOf(palace: PlacedPalace, mode: InterpretationMode): string[] {
  return palace.stars.map(({ star }) => `${namedLabel(star, mode)} — ${star.keyword}`);
}

/** 주성이 있는 자리인지 */
export function hasMajorStar(palace: PlacedPalace): boolean {
  return majorStarsOf(palace).length > 0;
}

/** 화면에 나온 풀이의 근거 카드 */
export function ziweiEvidenceOf(chart: ZiweiChart, mode: InterpretationMode): EvidenceCard[] {
  const life = lifeReadingOf(chart, mode);
  const points = [
    ...life.majors,
    ...(life.empty === null ? [] : [life.empty.point]),
    ...life.helpers,
    ...transformReadingsOf(chart, mode).map(({ point }) => point),
    bodyReadingOf(chart, mode).point,
    methodPointOf(mode),
  ];
  return evidenceCardsOf(
    points.map((point) => point.cardId),
    CARD_BY_ID,
  );
}

/** 명반 그림에서 지지마다의 칸 (4×4의 바깥 열두 칸) */
export const BRANCH_CELLS: Readonly<Record<Branch, string>> = {
  巳: 'col-start-1 row-start-1',
  午: 'col-start-2 row-start-1',
  未: 'col-start-3 row-start-1',
  申: 'col-start-4 row-start-1',
  辰: 'col-start-1 row-start-2',
  酉: 'col-start-4 row-start-2',
  卯: 'col-start-1 row-start-3',
  戌: 'col-start-4 row-start-3',
  寅: 'col-start-1 row-start-4',
  丑: 'col-start-2 row-start-4',
  子: 'col-start-3 row-start-4',
  亥: 'col-start-4 row-start-4',
};
