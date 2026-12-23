import { describe, expect, it } from 'vitest';

import { ganjiAt, ganjiIndex, type Ganji } from '../ganji/sexagenary';
import type { FourPillars } from '../types/pillars';
import { analyzeChart, type ChartAnalysis } from './analyze';

/** '庚午' → 간지 */
function g(text: string): Ganji {
  const [stem, branch] = [text.charAt(0), text.charAt(1)] as [Ganji['stem'], Ganji['branch']];
  const index = ganjiIndex(stem, branch);
  if (index === undefined) throw new Error(`없는 간지: ${text}`);
  return ganjiAt(index);
}

/** 연·월·일·시 (시 null이면 시각 모름) */
function pillarsOf(year: string, month: string, day: string, hour: string | null): FourPillars {
  return { year: g(year), month: g(month), day: g(day), hour: hour === null ? null : g(hour) };
}

/** 비교하기 쉬운 요약 */
function summary(analysis: ChartAnalysis) {
  return {
    tenGods: analysis.pillars.map(
      (p) => `${p.position} ${p.stemTenGod ?? '일간'}/${p.branchTenGod} ${p.twelveStage}`,
    ),
    stems: analysis.stemRelations.map(
      (r) => `${r.positions.join('-')} ${r.stems.join('')} ${r.relation.kind}`,
    ),
    branches: analysis.branchRelations.map(
      (r) => `${r.positions.join('-')} ${r.branches.join('')} ${r.relation.kind}`,
    ),
    groups: analysis.branchGroups.map(
      (group) =>
        `${group.kind} ${group.branches.join('')} ${group.element} ${group.positions.join(',')}`,
    ),
    gongmang: analysis.gongmang.map(
      (item) => `${item.basis} ${item.branches.join('')} [${item.positions.join(',')}]`,
    ),
    sinsal: analysis.sinsal.map((s) => `${s.kind} ${s.basis} ${s.positions.join(',')}`),
  };
}

describe('원국 분석 — 손으로 푼 값과 대조 (T1.15)', () => {
  it('1990-05-15 14:30 서울: 庚午 辛巳 庚辰 癸未 (일간 庚 양금)', () => {
    // 십신 SJ-P36·CM-D07, 지장간 현대 보편표(SJ-P18), 12운성 음생양사(庚 장생 巳 순행)
    expect(summary(analyzeChart(pillarsOf('庚午', '辛巳', '庚辰', '癸未')))).toEqual({
      tenGods: [
        'year bigyeon/jeonggwan mogyok', // 庚=비견, 午 정기 丁=정관, 庚→午 목욕
        'month geopjae/pyeongwan jangsaeng', // 辛=겁재, 巳 정기 丙=편관, 庚→巳 장생
        'day 일간/pyeonin yang', // 辰 정기 戊=편인, 庚→辰 양
        'hour sanggwan/jeongin gwandae', // 癸=상관, 未 정기 己=정인, 庚→未 관대
      ],
      stems: [],
      branches: ['year-hour 午未 six-combination'],
      groups: ['directional-combination 巳午未 fire year,month,hour'],
      gongmang: ['day 申酉 []', 'year 戌亥 []'], // 庚辰은 甲戌순, 庚午는 甲子순
      sinsal: [
        'cheoneul-gwiin day hour', // 庚의 천을귀인 丑·未
        'cheoneul-gwiin year hour',
        'goegang pillar day', // 庚辰 괴강
      ],
    });
  });

  it('지장간과 각 십신 (午: 丙·己·丁, 辰: 乙·癸·戊)', () => {
    const analysis = analyzeChart(pillarsOf('庚午', '辛巳', '庚辰', '癸未'));
    const hidden = (index: number) =>
      analysis.pillars[index]?.hiddenStems.map(
        (h) => `${h.stem}${String(h.days)} ${h.role} ${h.tenGod}`,
      );
    expect(hidden(0)).toEqual([
      '丙10 yeogi pyeongwan',
      '己10 junggi jeongin', // 현대 보편표(SJ-P18 표Ⅱ-1)는 午를 10·10·10으로 나눈다
      '丁10 jeonggi jeonggwan',
    ]);
    expect(hidden(2)).toEqual([
      '乙9 yeogi jeongjae',
      '癸3 junggi sanggwan',
      '戊18 jeonggi pyeonin',
    ]);
  });

  it('시각 모름 2024-02-04: 癸卯 乙丑 戊戌 — 시주 없이 세 기둥', () => {
    expect(summary(analyzeChart(pillarsOf('癸卯', '乙丑', '戊戌', null)))).toEqual({
      tenGods: [
        'year jeongjae/jeonggwan mogyok', // 癸=정재, 卯 정기 乙=정관, 戊→卯 목욕(화토동궁)
        'month jeonggwan/geopjae yang', // 乙=정관, 丑 정기 己=겁재, 戊→丑 양
        'day 일간/bigyeon myo', // 戌 정기 戊=비견, 戊→戌 묘
      ],
      stems: ['year-day 癸戊 combination'], // 戊癸 합화
      branches: ['year-day 卯戌 six-combination', 'month-day 丑戌 punishment'],
      groups: [],
      gongmang: ['day 辰巳 []', 'year 辰巳 []'], // 둘 다 甲午순
      sinsal: [
        'cheoneul-gwiin day month', // 戊의 천을귀인 丑·未
        'cheoneul-gwiin year year', // 癸의 천을귀인 卯·巳
        'dohwa day year', // 寅午戌의 도화 卯
        'goegang pillar day', // 戊戌 괴강
      ],
    });
  });

  it('공망·백호·원진·역마가 붙는 경우', () => {
    // 일주 甲子(공망 戌亥), 연지 亥, 시주 戊辰(백호), 일지 子의 원진 未, 子(申子辰)의 역마 寅
    const analysis = analyzeChart(pillarsOf('乙亥', '丙寅', '甲子', '戊辰'));
    const { gongmang, sinsal } = summary(analysis);
    expect(gongmang[0]).toBe('day 戌亥 [year]');
    expect(sinsal).toContain('baekho pillar hour');
    expect(sinsal).toContain('yeokma day month');
    expect(
      analyzeChart(pillarsOf('乙未', '丙寅', '甲子', '戊辰')).sinsal.map((s) => s.kind),
    ).toContain('wonjin');
  });
});
