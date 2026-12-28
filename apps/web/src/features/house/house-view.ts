/**
 * 집 살펴보기 화면의 재료 (T15.3): 물음과 고를 답, 고른 답에 맞는 풀이.
 * 답은 화면의 상태로만 두고 어디에도 남기지 않는다 (FR-HS-05).
 */
import {
  readHouseItem,
  readHouseNote,
  type HousePoint,
  type InterpretationMode,
} from '@yeoksul/engine';
import { HOUSE_NOTES, type HouseItem } from '@yeoksul/knowledge';
import { listHouseCards } from '@yeoksul/knowledge/house';

import { evidenceCardsOf, type EvidenceCard } from '@/features/saju/interpretation-view';

const CARDS = listHouseCards();
const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

/** 화면 머리의 안내 */
export const HOUSE_CAUTION =
  '옛 풍수 책 『택경』이 집의 빈 점과 찬 점으로 꼽은 것을 우리 집에 대 봐요. 재미와 참고로 봐 주세요. 집을 사거나 옮기는 결정은 이것으로 하지 마세요.';

/** 어느 쪽도 아닌 답 */
const NONE = 'none';
/** 물음의 답 하나: 빈 점이나 찬 점, 또는 어느 쪽도 아님 */
export type HouseAnswer = HouseItem | typeof NONE;

/** 물음 하나와 고를 답 */
export interface HouseQuestion {
  readonly id: string;
  readonly text: string;
  readonly choices: readonly { readonly value: HouseAnswer; readonly label: string }[];
}

/** 물음 다섯 (FR-HS-01) */
export const HOUSE_QUESTIONS: readonly HouseQuestion[] = [
  {
    id: 'size',
    text: '함께 사는 사람에 견줘 집 크기는 어떤가요?',
    choices: [
      { value: NONE, label: '알맞아요' },
      { value: 'size-empty', label: '넓어서 남아요' },
      { value: 'size-full', label: '아담해요' },
    ],
  },
  {
    id: 'gate',
    text: '집 안에 견줘 현관이나 대문은 어떤가요?',
    choices: [
      { value: NONE, label: '알맞아요' },
      { value: 'gate-empty', label: '커요' },
      { value: 'gate-full', label: '아담해요' },
    ],
  },
  {
    id: 'wall',
    text: '담이나 벽, 창틀은 온전한가요?',
    choices: [
      { value: NONE, label: '몰라요' },
      { value: 'wall-empty', label: '손볼 곳이 있어요' },
      { value: 'wall-full', label: '온전해요' },
    ],
  },
  {
    id: 'hearth',
    text: '부엌과 물 쓰는 곳은 쓰기 편한가요?',
    choices: [
      { value: NONE, label: '편해요' },
      { value: 'hearth-empty', label: '불편해요' },
    ],
  },
  {
    id: 'yard',
    text: '집채보다 마당이 훨씬 넓은가요? (마당이 없으면 아니요)',
    choices: [
      { value: NONE, label: '아니요' },
      { value: 'yard-empty', label: '훨씬 넓어요' },
    ],
  },
];

/** 물음마다의 답 */
export type HouseAnswers = Readonly<Record<string, HouseAnswer>>;

/** 고른 답의 풀이: 빈 점(손볼 곳)과 찬 점 */
export interface HouseReading {
  readonly empty: readonly HousePoint[];
  readonly full: readonly HousePoint[];
}

/** 답을 풀이로 바꾼다. 물음의 차례를 따른다 (FR-HS-02) */
export function houseReadingOf(answers: HouseAnswers, mode: InterpretationMode): HouseReading {
  const items = HOUSE_QUESTIONS.flatMap(({ id }) => {
    const answer = answers[id];
    return answer === undefined || answer === NONE ? [] : [answer];
  });
  const pointsOf = (ending: string) =>
    items.filter((item) => item.endsWith(ending)).map((item) => readHouseItem(CARDS, item, mode));
  return { empty: pointsOf('-empty'), full: pointsOf('-full') };
}

/** 늘 함께 보이는 안내 둘 (FR-HS-03) */
export function houseNotesOf(mode: InterpretationMode): HousePoint[] {
  return HOUSE_NOTES.map((note) => readHouseNote(CARDS, note, mode));
}

/** 화면에 나온 풀이의 근거 카드 */
export function houseEvidenceOf(points: readonly HousePoint[]): EvidenceCard[] {
  return evidenceCardsOf(
    points.map((point) => point.cardId),
    CARD_BY_ID,
  );
}
