/**
 * 집 살펴보기의 물음 (T15.3, T15.5에서 늘림): 방향 다섯과 공간마다의 물음.
 */
import type { HousePlace } from '@yeoksul/engine';
import type { HouseArea, HouseDirection, HouseItem } from '@yeoksul/knowledge';

/** 답하지 않음 */
export const NONE = 'none';
/** 물음의 답 하나: 공간의 점, 또는 답하지 않음 */
export type HouseAnswer = HouseItem | typeof NONE;

/** 물음 하나와 고를 답 */
export interface HouseQuestion {
  readonly id: string;
  readonly text: string;
  readonly choices: readonly { readonly value: HouseItem; readonly label: string }[];
}

/** 방향을 묻는 자리 */
export const PLACE_QUESTIONS: readonly { readonly id: HousePlace; readonly label: string }[] = [
  { id: 'window', label: '거실의 큰 창이 보는 쪽' },
  { id: 'door', label: '현관문이 있는 쪽' },
  { id: 'bedroom', label: '안방(잠자는 방)이 있는 쪽' },
  { id: 'kitchen', label: '부엌이 있는 쪽' },
  { id: 'head', label: '잘 때 머리를 두는 쪽' },
];

/** 고를 수 있는 방향 */
export const DIRECTION_LABELS: Readonly<Record<HouseDirection, string>> = {
  north: '북쪽',
  northeast: '북동쪽',
  east: '동쪽',
  southeast: '남동쪽',
  south: '남쪽',
  southwest: '남서쪽',
  west: '서쪽',
  northwest: '북서쪽',
};

/** 공간의 이름 */
export const AREA_LABELS: Readonly<Record<HouseArea, string>> = {
  entrance: '현관',
  bedroom: '잠자는 방',
  water: '부엌과 화장실',
  living: '거실, 빛과 바람',
  around: '집 둘레',
  shape: '집의 크기와 상태',
};

/** 공간마다의 물음 (FR-HS-01) */
export const AREA_QUESTIONS: Readonly<Record<HouseArea, readonly HouseQuestion[]>> = {
  entrance: [
    {
      id: 'view',
      text: '현관문을 열면 무엇이 먼저 보이나요?',
      choices: [
        { value: 'view-wall', label: '벽이나 중문' },
        { value: 'view-mirror', label: '큰 거울' },
        { value: 'view-window', label: '거실 창' },
        { value: 'view-toilet', label: '화장실 문' },
        { value: 'view-stove', label: '부엌의 불 자리' },
      ],
    },
    {
      id: 'entry',
      text: '현관은 평소에 어떤가요?',
      choices: [
        { value: 'entry-clear', label: '밝고 깨끗해요' },
        { value: 'entry-piled', label: '짐이 쌓여요' },
        { value: 'entry-dark', label: '어두워요' },
      ],
    },
  ],
  bedroom: [
    {
      id: 'bed',
      text: '누웠을 때 방문은 어디에 있나요?',
      choices: [
        { value: 'bed-diagonal', label: '비스듬히 보여요' },
        { value: 'bed-line', label: '발이나 머리와 일직선이에요' },
        { value: 'bed-hidden', label: '안 보여요' },
      ],
    },
    {
      id: 'head-side',
      text: '머리맡에는 무엇이 있나요?',
      choices: [
        { value: 'head-wall', label: '벽' },
        { value: 'head-window', label: '창문' },
        { value: 'head-toilet', label: '화장실 쪽 벽' },
      ],
    },
    {
      id: 'mirror',
      text: '누운 모습이 거울에 비치나요?',
      choices: [
        { value: 'mirror-hidden', label: '안 비쳐요' },
        { value: 'mirror-shown', label: '비쳐요' },
      ],
    },
  ],
  water: [
    {
      id: 'stove',
      text: '가스레인지와 개수대 사이는 어떤가요?',
      choices: [
        { value: 'stove-apart', label: '떨어져 있어요' },
        { value: 'stove-touch', label: '바로 붙어 있어요' },
      ],
    },
    {
      id: 'hearth',
      text: '부엌은 쓰기 편한가요?',
      choices: [
        { value: 'hearth-full', label: '편해요' },
        { value: 'hearth-empty', label: '불편해요' },
      ],
    },
    {
      id: 'bath-place',
      text: '화장실은 어디에 있나요?',
      choices: [
        { value: 'bath-side', label: '집 가장자리' },
        { value: 'bath-center', label: '집 한가운데' },
      ],
    },
    {
      id: 'bath',
      text: '화장실 물기는 잘 마르나요?',
      choices: [
        { value: 'bath-dry', label: '잘 말라요' },
        { value: 'bath-damp', label: '습하고 냄새나요' },
      ],
    },
  ],
  living: [
    {
      id: 'light',
      text: '낮에 햇볕이 드나요?',
      choices: [
        { value: 'light-bright', label: '잘 들어요' },
        { value: 'light-dim', label: '낮에도 어두워요' },
      ],
    },
    {
      id: 'air',
      text: '바람은 잘 통하나요?',
      choices: [
        { value: 'air-through', label: '잘 통해요' },
        { value: 'air-stuffy', label: '답답해요' },
      ],
    },
    {
      id: 'sofa',
      text: '소파나 앉는 자리 뒤에는 무엇이 있나요?',
      choices: [
        { value: 'sofa-wall', label: '벽' },
        { value: 'sofa-open', label: '창이나 통로' },
      ],
    },
    {
      id: 'room',
      text: '거실에 빈자리가 있나요?',
      choices: [
        { value: 'room-space', label: '넉넉해요' },
        { value: 'room-full', label: '물건이 가득해요' },
      ],
    },
  ],
  around: [
    {
      id: 'front',
      text: '거실 창 앞은 어떤가요?',
      choices: [
        { value: 'front-open', label: '트여 있어요' },
        { value: 'front-blocked', label: '건물에 막혀요' },
        { value: 'front-corner', label: '건물 모서리가 보여요' },
      ],
    },
    {
      id: 'back',
      text: '집 뒤에는 무엇이 있나요?',
      choices: [
        { value: 'back-firm', label: '산이나 건물' },
        { value: 'back-empty', label: '휑해요' },
      ],
    },
    {
      id: 'road',
      text: '집 앞의 길은 어떤가요?',
      choices: [
        { value: 'road-wrap', label: '집을 감싸고 돌아요' },
        { value: 'road-straight', label: '집으로 곧장 와요' },
        { value: 'road-noisy', label: '큰길이라 시끄러워요' },
      ],
    },
  ],
  shape: [
    {
      id: 'size',
      text: '함께 사는 사람에 견줘 집 크기는 어떤가요?',
      choices: [
        { value: 'size-full', label: '아담해요' },
        { value: 'size-empty', label: '넓어서 남아요' },
      ],
    },
    {
      id: 'gate',
      text: '집 안에 견줘 현관은 어떤가요?',
      choices: [
        { value: 'gate-full', label: '아담해요' },
        { value: 'gate-empty', label: '커요' },
      ],
    },
    {
      id: 'wall',
      text: '벽과 창틀은 온전한가요?',
      choices: [
        { value: 'wall-full', label: '온전해요' },
        { value: 'wall-empty', label: '손볼 곳이 있어요' },
      ],
    },
    {
      id: 'yard',
      text: '마당이 집채보다 훨씬 넓은가요?',
      choices: [{ value: 'yard-empty', label: '훨씬 넓어요' }],
    },
  ],
};
