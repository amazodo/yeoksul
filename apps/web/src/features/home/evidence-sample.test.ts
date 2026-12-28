/** 첫 화면의 근거 보기 예시가 실제 풀이와 같은지 (T16.1) */
import { describe, expect, it } from 'vitest';

import { evidenceSample, SAMPLE_SOURCE } from './evidence-sample';

describe('근거 보기 예시', () => {
  it('여덟 글자와 성격 풀이가 나온다', () => {
    const { columns, sentences } = evidenceSample();
    expect(
      columns.map((column) => `${column.stem?.char ?? ''}${column.branch?.char ?? ''}`),
    ).toEqual(['癸未', '庚辰', '辛巳', '庚午']);
    expect(sentences).toHaveLength(3);
    expect(sentences[0]).toContain('금(金)');
  });

  it('화면에 적은 원문이 그 문장의 근거 카드에 있다', () => {
    const { citations } = evidenceSample();
    expect(citations.join(' ')).toContain(SAMPLE_SOURCE.sourceId);
    expect(citations.join(' ')).toContain(SAMPLE_SOURCE.original);
  });
});
