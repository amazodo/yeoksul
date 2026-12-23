/**
 * 조후 용신 (T3.5): 120칸 표 무결성과, 손으로 확인한 사례의 원국 대조.
 */
import { getJudgmentRows } from '@yeoksul/knowledge/judgments';
import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { johuRowOf, johuYongsin } from './johu-yongsin';

/** 간지 두 글자 → 간지 */
function g(text: string): Ganji {
  const index = ganjiIndex(text.charAt(0) as Ganji['stem'], text.charAt(1) as Ganji['branch']);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 네 기둥 (시주 빈 문자열이면 모름) */
function chart(year: string, month: string, day: string, hour: string): FourPillars {
  return { year: g(year), month: g(month), day: g(day), hour: hour === '' ? null : g(hour) };
}

describe('조후 용신 표 (『窮通寶鑑』 120칸)', () => {
  const rows = getJudgmentRows('johu-yongsin');

  it('일간 10 × 월지 12 칸이 하나씩 있고, 칸마다 원문 위치와 구절이 있다', () => {
    expect(rows).toHaveLength(120);
    expect(new Set(rows.map((row) => `${row.dayStem}${row.monthBranch}`)).size).toBe(120);
    for (const row of rows) {
      expect(row.locator.startsWith(`論${row.dayStem}`)).toBe(true);
      expect(row.quote.length).toBeGreaterThan(0);
    }
  });

  it('주 천간은 구절에, 보조 천간은 구절이나 메모에 나오고 서로 겹치지 않는다', () => {
    for (const row of rows) {
      for (const stem of row.primary) expect(row.quote).toContain(stem);
      for (const stem of row.auxiliary) expect(`${row.quote}${row.note ?? ''}`).toContain(stem);
      expect(row.primary.filter((stem) => row.auxiliary.includes(stem))).toEqual([]);
    }
  });

  it('순위 없는 칸 6개, 계절 단락에 기댄 칸 18개 (T3.5 기록 시점)', () => {
    expect(rows.filter((row) => row.unranked === true)).toHaveLength(6);
    expect(rows.filter((row) => row.scope === 'season')).toHaveLength(18);
  });

  it('원문 순서를 지킨다: 가을 甲木은 丁이 으뜸, 正月 庚金은 丙 다음 甲·丁', () => {
    for (const branch of ['申', '酉', '戌'] as const) {
      expect(johuRowOf('甲', branch).primary).toEqual(['丁']);
    }
    expect(johuRowOf('庚', '寅')).toMatchObject({ primary: ['丙'], auxiliary: ['甲', '丁'] });
    expect(johuRowOf('癸', '午')).toMatchObject({ primary: ['庚', '辛'], auxiliary: ['壬'] });
  });
});

describe('원국 대조 (손 계산)', () => {
  it('甲 일간 寅월: 丙(월간)·癸(시간)가 드러나 있고 순위 없는 칸', () => {
    const result = johuYongsin(chart('甲辰', '丙寅', '甲子', '癸酉'));
    expect(result.ranked).toBe(false);
    expect(result.primary).toEqual([
      { stem: '丙', element: 'fire', tenGodGroup: 'siksang', presence: 'stem' },
      { stem: '癸', element: 'water', tenGodGroup: 'inseong', presence: 'stem' },
    ]);
    expect(result.auxiliary).toEqual([]);
  });

  it('癸 일간 申월: 丁은 午의 지장간에만 있다 / 없으면 absent', () => {
    const hidden = johuYongsin(chart('庚午', '甲申', '癸亥', ''));
    expect(hidden.primary).toEqual([
      { stem: '丁', element: 'fire', tenGodGroup: 'jaeseong', presence: 'hidden' },
    ]);
    const absent = johuYongsin(chart('庚子', '甲申', '癸亥', ''));
    expect(absent.primary[0]?.presence).toBe('absent');
  });

  it('壬 일간 巳월의 壬(비견)은 일간 자신을 세지 않고 지장간에서 찾는다', () => {
    const result = johuYongsin(chart('甲子', '己巳', '壬申', ''));
    expect(result.row.locator).toBe('論壬水 · 三夏壬水 · 四月壬水');
    expect(result.primary[0]).toMatchObject({ stem: '壬', presence: 'hidden' });
    expect(result.auxiliary.map((item) => item.stem)).toEqual(['辛', '庚']);
  });
});
