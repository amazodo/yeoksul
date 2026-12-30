/** 첫 화면의 근거 보기 예시가 실제 풀이와 같은지 (T16.1) */
import { describe, expect, it } from 'vitest';

import { easyColumnsOf } from '@/features/saju/easy-chart';

import { evidenceSample, SAMPLE_SOURCE } from './evidence-sample';

describe('근거 보기 예시', () => {
  it('여덟 글자와 성격 풀이가 나온다', () => {
    const { pillars, sentences } = evidenceSample();
    expect(easyColumnsOf(pillars).map(({ stem, branch }) => [stem?.word, branch?.word])).toEqual([
      ['무쇠', '말'],
      ['보석', '뱀'],
      ['무쇠', '용'],
      ['봄비', '양'],
    ]);
    expect(sentences).toHaveLength(2);
    expect(sentences[0]).toContain('쇠의 기운');
  });

  it('화면에 적은 원문이 그 문장의 근거 카드에 있다', () => {
    const { citations } = evidenceSample();
    expect(citations.join(' ')).toContain(SAMPLE_SOURCE.sourceId);
    expect(citations.join(' ')).toContain(SAMPLE_SOURCE.original);
  });
});
