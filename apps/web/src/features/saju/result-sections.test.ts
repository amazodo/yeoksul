/**
 * 결과 화면의 칸 차례와 칸 바로가기 (T6.2): 쉬운 모드는 풀이를 먼저, 전문가 모드는 근거 차례,
 * 운의 흐름은 대운이 있을 때만, AI 상담은 켰을 때만 (T8.8).
 */
import { describe, expect, it } from 'vitest';

import { resultSectionLinksOf, resultSectionsOf } from './result-sections';

describe('결과 화면 칸 차례', () => {
  it('쉬운 모드: 원국표·오행 다음 주제별 풀이, 용어 뜻(원국 풀이)은 운의 흐름 뒤', () => {
    expect(resultSectionsOf('easy', { luck: true, chat: true })).toEqual([
      'chart',
      'elements',
      'interpretation',
      'yongsin',
      'luck',
      'reading',
      'sinsal',
      'gunghap',
      'ziwei',
      'naming',
      'iching',
      'daypick',
      'house',
      'share',
      'chat',
      'save',
    ]);
  });

  it('전문가 모드: 강약·용신 → 원국 풀이 → 주제별 풀이 → 운, 끝에 계산 과정과 내려받기', () => {
    const sections = resultSectionsOf('expert', { luck: true, chat: true });
    expect(sections.indexOf('yongsin')).toBeLessThan(sections.indexOf('interpretation'));
    expect(sections.indexOf('reading')).toBeLessThan(sections.indexOf('interpretation'));
    expect(sections.slice(-2)).toEqual(['trace', 'save']);
  });

  it('대운을 못 구하면 운의 흐름 칸은 없다', () => {
    expect(resultSectionsOf('easy', { luck: false, chat: true })).not.toContain('luck');
    expect(resultSectionsOf('expert', { luck: false, chat: true })).not.toContain('luck');
  });

  it('AI 상담 칸은 서버에서 켰을 때만, 결과 이미지 바로 뒤 (T8.8)', () => {
    expect(resultSectionsOf('easy', { luck: true, chat: false })).not.toContain('chat');
    expect(resultSectionsOf('expert', { luck: true, chat: false })).not.toContain('chat');
    for (const mode of ['easy', 'expert'] as const) {
      const sections = resultSectionsOf(mode, { luck: true, chat: true });
      expect(sections[sections.indexOf('share') + 1]).toBe('chat');
    }
  });

  it('바로가기는 칸 차례대로, 이름과 제목 id가 모두 다르다', () => {
    const links = resultSectionLinksOf(resultSectionsOf('expert', { luck: true, chat: true }));
    expect(links.map((link) => link.label)).toEqual([
      '원국표',
      '오행',
      '강약·용신',
      '원국 풀이',
      '주제별 풀이',
      '운의 흐름',
      '신살',
      '궁합',
      '자미두수',
      '작명·이름',
      '주역 점',
      '날 고르기',
      '집',
      '이미지 공유',
      'AI 상담',
      '계산 과정',
      '내려받기',
    ]);
    expect(new Set(links.map((link) => link.anchor)).size).toBe(links.length);
  });
});
