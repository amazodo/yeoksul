/**
 * 집 살펴보기 화면의 재료 (T15.3, T15.5에서 다시 씀): 고른 답을 종합 풀이로 바꾼다.
 * 본문에는 풀이만 내고 근거와 셈법은 참고로 모은다. 답은 화면의 상태로만 두고 어디에도 남기지 않는다 (FR-HS-05).
 */
import {
  birthGuaOf,
  directionRowOf,
  HOUSE_CARE_CEILING,
  HOUSE_GOOD_FLOOR,
  HOUSE_ITEM_SCORES,
  houseFindingsOf,
  houseScoreOf,
  houseStarOf,
  readHouseNote,
  yearPillarOf,
  type CalculationResult,
  type FortuneGrade,
  type FortuneScore,
  type HouseFinding,
  type HousePlace,
  type Sex,
} from '@yeoksul/engine';
import {
  HOUSE_AREAS,
  HOUSE_DIRECTIONS,
  HOUSE_NOTES,
  type HouseDirection,
} from '@yeoksul/knowledge';
import { listHouseCards } from '@yeoksul/knowledge/house';

import { referenceCardsOf, type ReferenceContent } from '@/features/fortune/reference-view';

import { houseBuildingOf } from './house-history';
import { AREA_LABELS, AREA_QUESTIONS, NONE, type HouseAnswer } from './house-questions';
import { HOUSE_TABLES as TABLES } from './house-tables';

const CARDS = listHouseCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

/** 화면 머리의 안내 */
export const HOUSE_CAUTION =
  '집의 방향과 자리, 빛과 바람을 풍수의 눈으로 함께 살펴봐요. 아는 것만 골라도 돼요. 재미와 참고로 봐 주시고, 집을 사거나 옮기는 결정은 이것으로 하지 마세요.';

/** 방향 재는 법 */
export const MEASURE_NOTE =
  '휴대폰의 나침반 앱을 켜고 집 한가운데에 서서 재면 돼요. 쇠붙이와 가전제품에서 한 걸음 떨어져서 재 주세요.';

/** 함께 볼 사람 */
export interface HousePerson {
  readonly year: number;
  readonly sex: Sex;
}

/** 화면에서 고른 것 모두 */
export interface HouseForm {
  readonly places: Readonly<Partial<Record<HousePlace, HouseDirection>>>;
  readonly answers: Readonly<Record<string, HouseAnswer>>;
  readonly person: HousePerson | null;
  /** 전에 살던 집이 있는 쪽 (T15.4) */
  readonly from: HouseDirection | null;
  /** 지은 때: 스무 해마다 바뀌는 운이 시작한 해 (T15.4) */
  readonly builtFrom: number | null;
  /** 집 앞이 보는 나침반 숫자. 넣은 글자 그대로 둔다 (T15.4) */
  readonly degree: string;
}

export const EMPTY_HOUSE_FORM: HouseForm = {
  places: {},
  answers: {},
  person: null,
  from: null,
  builtFrom: null,
  degree: '',
};

/** 자리 하나의 방향을 바꾼다. 방향이 없으면 그 자리를 뺀다 */
export function withPlace(
  places: HouseForm['places'],
  id: HousePlace,
  direction: HouseDirection | undefined,
): HouseForm['places'] {
  const rest = Object.fromEntries(Object.entries(places).filter(([place]) => place !== id));
  return direction === undefined ? rest : { ...rest, [id]: direction };
}

/** 종합 풀이의 첫 문장 */
const HOUSE_SUMMARIES: Readonly<Record<FortuneGrade, string>> = {
  great: '기운이 잘 들고 잘 머무는 집이에요. 지금 모습을 지키는 것이 가장 좋은 풍수예요.',
  good: '바탕이 좋은 집이에요. 아쉬운 자리 한두 곳만 손보면 훨씬 편안해져요.',
  even: '좋은 점과 아쉬운 점이 고르게 섞인 집이에요. 가장 흔한 집의 모습이고, 손보는 만큼 티가 나요.',
  bad: '조금 지쳐 있는 집이에요. 큰 공사보다 빛과 바람, 정리부터 챙기면 금세 달라져요.',
  terrible:
    '돌봄이 필요한 집이에요. 겁먹을 일은 아니에요. 아래에서 하나만 골라 이번 주에 해 보세요.',
};

/** 종합에 꼽는 좋은 점과 손볼 점의 수 */
const SUMMARY_COUNT = 3;

/** 풀이 묶음 하나 (방향, 사람, 공간마다) */
export interface HouseSection {
  readonly id: HouseFinding['area'];
  readonly title: string;
  readonly findings: readonly HouseFinding[];
}

/** 나에게 맞는 방향 한 줄 */
export interface PersonDirection {
  readonly star: string;
  readonly direction: string;
  readonly use: string;
  readonly isGood: boolean;
}

/** 집의 종합 풀이 */
export interface HouseReport {
  readonly score: FortuneScore | null;
  readonly summary: string | null;
  readonly strengths: readonly HouseFinding[];
  readonly todos: readonly HouseFinding[];
  readonly sections: readonly HouseSection[];
}

