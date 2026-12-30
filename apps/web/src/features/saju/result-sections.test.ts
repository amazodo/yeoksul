/**
 * 결과 화면의 칸 차례와 칸 바로가기 (T6.2): 쉬운 모드는 풀이를 먼저, 전문가 모드는 근거 차례,
 * 운의 흐름은 대운이 있을 때만, AI 상담은 켰을 때만 (T8.8).
 */
import { describe, expect, it } from 'vitest';

import { resultSectionLinksOf, resultSectionsOf, topicLinksOf } from './result-sections';

describe('결과 화면 칸 차례', () => {
  it('쉬운 모드: 한눈에 보기, 여덟 글자·다섯 기운 다음 주제별 풀이. 용어 뜻(원국 풀이)은 없다 (T20.1)', () => {
    expect(resultSectionsOf('easy', { luck: true, chat: true, stars: true })).toEqual([
      'glance',
      'chart',
      'elements',
      'interpretation',
      'yongsin',
      'luck',
      'sinsal',
      'gunghap',
      'ziwei',
      'naming',
      'iching',
      'daypick',
      'ways',
      'house',
      'share',
      'chat',
      'save',
    ]);
  });

  it('전문가 모드: 강약·용신 → 원국 풀이 → 주제별 풀이 → 운, 끝에 계산 과정과 내려받기', () => {
    const sections = resultSectionsOf('expert', { luck: true, chat: true, stars: true });
    expect(sections.indexOf('yongsin')).toBeLessThan(sections.indexOf('interpretation'));
    expect(sections.indexOf('reading')).toBeLessThan(sections.indexOf('interpretation'));
    expect(sections.slice(-2)).toEqual(['trace', 'save']);
  });

  it('대운을 못 구하면 운의 흐름 칸은 없다', () => {
    expect(resultSectionsOf('easy', { luck: false, chat: true, stars: true })).not.toContain(
      'luck',
    );
    expect(resultSectionsOf('expert', { luck: false, chat: true, stars: true })).not.toContain(
      'luck',
    );
  });

  it('쉬운 모드의 타고난 별은 별이 있는 사주에만, 전문가 모드의 신살은 늘 있다 (T20.1)', () => {
    const none = { luck: true, chat: false, stars: false };
    expect(resultSectionsOf('easy', none)).not.toContain('sinsal');
    expect(resultSectionsOf('expert', none)).toContain('sinsal');
  });

  it('AI 상담 칸은 서버에서 켰을 때만, 결과 이미지 바로 뒤 (T8.8)', () => {
    expect(resultSectionsOf('easy', { luck: true, chat: false, stars: true })).not.toContain(
      'chat',
    );
    expect(resultSectionsOf('expert', { luck: true, chat: false, stars: true })).not.toContain(
      'chat',
    );
    for (const mode of ['easy', 'expert'] as const) {
      const sections = resultSectionsOf(mode, { luck: true, chat: true, stars: true });
      expect(sections[sections.indexOf('share') + 1]).toBe('chat');
    }
  });

  it('바로가기는 칸 차례대로, 이름과 제목 id가 모두 다르다', () => {
    const links = resultSectionLinksOf(
      resultSectionsOf('expert', { luck: true, chat: true, stars: true }),
      'expert',
    );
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
      '방향 고르기',
      '집',
      '이미지 공유',
      'AI 상담',
      '계산 과정',
      '내려받기',
    ]);
    expect(new Set(links.map((link) => link.anchor)).size).toBe(links.length);
  });

  it("쉬운 모드의 바로가기는 '주제별 풀이' 자리에 주제 이름을 두고, 12월에는 다음 해까지 (T18.5)", () => {
    const topics = topicLinksOf({ year: 2026, thisYear: 2026, nextYear: 2027 });
    const sections = resultSectionsOf('easy', { luck: true, chat: false, stars: true });
    const links = resultSectionLinksOf(sections, 'easy', topics);
    expect(links.slice(0, 13).map((link) => link.label)).toEqual([
      '한눈에',
      '여덟 글자',
      '다섯 기운',
      '오늘',
      '이번 달',
      '성격',
      '직업',
      '재물',
      '관계',
      '건강',
      '올해',
      '2027년',
      '맞는 기운',
    ]);
    expect(new Set(links.map((link) => link.anchor)).size).toBe(links.length);
  });

  it('고른 해가 다음 해면 한 번만, 새해 첫날부터 입춘까지는 연도로 부르고, 대운을 못 구하면 해가 없다', () => {
    const yearsOf = (years: Parameters<typeof topicLinksOf>[0]) =>
      topicLinksOf(years)
        .slice(7)
        .map((link) => link.label);
    expect(yearsOf({ year: 2027, thisYear: 2026, nextYear: 2027 })).toEqual(['2027년']);
    expect(yearsOf({ year: 2026, thisYear: null, nextYear: 2027 })).toEqual(['2026년', '2027년']);
    expect(yearsOf({ year: null, thisYear: null, nextYear: null })).toEqual([]);
  });
});
