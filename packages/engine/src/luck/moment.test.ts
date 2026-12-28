import { LUCK_TONES } from '@yeoksul/knowledge';
import { getLuckRows } from '@yeoksul/knowledge/luck';
import { describe, expect, it } from 'vitest';

import { analyzeStrength } from '../chart/strength';
import { compareYongsin } from '../chart/yongsin-comparison';
import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { momentLuckOf, type MomentLuck } from './moment';

const SEXAGENARY = Array.from({ length: 60 }, (_, index) => ganjiAt(index));

/** '甲子' 같은 두 글자 → 간지 */
function ganji(text: string): Ganji {
  const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 연·월·일·시 간지 네 개 → 4주 */
function chart(text: string): FourPillars {
  const [year = '', month = '', day = '', hour] = text.split(' ');
  return {
    year: ganji(year),
    month: ganji(month),
    day: ganji(day),
    hour: hour === undefined ? null : ganji(hour),
  };
}

/** 기본 억부 판단으로 본 하루·한 달의 운 */
function momentOf(pillars: FourPillars, luck: Ganji): MomentLuck {
  const { eokbu } = compareYongsin(pillars, analyzeStrength(pillars));
  return momentLuckOf({ pillars, eokbu }, luck);
}

/** 1990-05-15 14:30 서울: 신강, 화(火) 용신·목(木) 희신·수(水) 기신·금(金) 구신 */
const STRONG_METAL = chart('庚午 辛巳 庚辰 癸未');

describe('하루와 한 달의 운 (T17.2)', () => {
  it('戊子: 편인, 庚의 사(死), 일지와 반합, 시지와 해, 연지와 충 — 손으로 짚은 값과 같다', () => {
    expect(momentOf(STRONG_METAL, ganji('戊子'))).toMatchObject({
      god: 'pyeonin',
      group: 'inseong',
      stage: 'sa',
      meetings: [
        { meeting: 'join', place: 'day' },
        { meeting: 'friction', place: 'hour' },
        { meeting: 'clash', place: 'year' },
      ],
    });
  });

  it('필요한 기운이 들면 good, 꺼리는 기운이 들면 caution, 갈리면 가벼운 쪽을 밝힌다', () => {
    expect(momentOf(STRONG_METAL, ganji('丙午'))).toMatchObject({ tone: 'good', split: null });
    expect(momentOf(STRONG_METAL, ganji('壬子'))).toMatchObject({ tone: 'caution', split: null });
    expect(momentOf(STRONG_METAL, ganji('丙子'))).toMatchObject({ tone: 'even', split: 'front' });
    expect(momentOf(STRONG_METAL, ganji('壬午'))).toMatchObject({ tone: 'even', split: 'back' });
  });

  it('시각을 모르면 시지와의 만남이 없다', () => {
    const places = SEXAGENARY.flatMap((item) =>
      momentOf(chart('庚午 辛巳 庚辰'), item).meetings.map((found) => found.place),
    );
    expect(places).not.toContain('hour');
    expect(new Set(places)).toEqual(new Set(['day', 'month', 'year']));
  });

  it('용신을 정하지 않은 사주는 느낌을 매기지 않는다', () => {
    const { pillars } = { pillars: STRONG_METAL };
    const { eokbu } = compareYongsin(pillars, analyzeStrength(pillars));
    const held = { ...eokbu, status: 'undecided' } as typeof eokbu;
    const tones = SEXAGENARY.map((item) => momentLuckOf({ pillars, eokbu: held }, item));
    expect(new Set(tones.map((item) => item.tone))).toEqual(new Set(['even']));
    expect(tones.every((item) => item.split === null)).toBe(true);
  });

  it('육십갑자마다 표에 있는 말을 찾을 수 있다', () => {
    const moments = SEXAGENARY.map((item) => momentOf(STRONG_METAL, item));
    expect(new Set(moments.map((item) => item.god)).size).toBe(10);
    expect(new Set(moments.map((item) => item.stage)).size).toBe(12);
    expect(new Set(moments.map((item) => item.tone))).toEqual(new Set(LUCK_TONES));
    for (const { god, group, tone, stage, meetings } of moments) {
      expect(getLuckRows('luck-gods').some((row) => row.god === god)).toBe(true);
      expect(getLuckRows('luck-tones').some((r) => r.group === group && r.tone === tone)).toBe(
        true,
      );
      expect(getLuckRows('luck-stages').some((row) => row.stage === stage)).toBe(true);
      for (const { meeting, place } of meetings) {
        const rows = getLuckRows('luck-meetings');
        expect(rows.some((row) => row.meeting === meeting && row.place === place)).toBe(true);
      }
    }
  });
});
