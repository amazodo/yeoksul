/**
 * 결과 화면의 칸 차례와 칸 바로가기 (T6.2): 쉬운 모드는 풀이를 먼저, 전문가 모드는 근거 차례,
 * 운의 흐름은 대운이 있을 때만.
 */
import { describe, expect, it } from 'vitest';

import { resultSectionLinksOf, resultSectionsOf } from './result-sections';

describe('결과 화면 칸 차례', () => {
  it('쉬운 모드: 원국표·오행 다음 주제별 풀이, 용어 뜻(원국 풀이)은 운의 흐름 뒤', () => {
    expect(resultSectionsOf('easy', { luck: true })).toEqual([
      'chart',
      'elements',
      'interpretation',
      'yongsin',
      'luck',
      'reading',
      'sinsal',
      'share',
    ]);
  });

  it('전문가 모드: 강약·용신 → 원국 풀이 → 주제별 풀이 → 운, 마지막에 계산 과정', () => {
    const sections = resultSectionsOf('expert', { luck: true });
    expect(sections.indexOf('yongsin')).toBeLessThan(sections.indexOf('interpretation'));
    expect(sections.indexOf('reading')).toBeLessThan(sections.indexOf('interpretation'));
    expect(sections.at(-1)).toBe('trace');
  });

  it('대운을 못 구하면 운의 흐름 칸은 없다', () => {
    expect(resultSectionsOf('easy', { luck: false })).not.toContain('luck');
    expect(resultSectionsOf('expert', { luck: false })).not.toContain('luck');
  });

  it('바로가기는 칸 차례대로, 이름과 제목 id가 모두 다르다', () => {
    const links = resultSectionLinksOf(resultSectionsOf('expert', { luck: true }));
    expect(links.map((link) => link.label)).toEqual([
      '원국표',
      '오행',
      '강약·용신',
      '원국 풀이',
      '주제별 풀이',
      '운의 흐름',
      '신살',
      '이미지 공유',
      '계산 과정',
    ]);
    expect(new Set(links.map((link) => link.anchor)).size).toBe(links.length);
  });
});
