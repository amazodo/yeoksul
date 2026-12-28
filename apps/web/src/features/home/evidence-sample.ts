/**
 * 첫 화면의 근거 보기 예시 (T16.1): 정해 둔 예시 사주를 실제로 계산해 성격 풀이와 그 근거를 뽑는다.
 * 서버에서 페이지를 만들 때만 돌아 첫 JS에 들어가지 않는다.
 */
import { calculateSaju, type BirthInput } from '@yeoksul/engine';

import { chartColumns, type ChartColumn } from '@/features/saju/chart';
import { evidenceCardsOf, interpretationOf } from '@/features/saju/interpretation-view';

/** 예시 사주 (시험의 대표 사례와 같다) */
const SAMPLE_INPUT: BirthInput = {
  date: { calendar: 'solar', year: 1990, month: 5, day: 15 },
  time: { known: true, hour: 14, minute: 30 },
  sex: 'female',
  place: { region: 'KR', name: '서울특별시 종로구', longitude: 126.981642 },
};

/** 예시 설명 */
export const SAMPLE_CAPTION = '예시로 세운 사주예요. 1990년 5월 15일 14시 30분, 서울 종로구.';

/** 성격 풀이는 때를 타지 않는다. 함께 계산되는 올해 운에만 쓰는 고정 시각 */
const FIXED_NOW = { epochMilliseconds: Date.parse('2026-01-01T00:00:00Z') };

/** 예시 근거의 책과 옮긴 뜻. 원문은 카드에 있는 그대로다 (evidence-sample.test.ts가 견준다) */
export const SAMPLE_SOURCE = {
  sourceId: 'DV-D29',
  book: '『삼명통회』 권1 「논오행」',
  original: '金者其性義',
  meaning: '쇠는 그 성질이 의로움이다.',
} as const;

/** 화면에 쓰는 예시 */
export interface EvidenceSample {
  readonly columns: readonly ChartColumn[];
  readonly sentences: readonly string[];
  /** 근거 카드의 출처 글 */
  readonly citations: readonly string[];
}

/** 예시 사주의 여덟 글자와 성격 풀이 */
export function evidenceSample(): EvidenceSample {
  const outcome = calculateSaju(SAMPLE_INPUT);
  if (!outcome.ok) throw new Error(`예시 사주를 세우지 못했습니다: ${outcome.error.code}`);
  const { result } = outcome;
  const topic = interpretationOf(SAMPLE_INPUT, result, FIXED_NOW, 'easy').find(
    (item) => item.topic === 'personality',
  );
  const sentences = topic?.sentences ?? [];
  return {
    columns: chartColumns(result.pillars),
    sentences: sentences.map((sentence) => sentence.text),
    citations: evidenceCardsOf(sentences.flatMap((sentence) => sentence.cardIds)).map(
      (card) => card.citations,
    ),
  };
}
