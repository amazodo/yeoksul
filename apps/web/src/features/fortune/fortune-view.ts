/**
 * 점수 칸의 이름과 문장 (T12.5). 다섯 분야(주역 점·날 고르기·자미두수·집·이름)가 함께 쓴다. 궁합에는 쓰지 않는다.
 * 점수는 옛 책에 없는 것이라, 점수를 보이는 곳은 바로 아래에 이 서비스가 정한 기준이라고 적는다.
 */
import type { FortuneGrade } from '@yeoksul/engine';

import { FEATURES } from '@/lib/feature-flags';

/** 등급의 이름 */
export const GRADE_LABELS: Readonly<Record<FortuneGrade, string>> = {
  great: '대길',
  good: '길',
  even: '보통',
  bad: '흉',
  terrible: '대흉',
};

/** 등급을 읽는 법. 겁주지 않는다 */
export const GRADE_NOTES: Readonly<Record<FortuneGrade, string>> = {
  great: '좋다고 본 까닭이 아주 많아요. 들뜨지 말고 좋은 점을 잘 살려 보세요.',
  good: '좋다고 본 까닭이 더 많아요.',
  even: '좋다고 본 까닭과 조심할 까닭이 비슷하거나, 뚜렷한 까닭이 없어요.',
  bad: '조심할 까닭이 더 많아요. 나쁜 일이 생긴다는 뜻이 아니라 살필 점이 있다는 말이에요.',
  terrible:
    '조심할 까닭이 아주 많아요. 나쁜 일이 생긴다는 뜻이 아니에요. 서두르지 말고 하나씩 살피라는 말로 읽어 주세요.',
};

/** 점수의 눈금 설명 */
export const GRADE_SCALE_NOTE =
  '90점부터 대길, 70점부터 길, 50점부터 보통, 30점부터 흉, 그 아래는 대흉으로 불러요.';

/** 점수 바로 아래의 단서. 셈법을 적은 참고는 근거를 보일 때만 있다 (T17.1) */
export const SCORE_CLUE = FEATURES.evidence
  ? '※ 점수는 이 서비스가 정한 기준이에요. 셈법은 맨 아래 참고에 있어요.'
  : '※ 점수는 이 서비스가 정한 기준이에요.';