const SECTION_TITLES: Readonly<Record<HouseFinding['area'], string>> = {
  direction: '방향 풀이',
  moved: '이사 온 길로 본 집',
  stars: '지은 때로 본 집',
  person: '나와 집',
  ...AREA_LABELS,
};

/** 고른 답을 엔진에 넘길 모양으로. 물음의 차례를 따른다 */
function itemsOf(answers: HouseForm['answers']) {
  return HOUSE_AREAS.flatMap((area) => AREA_QUESTIONS[area]).flatMap(({ id }) => {
    const answer = answers[id];
    return answer === undefined || answer === NONE ? [] : [answer];
  });
}

/** 고른 답의 풀이 모두. 올해(입춘에 바뀌는 해)를 모르면 지은 때의 풀이는 뺀다 */
function findingsOf(form: HouseForm, thisYear: number | null): HouseFinding[] {
  const { places, answers, person, from } = form;
  const building = houseBuildingOf(form, thisYear);
  return houseFindingsOf(
    { places, items: itemsOf(answers), person, from, building },
    { tables: TABLES, cards: CARDS },
  );
}

/** 종합 풀이 (FR-HS-08) */
export function houseReportOf(form: HouseForm, thisYear: number | null = null): HouseReport {
  const findings = findingsOf(form, thisYear);
  const score = houseScoreOf(findings);
  const ordered = [...findings].sort((a, b) => b.score * b.weight - a.score * a.weight);
  const areas = ['direction', 'moved', 'stars', 'person', ...HOUSE_AREAS] as const;
  return {
    score,
    summary: score === null ? null : HOUSE_SUMMARIES[score.grade],
    strengths: ordered.filter((item) => item.score >= HOUSE_GOOD_FLOOR).slice(0, SUMMARY_COUNT),
    todos: [...findings]
      .filter((item) => item.score < HOUSE_CARE_CEILING && item.tip !== null)
      .sort((a, b) => a.score - b.score)
      .slice(0, SUMMARY_COUNT),
    sections: areas.flatMap((id) => {
      const own = findings.filter((item) => item.area === id);
      return own.length === 0 ? [] : [{ id, title: SECTION_TITLES[id], findings: own }];
    }),
  };
}

/** 나의 괘 이름과 풀이 */
export function personIntroOf({ year, sex }: HousePerson): string {
  return directionRowOf(birthGuaOf(year, sex), TABLES).person;
}

/** 나에게 맞는 네 방향과 덜 맞는 네 방향, 좋은 차례 (FR-HS-07) */
export function personDirectionsOf({ year, sex }: HousePerson): PersonDirection[] {
  const gua = birthGuaOf(year, sex);
  return TABLES.stars.flatMap((star) =>
    HOUSE_DIRECTIONS.filter((id) => houseStarOf(gua, id, TABLES).id === star.id).map((id) => ({
      star: star.meaning,
      direction: `${directionRowOf(id, TABLES).korean}쪽`,
      use: star.use,
      isGood: star.score >= HOUSE_GOOD_FLOOR,
    })),
  );
}

/** 사주 결과에서 함께 볼 사람을 얻는다. 해는 입춘에 바뀌는 사주의 해다 */
export function personFrom(result: CalculationResult, sex: Sex): HousePerson | null {
  const { stem, branch } = result.pillars.year;
  const { year } = result.dayDate;
  const found = [year, year - 1, year + 1].find((item) => {
    const pillar = yearPillarOf(item);
    return pillar.stem === stem && pillar.branch === branch;
  });
  return found === undefined ? null : { year: found, sex };
}

/** 점수의 단서 */
const SCORE_BASIS =
  '풍수 책과 자료에는 점수가 없어요. 고른 답마다 좋고 아쉬움을 점수로 바꾸고 평균을 낸 셈법은 이 서비스가 정한 기준이에요.';

/** 점수를 셈한 내역 */
function scorePartsOf(findings: readonly HouseFinding[]): string[] {
  const { good, care } = HOUSE_ITEM_SCORES;
  return [
    `공간마다의 답은 좋은 점 ${String(good)}점, 손볼 점 ${String(care)}점으로 세요. 방향과 사람의 풀이는 두 배로 세요.`,
    ...findings
      .filter((item) => item.weight > 0)
      .map(({ title, score }) => `${title}: ${String(score)}점`),
  ];
}

/** 맨 아래 참고 칸 (FR-HS-04) */
export function houseReferenceOf(
  form: HouseForm,
  thisYear: number | null = null,
): ReferenceContent {
  const findings = findingsOf(form, thisYear);
  const hasScore = houseScoreOf(findings) !== null;
  const notes = HOUSE_NOTES.map((note) => readHouseNote(CARDS, note));
  return {
    basis: hasScore ? SCORE_BASIS : null,
    parts: hasScore ? scorePartsOf(findings) : [],
    notes: [
      {
        title: '이렇게 써 주세요',
        text: '집을 사거나 옮기는 결정은 이것으로 하지 마세요. 고른 답은 이 기기에서만 쓰고 저장하지 않아요.',
      },
      ...notes.map(({ title, text }) => ({ title, text })),
    ],
    cards: referenceCardsOf(
      [...findings.map((item) => item.id), ...notes.map((note) => note.cardId)],
      CARD_BY_ID,
    ),
  };
}
